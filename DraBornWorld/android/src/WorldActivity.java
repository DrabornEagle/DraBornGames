package com.draborneagle.drabornworld;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.net.Uri;
import android.view.View;
import android.view.WindowManager;
import android.webkit.*;
import java.io.IOException;
import java.util.Locale;

public final class WorldActivity extends Activity {
    private static final String APP = "appassets.androidplatform.net";
    private static final String SERVER = "drabornworld.draborneagle.workers.dev";
    private WebView web;
    private static String mime(String path) {
        String ext = path.substring(path.lastIndexOf('.')+1).toLowerCase(Locale.ROOT);
        switch (ext) {
            case "html": return "text/html";
            case "css": return "text/css";
            case "js": return "text/javascript";
            case "png": return "image/png";
            case "webp": return "image/webp";
            case "svg": return "image/svg+xml";
            case "woff2": return "font/woff2";
            case "webmanifest": return "application/manifest+json";
            default: return "text/plain";
        }
    }
    private static WebResourceResponse blocked(){
        return new WebResourceResponse("text/plain","UTF-8",403,"Forbidden",null,null);
    }
    private void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }
    @SuppressLint("SetJavaScriptEnabled")
    @Override protected void onCreate(Bundle s) {
        super.onCreate(s);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        immersive();
        web=new WebView(this);
        web.setBackgroundColor(Color.rgb(8,23,40));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req){
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req){
                Uri uri=req.getUrl();
                if ("https".equals(uri.getScheme()) && SERVER.equals(uri.getHost())) return null;
                if (!"https".equals(uri.getScheme()) || !APP.equals(uri.getHost())) return blocked();
                String p=uri.getPath();
                if(p==null || !p.matches("/[A-Za-z0-9][A-Za-z0-9._-]+")) return blocked();
                String file=p.substring(1);
                try {
                    String type=mime(file);
                    return new WebResourceResponse(type,type.startsWith("text/")?"UTF-8":null,getAssets().open(file));
                } catch(IOException e){return blocked();}
            }
        });
        web.setWebChromeClient(new WebChromeClient());
        setContentView(web);
        web.loadUrl("https://"+APP+"/index.html");
    }
    @Override public void onWindowFocusChanged(boolean focus){
        super.onWindowFocusChanged(focus);
        if(focus)immersive();
    }
    @Override public void onBackPressed(){
        web.evaluateJavascript("window.dbwBack ? window.dbwBack() : false",new ValueCallback<String>(){
            @Override public void onReceiveValue(String value){
                if(!"true".equals(value))finish();
            }
        });
    }
    @Override protected void onPause(){web.onPause();super.onPause();}
    @Override protected void onResume(){super.onResume();web.onResume();immersive();}
    @Override protected void onDestroy(){web.destroy();super.onDestroy();}
}
