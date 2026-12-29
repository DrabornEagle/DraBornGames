package com.draborneagle.run;

import android.app.PendingIntent;
import android.content.*;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import java.io.*;
import org.json.*;

/** Siteden kurulan sürüm: yeni APK'yı depodaki apk/ klasöründen indirir ve kurulum onayını açar. Play sürümünde bu sınıfın boş hâli vardır. */
final class Paket {
  static String REL = "https://raw.githubusercontent.com/DrabornEagle/DraBornGames/main/DraBornRun/apk/apk.json";
  private final Context a; private final Updater.Say s; private File apk;
  Paket(Context a, Updater.Say s) { this.a = a; this.s = s; }

  /** Daha yeni uygulama varsa indirir ve true döner */
  boolean yeni() throws Exception { JSONObject r; try { String t = Updater.get(REL); r = t == null ? null : new JSONObject(t); } catch (Exception e) { r = null; } if (r == null || r.optInt("code") <= BuildConfig.VERSION_CODE) return false; indir(r); return true; }

  private void indir(JSONObject r) throws Exception {
    File dir = new File(a.getCacheDir(), "apk"); File[] old = dir.listFiles(); String h = r.getString("sha256"); File f = new File(dir, h + ".apk"); if (old != null) for (File o : old) if (!o.equals(f)) o.delete(); dir.mkdirs(); long total = Math.max(1, r.optLong("size", 1)); long[] got = {0}, last = {0};
    if (!f.isFile()) { s.say("get", "got", 0, "all", total, "v", r.optString("version"), "notes", r.optJSONArray("notes")); File tmp = new File(dir, "indirilen"); String real = Updater.load(r.getString("url"), tmp, n -> { got[0] += n; long q = System.currentTimeMillis(); if (q - last[0] > 120) { last[0] = q; s.say("get", "got", Math.min(got[0], total), "all", total); } }); s.say("verify"); if (!real.equals(h)) { tmp.delete(); throw new IOException("APK özeti uyuşmuyor"); } if (!tmp.renameTo(f)) throw new IOException("Yazılamadı"); }
    apk = f; s.say("apk", "v", r.optString("version"));
  }

  void kur() {
    if (apk == null) return; if (!a.getPackageManager().canRequestPackageInstalls()) { a.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + a.getPackageName()))); return; }
    new Thread(() -> { try { PackageInstaller pi = a.getPackageManager().getPackageInstaller(); PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL); sp.setAppPackageName(a.getPackageName()); int id = pi.createSession(sp); try (PackageInstaller.Session o1 = pi.openSession(id)) { try (OutputStream o = o1.openWrite("oyun", 0, apk.length()); InputStream i = new FileInputStream(apk)) { byte[] b = new byte[65536]; for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n); o1.fsync(o); }
        Intent in = new Intent(a, InstallReceiver.class); o1.commit(PendingIntent.getBroadcast(a, id, in, PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0)).getIntentSender()); } } catch (Exception e) { s.say("err", "m", "Kurulum başlatılamadı"); } }, "kurulum").start();
  }
}
