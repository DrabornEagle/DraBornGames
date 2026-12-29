package com.draborneagle.run;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.*;
import org.json.JSONObject;

/**
 * Oyun dosyaları özet (SHA-256) ile saklanır. Uygulamayla gelen dosyalar assets/www içindedir; yamalar yalnız değişen
 * dosyaları files/blob/ altına indirir. Etkin bildirim en son yazılır, bu yüzden yarım kalan yama oyunu bozmaz.
 */
final class Content {
  private final Context c; private final SharedPreferences p; final File blobs; private final File active;
  private final Map<String, String> bundled = new HashMap<>(); private volatile Map<String, String> now = new HashMap<>(); String bundledBuild = "", build = "";

  Content(Context c) {
    this.c = c; p = c.getSharedPreferences("icerik", Context.MODE_PRIVATE); blobs = new File(c.getFilesDir(), "blob"); active = new File(c.getFilesDir(), "etkin.json");
    try { JSONObject v = new JSONObject(text(c.getAssets().open("www/version.json"))); bundledBuild = v.getString("build"); fill(v, bundled); } catch (Exception e) { throw new IllegalStateException("Gömülü oyun okunamadı", e); }
    load();
  }

  /** Yama iki kez açılamadıysa ya da uygulamadaki sürüm daha yeniyse gömülü sürüme döner. */
  final synchronized void load() {
    now = bundled; build = bundledBuild; if (!active.exists()) return;
    try {
      JSONObject v = new JSONObject(text(new FileInputStream(active))); String b = v.getString("build"); int tries = p.getInt("deneme", 0);
      if (b.compareTo(bundledBuild) <= 0 || tries >= 2) { drop(tries >= 2 ? b : ""); return; }
      Map<String, String> m = new HashMap<>(); fill(v, m); for (Map.Entry<String, String> e : m.entrySet()) if (!has(e.getKey(), e.getValue())) { drop(""); return; }
      now = m; build = b; if (!p.getBoolean("tamam", false)) p.edit().putInt("deneme", tries + 1).commit();
    } catch (Exception e) { drop(""); }
  }

  private void drop(String bad) { active.delete(); p.edit().putInt("deneme", 0).putBoolean("tamam", false).putString("bozuk", bad).commit(); }
  void confirm() { p.edit().putInt("deneme", 0).putBoolean("tamam", true).apply(); }
  boolean isBad(String b) { return b.equals(p.getString("bozuk", "")); }
  boolean has(String path, String hash) { return hash.equals(bundled.get(path)) || new File(blobs, hash).isFile(); }

  static void fill(JSONObject v, Map<String, String> m) throws Exception { JSONObject f = v.getJSONObject("files"); for (Iterator<String> i = f.keys(); i.hasNext(); ) { String k = i.next(), h = f.getString(k); if (!h.matches("[0-9a-f]{64}") || k.contains("..") || k.startsWith("/")) throw new IOException("Geçersiz bildirim"); m.put(k, h); } }

  InputStream open(String path) throws IOException { String h = now.get(path); if (h == null) return null; File b = new File(blobs, h); return !h.equals(bundled.get(path)) && b.isFile() ? new FileInputStream(b) : c.getAssets().open("www/" + path); }

  /** Yeni bildirimi etkinleştirir ve artık kullanılmayan dosyaları siler. */
  synchronized void activate(String manifest) throws Exception {
    File t = new File(c.getFilesDir(), "etkin.tmp"); try (FileOutputStream o = new FileOutputStream(t)) { o.write(manifest.getBytes(StandardCharsets.UTF_8)); o.getFD().sync(); }
    p.edit().putInt("deneme", 0).putBoolean("tamam", false).commit(); if (!t.renameTo(active)) throw new IOException("Bildirim yazılamadı");
    Map<String, String> m = new HashMap<>(); fill(new JSONObject(manifest), m); Set<String> keep = new HashSet<>(m.values()); keep.addAll(now.values()); File[] l = blobs.listFiles(); if (l != null) for (File f : l) if (!keep.contains(f.getName())) f.delete(); load();
  }

  static String text(InputStream in) throws IOException { try (InputStream i = in; ByteArrayOutputStream o = new ByteArrayOutputStream()) { byte[] b = new byte[16384]; for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n); return o.toString("UTF-8"); } }
  static String hex(MessageDigest d) { StringBuilder s = new StringBuilder(); for (byte b : d.digest()) s.append(String.format("%02x", b)); return s.toString(); }
}
