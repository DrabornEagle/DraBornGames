package com.draborneagle.run;

import static org.junit.Assert.*;

import android.Manifest;
import android.content.pm.*;
import java.util.Arrays;
import org.json.JSONObject;
import org.junit.*;
import org.junit.runner.RunWith;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.annotation.Config;

/** Google Play kuralı: paket kendini mağaza dışından güncelleyemez */
@RunWith(RobolectricTestRunner.class) @Config(sdk = 34)
public class PlayKuralTest extends YamaTest {
  @Test public void kurulumIzniVeAliciYok() throws Exception {
    PackageInfo p = c.getPackageManager().getPackageInfo(c.getPackageName(), PackageManager.GET_PERMISSIONS | PackageManager.GET_RECEIVERS);
    assertFalse(Arrays.asList(p.requestedPermissions).contains(Manifest.permission.REQUEST_INSTALL_PACKAGES)); assertTrue(p.receivers == null || p.receivers.length == 0);
    assertThrows(ClassNotFoundException.class, () -> Class.forName("com.draborneagle.run.InstallReceiver"));
  }
  @Test public void yeniApkAranmaz() throws Exception { files.put("/apk.json", b(new JSONObject().put("code", 99).toString())); assertEquals("none", run(new Content(c))); assertFalse(hits.contains("/apk.json")); }
}
