package nl.graadje.app;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import android.app.job.JobScheduler;
import android.content.Context;
import android.content.Intent;
import android.os.BatteryManager;
import android.webkit.WebView;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.Shadows;
import org.robolectric.android.controller.ActivityController;

import java.io.File;
import java.io.FileWriter;

@RunWith(RobolectricTestRunner.class)
public class AppTest {
    private Context context;

    @Before
    public void setUp() {
        context = RuntimeEnvironment.getApplication();
    }

    private void battery(int tenths) {
        context.sendStickyBroadcast(new Intent(Intent.ACTION_BATTERY_CHANGED)
                .putExtra(BatteryManager.EXTRA_TEMPERATURE, tenths)
                .putExtra(BatteryManager.EXTRA_LEVEL, 62).putExtra(BatteryManager.EXTRA_SCALE, 100)
                .putExtra(BatteryManager.EXTRA_VOLTAGE, 4100)
                .putExtra(BatteryManager.EXTRA_PLUGGED, BatteryManager.BATTERY_PLUGGED_WIRELESS)
                .putExtra(BatteryManager.EXTRA_STATUS, BatteryManager.BATTERY_STATUS_CHARGING));
    }

    @Test
    public void metingBevatBatterij() throws Exception {
        battery(314);
        Sensors sensors = new Sensors(context);
        JSONObject s = sensors.sample();
        JSONObject b = s.getJSONObject("battery");
        assertEquals(31.4, b.getDouble("temp"), 0.001);
        assertEquals(62, b.getInt("level"));
        assertEquals(4.1, b.getDouble("volt"), 0.001);
        assertTrue(b.getBoolean("charging"));
        assertTrue(b.getBoolean("wireless"));
        assertFalse("zonder adb-toestemming geen uitgebreide meting", s.getBoolean("precise"));
        assertTrue(s.has("thermalStatus"));
        sensors.close();
    }

    @Test
    public void zonderBatterijGeenCrash() throws Exception {
        assertNull(Sensors.batteryTemp(context));
        assertFalse(new Sensors(context).sample().getJSONObject("battery").has("temp"));
        assertTrue(Sensors.device(context).has("model"));
    }

    @Test
    public void verloopBewaartEnNegeertRommel() throws Exception {
        long now = System.currentTimeMillis() / 1000;
        try (FileWriter w = new FileWriter(new File(context.getFilesDir(), "verloop.csv"))) {
            w.write((now - 20 * 86_400) + ",30.0\n" + (now - 900) + ",-3.5\n17000");
            w.write("\n");
        }
        History.add(context, 28.6, 0);
        History.add(context, 99.0, 60); // te snel na de vorige
        History.add(context, null, 0);
        JSONArray all = new JSONArray(History.json(context));
        assertEquals(2, all.length());
        assertEquals(-3.5, all.getJSONArray(0).getDouble(1), 0.001);
        assertEquals(28.6, all.getJSONArray(1).getDouble(1), 0.001);
    }

    @Test
    public void appStartEnPlantMetingen() {
        battery(300);
        ActivityController<MainActivity> c = Robolectric.buildActivity(MainActivity.class).setup();
        WebView web = (WebView) ((android.view.ViewGroup) c.get().findViewById(android.R.id.content)).getChildAt(0);
        assertEquals("file:///android_asset/index.html", Shadows.shadowOf(web).getLastLoadedUrl());
        assertNotNull(Shadows.shadowOf(web).getJavascriptInterface("GraadjeNative"));
        assertEquals(1, context.getSystemService(JobScheduler.class).getAllPendingJobs().size());
        c.pause().resume().pause().stop().destroy();
    }
}
