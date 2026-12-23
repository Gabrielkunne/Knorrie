package nl.graadje.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONException;

import java.util.Locale;

/** Toont de app uit assets/ en geeft die toegang tot de sensoren. */
public final class MainActivity extends Activity {
    private WebView web;
    private Sensors sensors;
    private int top, bottom;

    @Override
    @SuppressLint("SetJavaScriptEnabled") // alleen eigen bestanden, geen internetrecht
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        sensors = new Sensors(this);
        LogJob.schedule(this);

        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.ground));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "GraadjeNative");
        web.setWebViewClient(new Client());
        setContentView(web);

        edgeToEdge();
        web.loadUrl("file:///android_asset/index.html");
    }

    /** De kleur van de app loopt door achter de statusbalk. */
    @SuppressWarnings("deprecation")
    private void edgeToEdge() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
        } else {
            View v = getWindow().getDecorView();
            v.setSystemUiVisibility(v.getSystemUiVisibility() | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
        if (Build.VERSION.SDK_INT >= 29) getWindow().setNavigationBarContrastEnforced(false);
        web.setOnApplyWindowInsetsListener((v, in) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets bars = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                android.graphics.Insets keys = in.getInsets(WindowInsets.Type.ime());
                top = bars.top;
                bottom = Math.max(bars.bottom, keys.bottom);
            } else {
                top = in.getSystemWindowInsetTop();
                bottom = in.getSystemWindowInsetBottom();
            }
            sendInsets();
            return in;
        });
    }

    private void sendInsets() {
        float d = getResources().getDisplayMetrics().density;
        web.evaluateJavascript(String.format(Locale.ROOT,
                "(s=>{s.setProperty('--top','%.1fpx');s.setProperty('--bottom','%.1fpx')})(document.documentElement.style)", top / d, bottom / d), null);
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onPause() {
        web.onPause(); // stopt ook het meten op het scherm
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        sensors.close();
        web.destroy();
        super.onDestroy();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.graadjeBack && graadjeBack())", closed -> {
            if (!"true".equals(closed)) finish();
        });
    }

    private final class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return true; // de app bestaat uit één pagina
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            sendInsets();
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            recreate();
            return true;
        }
    }

    /** Aangeroepen vanuit src/source.js, op een achtergrondthread. */
    private final class Bridge {
        @JavascriptInterface
        public String device() {
            try {
                return Sensors.device(MainActivity.this).toString();
            } catch (JSONException e) {
                return "{}";
            }
        }

        @JavascriptInterface
        public String sample() {
            History.add(MainActivity.this, Sensors.batteryTemp(getApplicationContext()), 60);
            try {
                return sensors.sample().toString();
            } catch (JSONException e) {
                return "null";
            }
        }

        @JavascriptInterface
        public String history() {
            return History.json(MainActivity.this);
        }

        @JavascriptInterface
        public void copy(String text) {
            runOnUiThread(() -> getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("Graadje", text)));
        }
    }
}
