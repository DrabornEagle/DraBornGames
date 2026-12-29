package com.draborneagle.run;

import android.content.Context;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicLong;
import org.json.*;

/** GitHub deposundan oyun dosyası (JavaScript, görsel, ses) yaması çeker. Yeni uygulama paketi işi Paket sınıfındadır: site sürümünde APK kurar, Play sürümünde yoktur. */
final class Updater {
  interface Out { void send(JSONObject o); }
  /** Testler yerel sunucuya çevirebilsin diye sabit değil */ static String RAW = "https://raw.githubusercontent.com/DrabornEagle/DraBornGames/main/DraBornRun/dist/";
  private final Context a; private final Content c; private final Out out; private final Paket paket; private volatile boolean busy;
  Updater(Context a, Content c, Out out) { this.a = a; this.c = c; this.out = out; paket = new Paket(a, this::say); }

  void check() { if (busy) return; busy = true; new Thread(this::work, "yama").start(); }
  void work() { try { run(); } catch (Exception e) { say("err", "m", "Yama alınamadı, eldeki sürümle devam"); } finally { busy = false; } }

  private void run() throws Exception {
    if (paket.yeni()) return;
    String t = get(RAW + "version.json?t=" + System.currentTimeMillis() / 60000); if (t == null) { say("none"); return; }
    JSONObject v = new JSONObject(t); String b = v.getString("build"); if (v.optInt("min", 1) > BuildConfig.VERSION_CODE || b.compareTo(c.build) <= 0 || c.isBad(b)) { say("none"); return; }
    Map<String, String> want = new HashMap<>(); Content.fill(v, want); JSONObject sizes = v.optJSONObject("sizes"); List<String> need = new ArrayList<>(); Set<String> seen = new HashSet<>(); long all = 0;
    for (Map.Entry<String, String> e : want.entrySet()) if (!c.has(e.getKey(), e.getValue()) && seen.add(e.getValue())) { need.add(e.getKey()); all += sizes == null ? 1 : sizes.optLong(e.getKey(), 1); }
    c.blobs.mkdirs(); if (c.blobs.getUsableSpace() < all * 2 + 20_000_000L) { say("err", "m", "Yama için yer kalmadı, eldeki sürümle devam"); return; }
    final long total = Math.max(1, all); AtomicLong got = new AtomicLong(); say("get", "got", 0, "all", total, "v", v.optString("version"), "notes", v.optJSONArray("notes"));
    ExecutorService ex = Executors.newFixedThreadPool(4); List<Future<?>> fs = new ArrayList<>(); long[] last = {0};
    for (String f : need) fs.add(ex.submit(() -> { String h = want.get(f); File d = new File(c.blobs, h), tmp = new File(c.blobs, h + ".tmp"); for (int i = 0; ; i++) { long before = 0; long[] mine = {before}; try { String real = load(RAW + enc(f) + "?v=" + b, tmp, n -> { mine[0] += n; long g = got.addAndGet(n); synchronized (last) { long q = System.currentTimeMillis(); if (q - last[0] > 120) { last[0] = q; say("get", "got", Math.min(g, total), "all", total); } } }); if (!real.equals(h)) throw new IOException("Özet uyuşmuyor: " + f); if (!tmp.renameTo(d)) throw new IOException("Yazılamadı"); return null; } catch (IOException e) { got.addAndGet(-mine[0]); tmp.delete(); if (i >= 2) throw e; Thread.sleep(700L * (i + 1)); } } }));
    try { for (Future<?> f : fs) f.get(); } finally { ex.shutdownNow(); }
    say("verify"); c.activate(t); say("done");
  }

  void install() { paket.kur(); }

  interface Got { void add(int n); } interface Say { void say(String k, Object... kv); }
  private void say(String k, Object... kv) { try { JSONObject o = new JSONObject().put("k", k); for (int i = 0; i < kv.length; i += 2) if (kv[i + 1] != null) o.put((String) kv[i], kv[i + 1]); out.send(o); } catch (JSONException ignored) {} }
  private static String enc(String f) { return f.replace(" ", "%20"); }
  private static HttpURLConnection open(String u) throws IOException { HttpURLConnection h = (HttpURLConnection) new URL(u).openConnection(); h.setConnectTimeout(7000); h.setReadTimeout(15000); h.setUseCaches(false); h.setRequestProperty("User-Agent", "DraBornRun/" + BuildConfig.VERSION_NAME); return h; }
  static String get(String u) throws IOException { HttpURLConnection h = open(u); try { int c = h.getResponseCode(); if (c == 404) return null; if (c != 200) throw new IOException("HTTP " + c); return Content.text(h.getInputStream()); } finally { h.disconnect(); } }
  static String load(String u, File to, Got g) throws IOException { HttpURLConnection h = open(u); try { if (h.getResponseCode() != 200) throw new IOException("HTTP " + h.getResponseCode()); MessageDigest d; try { d = MessageDigest.getInstance("SHA-256"); } catch (Exception e) { throw new IOException(e); } try (InputStream i = h.getInputStream(); FileOutputStream o = new FileOutputStream(to)) { byte[] b = new byte[32768]; for (int n; (n = i.read(b)) > 0; ) { o.write(b, 0, n); d.update(b, 0, n); g.add(n); } o.getFD().sync(); } return Content.hex(d); } finally { h.disconnect(); } }
}
