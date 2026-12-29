package com.draborneagle.drabornland;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.DisplayCutout;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URLConnection;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/** Launch the web game directly from the signed APK. No native JavaScript bridge. */
public final class GameActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/index.html";
    private static final String RELEASES = "/DrabornEagle/DraBornGames/raw/main/downloads/DraBornLand.apk";
    private WebView game;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        FrameLayout frame = new FrameLayout(this);
        game = new WebView(this);
        game.setBackgroundColor(0xff08162a);
        game.setOverScrollMode(View.OVER_SCROLL_NEVER);
        game.setVerticalScrollBarEnabled(false);
        game.setHorizontalScrollBarEnabled(false);
        WebSettings settings = game.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportZoom(false);
        settings.setTextZoom(100);
        settings.setDomStorageEnabled(true);
        settings.setJavaScriptEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUserAgentString(settings.getUserAgentString() + " DraBornLand/" + BuildInfo.VERSION);
        game.setWebViewClient(new LocalClient());
        frame.addView(game);

        if (Build.VERSION.SDK_INT >= 28) {
            frame.setOnApplyWindowInsetsListener((view, insets) -> {
                DisplayCutout cutout = insets.getDisplayCutout();
                int left = cutout == null ? 0 : cutout.getSafeInsetLeft();
                int right = cutout == null ? 0 : cutout.getSafeInsetRight();
                int keyboard = Build.VERSION.SDK_INT >= 30
                    ? insets.getInsets(WindowInsets.Type.ime()).bottom : 0;
                view.setPadding(left, 0, right, keyboard);
                return insets;
            });
        }
        setContentView(frame);
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        game.loadUrl(START);
    }

    @Override @SuppressWarnings("deprecation")
    public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (!focused) return;
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController bars = getWindow().getInsetsController();
            if (bars == null) return;
            bars.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            bars.hide(WindowInsets.Type.systemBars());
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN |
                View.SYSTEM_UI_FLAG_HIDE_NAVIGATION);
        }
    }

    @Override @SuppressWarnings("deprecation")
    public void onBackPressed() {
        back();
    }

    private void back() {
        if (game == null) return;
        // Let the game close the current panel, or minimize from the bare launcher.
        game.evaluateJavascript(
            "(() => { if (document.querySelector('#launcher:not([hidden])') && " +
            "document.querySelector('#shade[hidden]')) return true; " +
            "window.dispatchEvent(new Event('draborn-back')); return false; })()",
            minimize -> {
                if (!isFinishing() && !isDestroyed() && "true".equals(minimize)) {
                    moveTaskToBack(true);
                }
            });
    }

    @Override
    protected void onPause() {
        if (game != null) game.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (game != null) game.onResume();
    }

    @Override
    protected void onDestroy() {
        releaseWebView();
        super.onDestroy();
    }

    private void releaseWebView() {
        if (game == null) return;
        ((ViewGroup) game.getParent()).removeView(game);
        game.destroy();
        game = null;
    }

    private static String mime(String path) {
        String lower = path.toLowerCase(Locale.ROOT);
        if (lower.endsWith(".html")) return "text/html";
        if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "text/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".woff2")) return "font/woff2";
        if (lower.endsWith(".woff")) return "font/woff";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".json")) return "application/json";
        if (lower.endsWith(".webmanifest")) return "application/manifest+json";
        if (lower.endsWith(".mp3")) return "audio/mpeg";
        if (lower.endsWith(".ogg")) return "audio/ogg";
        if (lower.endsWith(".wav")) return "audio/wav";
        if (lower.endsWith(".wasm")) return "application/wasm";
        String type = URLConnection.guessContentTypeFromName(lower);
        return type == null ? "application/octet-stream" : type;
    }

    private static WebResourceResponse missing() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
            null, new ByteArrayInputStream(new byte[0]));
    }

    private final class LocalClient extends WebViewClient {
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            if (view != game) return true;
            releaseWebView();
            if (!isFinishing() && !isDestroyed()) {
                String hint = detail.didCrash()
                    ? "Sorun tekrarlanırsa Android System WebView ve Chrome güncellemelerini kontrol et."
                    : "Bellek açmak için arka planda çalışan uygulamaları kapat.";
                new AlertDialog.Builder(GameActivity.this)
                    .setTitle("Oyun görüntüsü durdu")
                    .setMessage(hint)
                    .setPositiveButton("Yeniden aç", (dialog, which) -> recreate())
                    .setNegativeButton("Kapat", (dialog, which) -> finish())
                    .setCancelable(false)
                    .show();
            }
            return true;
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!request.isForMainFrame() || !"https".equals(url.getScheme())) return true;
            String path = url.getPath();
            if (HOST.equals(url.getAuthority()) && "/index.html".equals(path)) return false;
            if ("github.com".equals(url.getAuthority()) && path != null &&
                    path.equals(RELEASES) && !path.contains("..")) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, url)
                        .addCategory(Intent.CATEGORY_BROWSABLE));
                } catch (ActivityNotFoundException e) {
                    Toast.makeText(GameActivity.this, "Tarayıcı bulunamadı.", Toast.LENGTH_LONG).show();
                }
            }
            return true;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!request.isForMainFrame() &&
                    ("blob".equals(url.getScheme()) || "data".equals(url.getScheme()))) return null;
            if (!"https".equals(url.getScheme())) return missing();
            if (!HOST.equals(url.getAuthority())) {
                // The launcher calls the release API, the game calls the multiplayer server.
                // Only APK assets may serve a document in this WebView.
                return request.isForMainFrame() ? missing() : null;
            }

            String path = url.getPath();
            if (path == null || !path.startsWith("/") || path.contains("..") ||
                    path.contains("//") || path.contains("\\") || path.indexOf(0) >= 0 ||
                    (request.isForMainFrame() && !"/index.html".equals(path))) return missing();
            try {
                InputStream data = getAssets().open(path.substring(1));
                String type = mime(path);
                Map<String, String> headers = new HashMap<>();
                headers.put("Cache-Control", "no-store");
                // AssetInputStream knows its length, including for packaged audio.
                headers.put("Content-Length", Integer.toString(data.available()));
                headers.put("X-Content-Type-Options", "nosniff");
                headers.put("Content-Security-Policy",
                    "script-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'none'");
                return new WebResourceResponse(type, type.startsWith("text/") ? "UTF-8" : null,
                    200, "OK", headers, data);
            } catch (IOException e) {
                return missing();
            }
        }
    }
}
