package com.draborneagle.run;

import static org.junit.Assert.*;

import org.json.*;
import org.junit.*;
import org.junit.runner.RunWith;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.annotation.Config;

/** Yalnız siteden kurulan sürüm: yeni APK iner, özeti tutmayan APK kurulmaz. Temel yama testleri de aynı sunucuyla koşar. */
@RunWith(RobolectricTestRunner.class) @Config(sdk = 34)
public class PaketTest extends YamaTest {
  @Test public void yeniApkIner() throws Exception {
    byte[] a = b("apk içeriği"); String u = "http://127.0.0.1:" + s.getLocalPort(); files.put("/oyun.apk", a); files.put("/apk.json", b(new JSONObject().put("code", 2).put("version", "0.2").put("size", a.length).put("sha256", sha(a)).put("url", u + "/oyun.apk").put("notes", new JSONArray().put("yeni")).toString())); assertEquals("apk", run(new Content(c)));
    files.put("/apk.json", b(new JSONObject().put("code", 2).put("sha256", sha(b("başka"))).put("url", u + "/oyun.apk").toString())); assertEquals("err", run(new Content(c)));
  }
}
