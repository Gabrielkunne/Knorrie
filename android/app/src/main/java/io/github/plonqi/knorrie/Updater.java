package io.github.plonqi.knorrie;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.PendingIntent;
import android.content.ActivityNotFoundException;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.function.Consumer;

/**
 * Haalt de nieuwe Knorrie op en opent het installatiescherm van Android; de gebruiker bevestigt altijd zelf.
 * Android weigert een bestand met een andere handtekening dan de geïnstalleerde app.
 * Antwoorden aan de pagina: ready, failed, denied of cancelled.
 */
final class Updater {
    private static final String APK = "https://plonqi.github.io/Knorrie/Knorrie.apk";
    private static final String STATUS = "io.github.plonqi.knorrie.INSTALL_STATUS";
    private static final String ASKED = "askedPermissionAt";
    private static final long MAX_BYTES = 50_000_000;

    private final Activity activity;
    private final Consumer<String> answer;
    private final File file;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    /** Los van het spaargeld. Bewaard, want Android 11 herstart de app zodra je toestemming geeft. */
    private final SharedPreferences memory;

    private final BroadcastReceiver receiver = new BroadcastReceiver() {
        @Override
        @SuppressWarnings("deprecation")
        public void onReceive(Context c, Intent i) {
            int status = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
            if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
                Intent confirm = i.getParcelableExtra(Intent.EXTRA_INTENT);
                try {
                    activity.startActivity(confirm);
                } catch (RuntimeException e) {
                    answer.accept("failed");
                }
            } else if (status == PackageInstaller.STATUS_FAILURE_ABORTED) {
                answer.accept("cancelled");
            } else if (status != PackageInstaller.STATUS_SUCCESS) {
                answer.accept("failed");
            }
        }
    };

    @SuppressLint("UnspecifiedRegisterReceiverFlag") // de vlag bestaat pas vanaf Android 13
    Updater(Activity activity, Consumer<String> answer) {
        this.activity = activity;
        this.answer = answer;
        file = new File(activity.getCacheDir(), "update.apk");
        memory = activity.getSharedPreferences("update", Context.MODE_PRIVATE);
        IntentFilter filter = new IntentFilter(STATUS);
        if (Build.VERSION.SDK_INT >= 33) activity.registerReceiver(receiver, filter, Context.RECEIVER_NOT_EXPORTED);
        else activity.registerReceiver(receiver, filter);
    }

    void close() {
        activity.unregisterReceiver(receiver);
        worker.shutdown();
    }

    boolean allowed() {
        return activity.getPackageManager().canRequestPackageInstalls();
    }

    void download(int wanted) {
        worker.execute(() -> {
            try {
                if (!isUpdate(file, wanted)) {
                    File part = new File(activity.getCacheDir(), "update.part");
                    fetch(part);
                    if (!isUpdate(part, wanted) || !part.renameTo(file)) throw new IOException("onbruikbaar bestand");
                }
                answer.accept("ready");
            } catch (IOException | RuntimeException e) {
                answer.accept("failed");
            }
        });
    }

    private void fetch(File to) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(APK + "?" + System.currentTimeMillis()).openConnection();
        c.setConnectTimeout(15_000);
        c.setReadTimeout(20_000);
        try {
            if (c.getResponseCode() != 200) throw new IOException("status " + c.getResponseCode());
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(to)) {
                copy(in, out);
            }
        } finally {
            c.disconnect();
        }
    }

    private static void copy(InputStream in, OutputStream out) throws IOException {
        byte[] buffer = new byte[16_384];
        long total = 0;
        for (int n; (n = in.read(buffer)) > 0; ) {
            total += n;
            if (total > MAX_BYTES) throw new IOException("te groot");
            out.write(buffer, 0, n);
        }
    }

    /** Een compleet bestand van Knorrie zelf, minstens zo nieuw als gevraagd. */
    @SuppressWarnings("deprecation")
    private boolean isUpdate(File f, int wanted) {
        PackageInfo p = f.exists() ? activity.getPackageManager().getPackageArchiveInfo(f.getPath(), 0) : null;
        return p != null && activity.getPackageName().equals(p.packageName) && p.versionCode >= wanted;
    }

    /** Vraagt zo nodig eerst eenmalig toestemming en opent dan het installatiescherm. */
    void install() {
        if (allowed()) {
            worker.execute(this::startInstall);
            return;
        }
        try {
            memory.edit().putLong(ASKED, System.currentTimeMillis()).commit(); // meteen op schijf
            activity.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + activity.getPackageName())));
        } catch (ActivityNotFoundException e) {
            memory.edit().remove(ASKED).apply();
            answer.accept("failed");
        }
    }

    /** Terug uit het toestemmingsscherm: ga verder waar we waren. */
    void onResume() {
        long asked = memory.getLong(ASKED, 0);
        if (asked == 0) return;
        memory.edit().remove(ASKED).apply();
        if (Math.abs(System.currentTimeMillis() - asked) > 600_000) return; // te lang geleden
        if (allowed()) install();
        else answer.accept("denied");
    }

    private void startInstall() {
        PackageInstaller installer = activity.getPackageManager().getPackageInstaller();
        int id = -1;
        try {
            for (PackageInstaller.SessionInfo old : installer.getMySessions()) installer.abandonSession(old.getSessionId());
            PackageInstaller.SessionParams params = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
            params.setAppPackageName(activity.getPackageName());
            params.setSize(file.length());
            id = installer.createSession(params);
            try (PackageInstaller.Session session = installer.openSession(id)) {
                try (InputStream in = new FileInputStream(file); OutputStream out = session.openWrite("knorrie", 0, file.length())) {
                    copy(in, out);
                    session.fsync(out);
                }
                int mutable = Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0; // Android vult de status in
                PendingIntent status = PendingIntent.getBroadcast(activity, id,
                        new Intent(STATUS).setPackage(activity.getPackageName()), PendingIntent.FLAG_UPDATE_CURRENT | mutable);
                session.commit(status.getIntentSender());
            }
        } catch (IOException | RuntimeException e) {
            if (id != -1) {
                try {
                    installer.abandonSession(id);
                } catch (RuntimeException ignored) {
                    // al opgeruimd
                }
            }
            answer.accept("failed");
        }
    }
}
