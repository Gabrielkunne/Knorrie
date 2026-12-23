package nl.graadje.app;

import android.content.Context;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Locale;

/** Bewaart de batterijtemperatuur van de afgelopen dagen in één klein tekstbestand. */
final class History {
    private static final long KEEP_SECONDS = 8 * 86_400;
    private static final long TRIM_ABOVE = 256 * 1024;
    private static final Object LOCK = new Object();
    private static long lastAt;

    private History() { }

    private static File file(Context c) {
        return new File(c.getFilesDir(), "verloop.csv");
    }

    /** Voegt een meting toe, hooguit één keer per gap seconden. */
    static void add(Context c, Double temp, long gap) {
        if (temp == null) return;
        long now = System.currentTimeMillis() / 1000;
        synchronized (LOCK) {
            // Een teruggezette klok mag het bijhouden niet stilleggen
            if (now >= lastAt && now - lastAt < gap) return;
            lastAt = now;
            File f = file(c);
            if (f.length() > TRIM_ABOVE) trim(c, now - KEEP_SECONDS);
            try (FileWriter w = new FileWriter(f, true)) {
                w.write(String.format(Locale.ROOT, "%d,%.1f\n", now, temp));
            } catch (IOException e) {
                // Opslag vol: deze meting slaan we over
            }
        }
    }

    /** Alle metingen als [[seconden,graden],...]. */
    static String json(Context c) {
        long from = System.currentTimeMillis() / 1000 - KEEP_SECONDS;
        StringBuilder out = new StringBuilder("[");
        for (String line : read(c, from).split("\n")) {
            if (line.isEmpty()) continue;
            if (out.length() > 1) out.append(',');
            out.append('[').append(line).append(']');
        }
        return out.append(']').toString();
    }

    private static String read(Context c, long from) {
        StringBuilder out = new StringBuilder();
        synchronized (LOCK) {
            try (BufferedReader r = new BufferedReader(new FileReader(file(c)))) {
                for (String line; (line = r.readLine()) != null; ) {
                    // Een half geschreven regel (telefoon viel uit) telt niet mee
                    if (line.matches("\\d{9,11},-?\\d{1,3}\\.\\d") && Long.parseLong(line.substring(0, line.indexOf(','))) >= from) out.append(line).append('\n');
                }
            } catch (IOException e) {
                // Nog geen metingen
            }
        }
        return out.toString();
    }

    private static void trim(Context c, long from) {
        String keep = read(c, from);
        File next = new File(c.getFilesDir(), "verloop.tmp");
        try (FileWriter w = new FileWriter(next)) {
            w.write(keep);
        } catch (IOException e) {
            return;
        }
        next.renameTo(file(c));
    }
}
