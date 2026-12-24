package io.github.plonqi.knorrie;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.NotificationManager;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONObject;

import java.util.Locale;

/** Toont Knorrie schermvullend. De pagina komt uit de app zelf, zie webAssets in build.gradle. */
public final class MainActivity extends Activity {
    private WebView web;
    private SharedPreferences store;
    private Updater updater;
    private int top, bottom;
    private static long lastCrash;

    @Override
    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"}) // alleen het eigen bestand
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        store = getSharedPreferences("knorrie", MODE_PRIVATE);

        updater = new Updater(this, state -> runOnUiThread(() -> {
            if (!isDestroyed()) web.evaluateJavascript("window.knorrieUpdate&&knorrieUpdate('" + state + "')", null);
        }));

        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.ground));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        // Grotere letters mogen, tot waar de knoppen nog passen
        s.setTextZoom(Math.round(100 * Math.max(.9f, Math.min(1.15f, getResources().getConfiguration().fontScale))));
        web.addJavascriptInterface(new Bridge(), "KnorrieApp");
        web.setWebViewClient(new Client());

        FrameLayout root = new FrameLayout(this);
        root.addView(web);
        setContentView(root);
        root.setOnApplyWindowInsetsListener((v, in) -> {
            applyInsets(v, in);
            return Build.VERSION.SDK_INT >= 30 ? WindowInsets.CONSUMED : in.consumeSystemWindowInsets();
        });
        fullScreen();
        web.loadUrl("file:///android_asset/index.html");
    }

    /** Verbergt de balken van Android; vegen vanaf de rand laat ze even zien. */
    @SuppressWarnings("deprecation")
    private void fullScreen() {
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    /** Houdt de camera vrij en schuift de pagina omhoog voor het toetsenbord. */
    @SuppressWarnings("deprecation")
    private void applyInsets(View root, WindowInsets in) {
        int keyboard;
        if (Build.VERSION.SDK_INT >= 30) {
            Insets safe = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
            top = safe.top;
            bottom = safe.bottom;
            keyboard = in.getInsets(WindowInsets.Type.ime()).bottom;
        } else {
            boolean cut = Build.VERSION.SDK_INT >= 28 && in.getDisplayCutout() != null;
            top = cut ? in.getDisplayCutout().getSafeInsetTop() : 0;
            bottom = 0;
            keyboard = in.getSystemWindowInsetBottom();
            // Een kleine rand onderin is de navigatiebalk, niet het toetsenbord
            if (keyboard < 120 * getResources().getDisplayMetrics().density) keyboard = 0;
        }
        if (keyboard > 0) bottom = 0;
        root.setPadding(0, 0, 0, keyboard);
        sendInsets();
    }

    private void sendInsets() {
        float d = getResources().getDisplayMetrics().density;
        web.evaluateJavascript(String.format(Locale.ROOT,
                "window.knorrieInsets&&knorrieInsets(%.1f,%.1f)", top / d, bottom / d), null);
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) fullScreen();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        updater.onResume();
    }

    @Override
    protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        updater.close();
        ((FrameLayout) web.getParent()).removeView(web);
        web.destroy();
        super.onDestroy();
    }

    private void askNotifications() {
        if (Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
        } else {
            sendNotifications(getSystemService(NotificationManager.class).areNotificationsEnabled());
        }
    }

    @Override
    public void onRequestPermissionsResult(int request, String[] permissions, int[] results) {
        // Leeg betekent dat de vraag is afgebroken; dan verandert er niets
        if (request == 1 && results.length > 0) sendNotifications(results[0] == PackageManager.PERMISSION_GRANTED);
    }

    private void sendNotifications(boolean allowed) {
        web.evaluateJavascript("window.knorrieReminder&&knorrieReminder(" + allowed + ")", null);
    }

    /** De pagina beslist: venster sluiten, terug naar Knorrie of vragen of je weg wilt. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("window.knorrieBack?(knorrieBack(),1):0", r -> {
            if (!"1".equals(r)) finish();
        });
    }

    private final class Bridge {
        @JavascriptInterface
        public String load() {
            return new JSONObject(store.getAll()).toString();
        }

        @JavascriptInterface
        public void save(String key, String value) {
            store.edit().putString(key, value).apply();
        }

        @JavascriptInterface
        public void remove(String key) {
            store.edit().remove(key).apply();
        }

        /** Wat er op de widgets moet staan; de pagina stuurt dit bij elke verandering. */
        @JavascriptInterface
        public void widget(String data) {
            PotWidget.show(MainActivity.this, data);
        }

        /** Vraagt Android om een widget op het startscherm te zetten; false als dat hier niet kan. */
        @JavascriptInterface
        public boolean addWidget(boolean large) {
            return PotWidget.pin(MainActivity.this, large);
        }

        /** De herinnering op zakgelddag. ask: de gebruiker zet hem nu aan, dus zo nodig toestemming vragen. */
        @JavascriptInterface
        public void reminder(String data, boolean ask) {
            boolean on = Reminder.set(MainActivity.this, data);
            if (on && ask) runOnUiThread(MainActivity.this::askNotifications);
        }

        @JavascriptInterface
        @SuppressWarnings("deprecation")
        public int version() {
            try {
                return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode;
            } catch (android.content.pm.PackageManager.NameNotFoundException e) {
                return Integer.MAX_VALUE; // kan niet: dit is de app zelf
            }
        }

        /** Versie zoals de gebruiker hem ziet, bijvoorbeeld "1.8". */
        @JavascriptInterface
        public String versionName() {
            try {
                return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
            } catch (android.content.pm.PackageManager.NameNotFoundException e) {
                return ""; // kan niet: dit is de app zelf
            }
        }

        /** Haalt de nieuwe versie op; de pagina krijgt antwoord via knorrieUpdate. */
        @JavascriptInterface
        public void download(int versionCode) {
            runOnUiThread(() -> updater.download(versionCode));
        }

        @JavascriptInterface
        public boolean canInstall() {
            return updater.allowed();
        }

        @JavascriptInterface
        public void install() {
            runOnUiThread(() -> updater.install());
        }

        /** Reserve als het ophalen in de app niet lukt: via de browser; het adres staat vast. */
        @JavascriptInterface
        public void update() {
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://plonqi.github.io/Knorrie/Knorrie.apk")));
                } catch (ActivityNotFoundException e) {
                    // geen browser op dit toestel
                }
            });
        }

        @JavascriptInterface
        public void close() {
            runOnUiThread(MainActivity.this::finish);
        }
    }

    private final class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            return true; // de app heeft maar één pagina
        }

        @Override
        public void onPageFinished(WebView v, String url) {
            sendInsets();
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail detail) {
            // Meestal had Android geheugen nodig: opnieuw beginnen. Gaat het meteen weer mis, dan stoppen.
            long now = SystemClock.elapsedRealtime();
            boolean again = lastCrash > 0 && now - lastCrash < 60_000;
            lastCrash = now;
            if (again) finish();
            else recreate();
            return true;
        }
    }
}
