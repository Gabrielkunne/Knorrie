package io.github.plonqi.knorrie;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.PorterDuff;
import android.graphics.PorterDuffXfermode;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.graphics.drawable.BitmapDrawable;
import android.graphics.drawable.Drawable;
import android.os.Build;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.Calendar;

/** Het potje op het startscherm. De teksten komen kant-en-klaar van de pagina (updateWidget in index.html). */
public abstract class PotWidget extends AppWidgetProvider {
    public static final class Small extends PotWidget { }

    public static final class Large extends PotWidget { }

    private static SharedPreferences store(Context c) {
        return c.getSharedPreferences("widget", Context.MODE_PRIVATE);
    }

    static void show(Context c, String data) {
        store(c).edit().putString("data", data).apply();
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        if (m == null) return; // toestel zonder widgets
        for (Class<?> type : new Class<?>[]{Small.class, Large.class}) {
            for (int id : m.getAppWidgetIds(new ComponentName(c, type))) draw(c, m, id, type == Large.class);
        }
    }

    static boolean pin(Context c, boolean large) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        return m != null && m.isRequestPinAppWidgetSupported()
                && m.requestPinAppWidget(new ComponentName(c, large ? Large.class : Small.class), null, null);
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) draw(c, m, id, this instanceof Large);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle options) {
        draw(c, m, id, this instanceof Large);
    }

    private static void draw(Context c, AppWidgetManager m, int id, boolean large) {
        JSONObject d;
        try {
            d = new JSONObject(store(c).getString("data", "{}"));
        } catch (JSONException e) {
            d = new JSONObject();
        }
        float dp = c.getResources().getDisplayMetrics().density;
        Bundle size = m.getAppWidgetOptions(id);
        // Rechtop is een vakje zo hoog als MAX_HEIGHT; 0 als het startscherm niets doorgeeft
        int height = size.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT);
        int width = size.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH);

        RemoteViews v = new RemoteViews(c.getPackageName(), large ? R.layout.widget_large : R.layout.widget_small);
        // Samsung maakt alleen wazig achter een effen kleur en rondt de hoeken dan zelf af. De kleur
        // gaat als verwijzing mee, zodat het startscherm zelf licht of donker kiest.
        if (Build.VERSION.SDK_INT >= 35 && "samsung".equalsIgnoreCase(Build.MANUFACTURER)) { // One UI 7 en nieuwer
            v.setInt(android.R.id.background, "setBackgroundResource", R.color.widget_ground);
        }

        String label = d.optString("label", c.getString(R.string.widget_label));
        String amount = d.optString("amount", "🐷");
        String text = d.optString("text", c.getString(R.string.widget_open));
        int pig = pig(d.optString("mood"));
        int goal = d.optInt("goal", -1);
        v.setTextViewText(R.id.label, label);
        v.setTextViewText(R.id.amount, amount);
        if (large) {
            String change = d.optString("change");
            if (december()) v.setImageViewBitmap(R.id.pig, hatted(c, pig));
            else v.setImageViewResource(R.id.pig, pig);
            v.setTextViewText(R.id.change, change);
            // Naast het varken en de randen blijft dit over; liever geen pijltje dan een klein bedrag
            float room = (width > 0 ? width : 320) - 124;
            float beside = change.isEmpty() ? 0 : 12 + wide(c, change, 14);
            float full = wide(c, amount, 32);
            boolean both = !change.isEmpty() && full * .75f + beside <= room;
            float fit = (both ? room - beside : room) / full;
            v.setViewVisibility(R.id.change, both ? View.VISIBLE : View.GONE);
            v.setTextViewTextSize(R.id.amount, TypedValue.COMPLEX_UNIT_SP, Math.max(12, 32 * Math.min(1, fit)));
            v.setTextViewText(R.id.word, d.optString("word", c.getString(R.string.app_name)));
            v.setTextViewText(R.id.text, text);
            // Laag gemaakt? Dan past alleen de bovenste helft met de zin eronder
            v.setViewVisibility(R.id.word, height > 0 && height < 150 ? View.GONE : View.VISIBLE);
            v.setViewVisibility(R.id.text, height > 0 && height < 118 ? View.GONE : View.VISIBLE);
        } else {
            v.setImageViewBitmap(R.id.pig, ring(c, pig, goal, Math.round(62 * dp)));
            v.setViewVisibility(R.id.pig, width > 0 && width < 130 ? View.GONE : View.VISIBLE);
        }
        v.setContentDescription(android.R.id.background, d.optString("name", c.getString(R.string.app_name)) + ". " + label + ": " + amount + ". " + text);
        v.setOnClickPendingIntent(android.R.id.background, PendingIntent.getActivity(c, 0,
                new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        m.updateAppWidget(id, v);
    }

    /** In december (tot oudjaarsdag) draagt Knorrie een kerstmuts, net als in de app. */
    private static boolean december() {
        Calendar now = Calendar.getInstance();
        return now.get(Calendar.MONTH) == Calendar.DECEMBER && now.get(Calendar.DAY_OF_MONTH) < 31;
    }

    private static Bitmap hatted(Context c, int pig) {
        BitmapFactory.Options o = new BitmapFactory.Options();
        o.inMutable = true;
        o.inScaled = false;
        Bitmap b = BitmapFactory.decodeResource(c.getResources(), pig, o);
        Canvas canvas = new Canvas(b);
        float x = b.getWidth() / 234f; // de tekening is 234 bij 210
        float y = b.getHeight() / 210f;
        Paint wipe = new Paint();
        wipe.setXfermode(new PorterDuffXfermode(PorterDuff.Mode.CLEAR));
        canvas.drawRect(122 * x, 0, 182 * x, 13 * y, wipe); // de punten van de kroon, boven de muts uit
        Drawable hat = c.getDrawable(R.drawable.santa);
        hat.setBounds(0, 0, b.getWidth(), b.getHeight());
        hat.draw(canvas);
        return b;
    }

    /** Breedte van een tekst in dp, met wat speling voor andere lettertypes. */
    private static float wide(Context c, String text, int sp) {
        Paint p = new Paint();
        p.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
        p.setTextSize(100);
        return p.measureText(text) / 100 * sp * c.getResources().getConfiguration().fontScale * 1.06f;
    }

    private static int pig(String mood) {
        switch (mood) {
            case "broke": return R.drawable.pig_broke;
            case "low": return R.drawable.pig_low;
            case "rich": return R.drawable.pig_rich;
            case "gold": return R.drawable.pig_gold;
            case "galaxy": return R.drawable.pig_galaxy;
            default: return R.drawable.pig_ok;
        }
    }

    /** Knorrie, met een ring eromheen die volloopt naar het spaardoel (goal in procenten, -1 is geen doel). */
    private static Bitmap ring(Context c, int pig, int goal, int size) {
        Bitmap b = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(b);
        float half = size / 2f;
        float w = size * (goal < 0 ? .96f : .62f); // de tekening is 234 bij 210
        float h = w * 210 / 234;
        Drawable d = december() ? new BitmapDrawable(c.getResources(), hatted(c, pig)) : c.getDrawable(pig);
        d.setBounds(Math.round(half - w / 2), Math.round(half - h / 2), Math.round(half + w / 2), Math.round(half + h / 2));
        d.draw(canvas);
        if (goal >= 0) {
            float line = size * .1f;
            RectF r = new RectF(line / 2, line / 2, size - line / 2, size - line / 2);
            Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(line);
            p.setColor(0x66808898); // grijs: goed op licht en op donker
            canvas.drawOval(r, p);
            p.setStrokeCap(Paint.Cap.ROUND);
            p.setColor(goal >= 100 ? 0xFF4ADE80 : 0xFF3B82FF);
            if (goal > 0) canvas.drawArc(r, -90, 3.6f * goal, false, p);
        }
        return b;
    }
}
