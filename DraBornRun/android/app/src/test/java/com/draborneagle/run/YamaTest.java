package com.draborneagle.run;

import static org.junit.Assert.*;

import android.content.Context;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import org.json.*;
import org.junit.*;
import org.junit.runner.RunWith;
import org.robolectric.*;
import org.robolectric.annotation.Config;

/** Launcher yaması: yalnız değişen dosyalar iner, bozuk dosya kurulmaz, açılmayan yama geri alınır. */
@RunWith(RobolectricTestRunner.class) @Config(sdk = 34)
public class YamaTest {
  Context c; ServerSocket s; final Map<String, byte[]> files = new ConcurrentHashMap<>(); final List<String> hits = Collections.synchronizedList(new ArrayList<>()); private final List<JSONObject> out = Collections.synchronizedList(new ArrayList<>()); private JSONObject base;

  @Before public void setUp() throws Exception {
    c = RuntimeEnvironment.getApplication(); base = new JSONObject(Content.text(c.getAssets().open("www/version.json")));
    s = new ServerSocket(0, 50, InetAddress.getByName("127.0.0.1")); new Thread(() -> { while (!s.isClosed()) try { Socket k = s.accept(); new Thread(() -> serve(k)).start(); } catch (IOException e) { return; } }).start();
    String u = "http://127.0.0.1:" + s.getLocalPort(); Updater.RAW = u + "/dist/"; Kanal.kur(u);
  }
  @After public void tearDown() throws IOException { s.close(); }
  private void serve(Socket k) { try (Socket q = k) { BufferedReader r = new BufferedReader(new InputStreamReader(q.getInputStream())); String p = r.readLine().split(" ")[1].split("\\?")[0]; for (String l; (l = r.readLine()) != null && !l.isEmpty(); ) ; hits.add(p); byte[] d = files.get(p); OutputStream o = q.getOutputStream(); o.write(b("HTTP/1.1 " + (d == null ? "404 Yok" : "200 OK") + "\r\nContent-Length: " + (d == null ? 0 : d.length) + "\r\nConnection: close\r\n\r\n")); if (d != null) o.write(d); o.flush(); } catch (Exception ignored) {} }

  static byte[] b(String t) { return t.getBytes(StandardCharsets.UTF_8); }
  static String sha(byte[] b) throws Exception { MessageDigest d = MessageDigest.getInstance("SHA-256"); d.update(b); return Content.hex(d); }
  /** Yeni yapı yayınla: index.html değişir, yeni bir dosya eklenir, kalan her şey aynıdır */
  private void publish(String build, String html, boolean broken) throws Exception {
    JSONObject v = new JSONObject(base.toString()).put("build", build); byte[] a = b(html), n = b("yeni " + build); v.getJSONObject("files").put("index.html", sha(a)).put("assets/yeni.js", sha(n)); v.getJSONObject("sizes").put("index.html", a.length).put("assets/yeni.js", n.length);
    files.put("/dist/version.json", b(v.toString())); files.put("/dist/index.html", broken ? b("bozuk") : a); files.put("/dist/assets/yeni.js", n);
  }
  String run(Content k) { out.clear(); hits.clear(); new Updater(c, k, out::add).work(); return out.get(out.size() - 1).optString("k"); }
  private String index(Content k) throws Exception { return Content.text(k.open("index.html")); }

  @Test public void gomuluSurumAcilir() throws Exception { Content k = new Content(c); assertEquals(base.getString("build"), k.build); assertTrue(index(k).contains("DraBornRun")); assertNull(k.open("yok.js")); for (Iterator<String> i = base.getJSONObject("files").keys(); i.hasNext(); ) assertNotNull(k.open(i.next())); }
  @Test public void yamaYokken() { assertEquals("none", run(new Content(c))); }
  @Test public void yalnizDegisenDosyalarIner() throws Exception {
    publish("991231.0000", "<b>yeni oyun</b>", false); Content k = new Content(c); assertEquals("done", run(k)); Set<String> want = new HashSet<>(Arrays.asList("/dist/version.json", "/dist/index.html", "/dist/assets/yeni.js")); want.addAll(Kanal.EK); assertEquals(want, new HashSet<>(hits)); assertEquals("<b>yeni oyun</b>", index(k)); assertEquals("yeni 991231.0000", Content.text(k.open("assets/yeni.js"))); assertNotNull(k.open("icon-192.png"));
    k.confirm(); Content again = new Content(c); assertEquals("991231.0000", again.build); assertEquals("none", run(again));
  }
  @Test public void bozukDosyaKurulmaz() throws Exception { publish("991231.0000", "<b>yeni</b>", true); Content k = new Content(c); assertEquals("err", run(k)); assertEquals(base.getString("build"), new Content(c).build); assertTrue(index(k).contains("DraBornRun")); }
  @Test public void acilmayanYamaGeriAlinir() throws Exception {
    publish("991231.0000", "<b>çöken oyun</b>", false); assertEquals("done", run(new Content(c))); Content k = new Content(c); assertEquals("bir şans daha", "991231.0000", k.build); k = new Content(c); assertEquals("geri alındı", base.getString("build"), k.build); assertEquals("aynı bozuk yama yeniden inmez", "none", run(k));
    publish("991231.0100", "<b>düzeldi</b>", false); assertEquals("done", run(k)); assertEquals("<b>düzeldi</b>", index(k));
  }
  @Test public void ustUsteYama() throws Exception { publish("991231.0000", "bir", false); Content k = new Content(c); run(k); k.confirm(); publish("991231.0100", "iki", false); assertEquals("done", run(k)); k.confirm(); assertEquals("iki", index(new Content(c))); assertEquals("yeni 991231.0100", Content.text(k.open("assets/yeni.js"))); }
  @Test public void eskiYamaKurulmaz() throws Exception { publish("200101.0000", "eski", false); assertEquals("none", run(new Content(c))); }
}
