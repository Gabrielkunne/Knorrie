package io.github.plonqi.knorrie;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.Calendar;

/** De wekelijkse melding op zakgelddag. De pagina stuurt dag, tijd en tekst; hier wordt de wekker gezet. */
public final class Reminder extends BroadcastReceiver {
    private static final String FIRE = "io.github.plonqi.knorrie.REMIND";
    private static final String CHANNEL = "zakgeld";

    private static SharedPreferences store(Context c) {
        return c.getSharedPreferences("reminder", Context.MODE_PRIVATE);
    }

    private static JSONObject read(Context c) {
        try {
            return new JSONObject(store(c).getString("data", "{}"));
        } catch (JSONException e) {
            return new JSONObject();
        }
    }

    static boolean set(Context c, String data) {
        store(c).edit().putString("data", data).apply();
        schedule(c);
        return read(c).optBoolean("on");
    }

    /** Zet de wekker op de eerstvolgende keer, of haalt hem weg. */
    private static void schedule(Context c) {
        AlarmManager alarms = c.getSystemService(AlarmManager.class);
        PendingIntent fire = PendingIntent.getBroadcast(c, 0, new Intent(c, Reminder.class).setAction(FIRE),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        alarms.cancel(fire);
        JSONObject d = read(c);
        if (!d.optBoolean("on")) return;
        Calendar next = Calendar.getInstance();
        next.set(Calendar.HOUR_OF_DAY, d.optInt("hour", 10));
        next.set(Calendar.MINUTE, d.optInt("minute"));
        next.set(Calendar.SECOND, 0);
        next.set(Calendar.MILLISECOND, 0);
        // De pagina telt vanaf zondag = 0, Calendar vanaf zondag = 1
        next.add(Calendar.DAY_OF_MONTH, (d.optInt("day", 6) + 1 - next.get(Calendar.DAY_OF_WEEK) + 7) % 7);
        if (next.getTimeInMillis() <= System.currentTimeMillis()) next.add(Calendar.DAY_OF_MONTH, 7);
        // Een gewone wekker mag Android dagen verschuiven als hij ver weg is; daarom op de minuut
        if (Build.VERSION.SDK_INT < 31 || alarms.canScheduleExactAlarms()) {
            alarms.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next.getTimeInMillis(), fire);
        } else {
            alarms.setWindow(AlarmManager.RTC_WAKEUP, next.getTimeInMillis(), 15 * 60_000, fire);
        }
    }

    /** De wekker ging af, of de telefoon is opnieuw gestart, de app bijgewerkt of de klok verzet. */
    @Override
    public void onReceive(Context c, Intent intent) {
        if (FIRE.equals(intent.getAction())) show(c);
        schedule(c);
    }

    private static void show(Context c) {
        JSONObject d = read(c);
        if (!d.optBoolean("on")) return;
        NotificationManager notes = c.getSystemService(NotificationManager.class);
        notes.createNotificationChannel(new NotificationChannel(CHANNEL,
                c.getString(R.string.reminder_channel), NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent open = PendingIntent.getActivity(c, 0,
                new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        notes.notify(1, new Notification.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_pig)
                .setColor(0xFFEC4899)
                .setContentTitle(d.optString("title"))
                .setContentText(d.optString("text"))
                .setContentIntent(open)
                .setAutoCancel(true)
                .build());
    }
}
