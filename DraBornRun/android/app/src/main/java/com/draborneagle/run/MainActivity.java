package com.draborneagle.run;

import android.annotation.SuppressLint;
import android.app.*;
import android.content.*;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.window.OnBackInvokedDispatcher;
import java.io.*;
import java.util.*;
import org.json.JSONObject;

/** Tek ekran: oyun WebView içinde çalışır, dosyaları Content sağlar, yamaları Updater çeker. */
public final class MainActivity extends Activity {
  private static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/"; private static final Map<String, String> MIME = new HashMap<>();
  static { String[] m = {"html", "text/html", "js", "text/javascript", "css", "text/css", "json", "application/json", "webmanifest", "application/manifest+json", "webp", "image/webp", "png", "image/png", "jpg", "image/jpeg", "svg", "image/svg+xml", "m4a", "audio/mp4", "woff2", "font/woff2", "woff", "font/woff"}; for (int i = 0; i < m.length; i += 2) MIME.put(m[i], m[i + 1]); }
  private WebView w; private Content content; private Updater up; private static int crashes; private static long lastCrash;

  @SuppressLint("SetJavaScriptEnabled") @Override protected void onCreate(Bundle b) {
    super.onCreate(b); getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); content = new Content(this); up = new Updater(this, content, o -> js("window.dbrUpdate&&dbrUpdate(" + o + ")"));
    if (BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true); w = new WebView(this); w.setBackgroundColor(getColor(R.color.gok)); w.setOverScrollMode(View.OVER_SCROLL_NEVER); w.setHapticFeedbackEnabled(false); w.setLongClickable(false); w.setOnLongClickListener(v -> !(w.getHitTestResult().getType() == WebView.HitTestResult.EDIT_TEXT_TYPE)); setContentView(w); immersive();
    WebSettings s = w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100); s.setSupportZoom(false); s.setCacheMode(WebSettings.LOAD_NO_CACHE);
    w.addJavascriptInterface(new Bridge(), "DBR"); w.setWebChromeClient(new WebChromeClient()); w.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return HOST.equals(r.getUrl().getHost()) ? serve(r) : null; }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { if (HOST.equals(r.getUrl().getHost())) return false; try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException ignored) {} return true; }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { crashed(); return true; }
    });
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back); if (oldWebView()) return; String q = query(getIntent()); w.loadUrl(HOME + q + (crashes == 0 ? "" : (q.isEmpty() ? "?" : "&") + "hafif=1"));
  }

  /** Sayfa süreci düştü (çoğu zaman bellek): hafif görüntüyle yeniden aç, üç dakikada üç kez düşerse döngüye girme, sor */
  private void crashed() {
    long t = SystemClock.elapsedRealtime(); crashes = t - lastCrash < 180_000 ? crashes + 1 : 1; lastCrash = t; if (crashes < 3) { recreate(); return; }
    if (w != null) { ((ViewGroup) w.getParent()).removeView(w); w.destroy(); w = null; } if (isFinishing()) return;
    new AlertDialog.Builder(this).setTitle("Oyun açık kalamadı").setMessage("Telefonun belleği yetmemiş olabilir. Diğer uygulamaları kapatıp yeniden dene. Düzelmezse Android System WebView uygulamasını güncelle.").setCancelable(false)
      .setPositiveButton("Yeniden dene", (d, x) -> { crashes = 1; recreate(); }).setNegativeButton("Kapat", (d, x) -> { crashes = 0; finish(); }).show();
  }

  private WebResourceResponse serve(WebResourceRequest r) {
    String p = r.getUrl().getPath(); p = p == null || p.length() < 2 ? "index.html" : p.substring(1); Map<String, String> h = new HashMap<>(); h.put("Cache-Control", "no-store"); String ext = p.substring(p.lastIndexOf('.') + 1); String t = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
    try { InputStream in = content.open(p); if (in != null) return new WebResourceResponse(t, t.startsWith("text") || t.contains("json") ? "utf-8" : null, 200, "OK", h, in); } catch (IOException ignored) {} return new WebResourceResponse("text/plain", "utf-8", 404, "Yok", h, new ByteArrayInputStream(new byte[0]));
  }

  private static String query(Intent i) { Uri u = i == null ? null : i.getData(); String o = u == null || u.isOpaque() ? null : u.getQueryParameter("oda"); return o != null && o.matches("[A-Za-z2-9]{5}") ? "?oda=" + o : ""; }
  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); String q = query(i); if (!q.isEmpty() && w != null) w.loadUrl(HOME + q); }
  private boolean oldWebView() { PackageInfo p = WebView.getCurrentWebViewPackage(); int v = 999; try { if (p != null && p.versionName != null) v = Integer.parseInt(p.versionName.split("\\.")[0]); } catch (NumberFormatException ignored) {} if (v >= 94) return false; new AlertDialog.Builder(this).setTitle("Android System WebView eski").setMessage("DraBornRun için Android System WebView uygulamasını Play Store'dan güncelle.").setCancelable(false).setPositiveButton("Güncelle", (d, x) -> { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=com.google.android.webview"))); } catch (ActivityNotFoundException ignored) {} finish(); }).show(); return true; }
  private void js(String s) { runOnUiThread(() -> { if (w != null) w.evaluateJavascript(s, null); }); }
  private void back() { js("window.dbrBack?dbrBack():DBR.exit()"); }
  @SuppressWarnings("deprecation") @SuppressLint("GestureBackNavigation") @Override public void onBackPressed() { back(); }

  @SuppressWarnings("deprecation") private void immersive() { if (Build.VERSION.SDK_INT >= 30) { getWindow().setDecorFitsSystemWindows(false); WindowInsetsController c = getWindow().getInsetsController(); if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); } } else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION); }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }
  @Override protected void onPause() { super.onPause(); if (w != null) w.onPause(); } @Override protected void onResume() { super.onResume(); if (w != null) w.onResume(); }
  @Override protected void onDestroy() { if (w != null) { ((ViewGroup) w.getParent()).removeView(w); w.destroy(); w = null; } super.onDestroy(); }

  /** src/ui/launcher.ts içindeki Native arayüzü */
  private final class Bridge {
    @JavascriptInterface public String info() { try { return new JSONObject().put("code", BuildConfig.VERSION_CODE).put("version", BuildConfig.VERSION_NAME).put("build", content.build).toString(); } catch (Exception e) { return "{}"; } }
    @JavascriptInterface public void check() { up.check(); } @JavascriptInterface public void install() { up.install(); } @JavascriptInterface public void ready() { content.confirm(); } @JavascriptInterface public void exit() { runOnUiThread(() -> moveTaskToBack(true)); }
    @JavascriptInterface public void share(String t) { startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), "Arkadaşını çağır")); }
    @JavascriptInterface public void vibrate(int ms) { Vibrator v = getSystemService(Vibrator.class); if (v != null && v.hasVibrator()) v.vibrate(VibrationEffect.createOneShot(Math.max(1, Math.min(ms, 400)), VibrationEffect.DEFAULT_AMPLITUDE)); }
  }
}
