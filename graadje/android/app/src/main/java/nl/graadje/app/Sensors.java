package nl.graadje.app;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.os.BatteryManager;
import android.os.Build;
import android.os.PowerManager;
import android.os.SystemClock;
import android.provider.Settings;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Leest alles wat deze telefoon over warmte prijsgeeft. Het vertalen naar
 * onderdelen gebeurt in src/heat.js, zodat dat zonder toestel te testen is.
 */
final class Sensors {
    /** Android geeft NaN terug als je de headroom te vaak opvraagt. */
    private static final long HEADROOM_EVERY = 10_000;
    private static final long DUMP_VALID = 20_000;

    private final Context context;
    private final PowerManager power;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private final AtomicBoolean dumping = new AtomicBoolean();
    private volatile String dump = "";
    private volatile long dumpAt;
    private Float headroom;
    private long headroomAt = -HEADROOM_EVERY;
    private List<File> zones;

    Sensors(Context context) {
        this.context = context.getApplicationContext();
        power = this.context.getSystemService(PowerManager.class);
    }

    void close() {
        worker.shutdownNow();
    }

    /** Batterijtemperatuur in graden, of null als de telefoon niets doorgeeft. */
    static Double batteryTemp(Context context) {
        return tempOf(batteryIntent(context));
    }

    private static Intent batteryIntent(Context context) {
        return context.registerReceiver(null, new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
    }

    private static Double tempOf(Intent battery) {
        if (battery == null) return null;
        int tenths = battery.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, Integer.MIN_VALUE);
        return tenths == Integer.MIN_VALUE ? null : tenths / 10.0;
    }

    synchronized JSONObject sample() throws JSONException {
        JSONObject out = new JSONObject();
        out.put("battery", battery());
        out.put("cores", cores());
        out.put("zones", zones());
        out.put("brightness", brightness());
        if (Build.VERSION.SDK_INT >= 29) out.put("thermalStatus", power.getCurrentThermalStatus());
        if (Build.VERSION.SDK_INT >= 30) {
            long now = SystemClock.elapsedRealtime();
            if (now - headroomAt >= HEADROOM_EVERY) {
                headroomAt = now;
                float h = power.getThermalHeadroom(0);
                headroom = Float.isNaN(h) || Float.isInfinite(h) ? null : h;
            }
            if (headroom != null) out.put("headroom", (double) headroom);
        }
        refreshDump();
        boolean fresh = !dump.isEmpty() && SystemClock.elapsedRealtime() - dumpAt < DUMP_VALID;
        if (fresh) out.put("thermal", dump);
        out.put("precise", fresh);
        return out;
    }

    private JSONObject battery() throws JSONException {
        JSONObject out = new JSONObject();
        Intent i = batteryIntent(context);
        if (i == null) return out;
        Double temp = tempOf(i);
        if (temp != null) out.put("temp", temp);
        int level = i.getIntExtra(BatteryManager.EXTRA_LEVEL, -1), scale = i.getIntExtra(BatteryManager.EXTRA_SCALE, 100);
        if (level >= 0 && scale > 0) out.put("level", Math.round(level * 100f / scale));
        int status = i.getIntExtra(BatteryManager.EXTRA_STATUS, -1);
        out.put("charging", status == BatteryManager.BATTERY_STATUS_CHARGING);
        out.put("wireless", i.getIntExtra(BatteryManager.EXTRA_PLUGGED, 0) == BatteryManager.BATTERY_PLUGGED_WIRELESS);
        int millivolt = i.getIntExtra(BatteryManager.EXTRA_VOLTAGE, 0);
        if (millivolt > 0) out.put("volt", millivolt > 1000 ? millivolt / 1000.0 : millivolt);
        int now = context.getSystemService(BatteryManager.class).getIntProperty(BatteryManager.BATTERY_PROPERTY_CURRENT_NOW);
        // Hoort in microampère te zijn; sommige fabrikanten geven milliampère
        if (now != Integer.MIN_VALUE && now != 0) out.put("current", Math.abs(now) > 20_000 ? now / 1000.0 : now);
        return out;
    }

    private JSONArray cores() throws JSONException {
        JSONArray out = new JSONArray();
        for (int n = 0; n < Runtime.getRuntime().availableProcessors(); n++) {
            String dir = "/sys/devices/system/cpu/cpu" + n + "/cpufreq/";
            Long cur = number(dir + "scaling_cur_freq"), min = number(dir + "cpuinfo_min_freq"), max = number(dir + "cpuinfo_max_freq");
            if (cur == null || min == null || max == null) continue;
            out.put(new JSONObject().put("cur", cur).put("min", min).put("max", max));
        }
        return out;
    }

    private JSONArray zones() throws JSONException {
        if (zones == null) {
            zones = new ArrayList<>();
            File[] all = new File("/sys/class/thermal").listFiles((dir, name) -> name.startsWith("thermal_zone"));
            // Alleen zones onthouden die we echt mogen lezen
            if (all != null) for (File z : all) if (line(z + "/type") != null && line(z + "/temp") != null) zones.add(z);
        }
        JSONArray out = new JSONArray();
        for (File z : zones) {
            String type = line(z + "/type"), temp = line(z + "/temp");
            if (type != null && temp != null) out.put(new JSONObject().put("type", type).put("temp", temp));
        }
        return out;
    }

    private double brightness() {
        int raw = Settings.System.getInt(context.getContentResolver(), Settings.System.SCREEN_BRIGHTNESS, 100);
        return Math.min(1, Math.max(0, raw / 255.0));
    }

    /** Vraagt de sensoren van de fabrikant op, als de gebruiker daar toestemming voor gaf. */
    private void refreshDump() {
        if (Build.VERSION.SDK_INT < 29) return;
        if (context.checkSelfPermission(Manifest.permission.DUMP) != PackageManager.PERMISSION_GRANTED) return;
        if (worker.isShutdown() || !dumping.compareAndSet(false, true)) return;
        worker.execute(() -> {
            try {
                String text = run("dumpsys", "thermalservice");
                if (text.contains("Temperature{")) {
                    dump = text;
                    dumpAt = SystemClock.elapsedRealtime();
                }
            } finally {
                dumping.set(false);
            }
        });
    }

    static JSONObject device(Context context) throws JSONException {
        JSONObject out = new JSONObject();
        out.put("manufacturer", Build.MANUFACTURER);
        out.put("model", Build.MODEL);
        String market = run("getprop", "ro.product.marketname").trim();
        if (market.isEmpty()) market = run("getprop", "ro.vendor.oplus.market.name").trim();
        out.put("marketName", market);
        // Kan door de gebruiker zijn aangepast: alleen om te herkennen, niet om te tonen
        String own = Settings.Global.getString(context.getContentResolver(), "device_name");
        out.put("deviceName", own == null ? "" : own);
        return out;
    }

    private static String run(String... command) {
        Process p = null;
        try {
            p = new ProcessBuilder(command).redirectErrorStream(true).start();
            p.getOutputStream().close();
            StringBuilder out = new StringBuilder();
            byte[] buf = new byte[8192];
            try (InputStream in = p.getInputStream()) {
                for (int n; (n = in.read(buf)) > 0 && out.length() < 200_000; ) out.append(new String(buf, 0, n, StandardCharsets.UTF_8));
            }
            p.waitFor(2, TimeUnit.SECONDS);
            return out.toString();
        } catch (IOException e) {
            return "";
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return "";
        } finally {
            if (p != null) p.destroy();
        }
    }

    private static String line(String path) {
        try (BufferedReader r = new BufferedReader(new FileReader(path))) {
            return r.readLine();
        } catch (IOException | SecurityException e) {
            return null; // afgeschermd of sensor uit
        }
    }

    private static Long number(String path) {
        String s = line(path);
        try {
            return s == null ? null : Long.valueOf(s.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }
}
