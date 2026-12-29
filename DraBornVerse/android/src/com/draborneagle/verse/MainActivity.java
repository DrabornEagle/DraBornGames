package com.draborneagle.verse;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.*;

public final class MainActivity extends Activity {
    private static final String ORIGIN="https://appassets.androidplatform.net/DraBornVerse/";
    private WebView web;
    private ClientStore store;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        store=new ClientStore(this);
        web=new WebView(this);
        web.setBackgroundColor(0xff20130e);
        setContentView(web);
        WebSettings s=web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportMultipleWindows(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r) {
                String url=r.getUrl().toString();
                if(!url.startsWith(ORIGIN))return null;
                String path=r.getUrl().getPath().substring("/DraBornVerse/".length());
                if(path.isEmpty())path="index.html";
                if(path.equals("check-update")){
                    String status;
                    try{status=store.update()?"ready":"unchanged";}
                    catch(Exception e){status="failed";}
                    return new WebResourceResponse("text/plain","UTF-8",200,"OK",Collections.singletonMap("Cache-Control","no-store"),new ByteArrayInputStream(status.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
                }
                try {
                    String mime=MimeTypeMap.getSingleton().getMimeTypeFromExtension(path.substring(path.lastIndexOf('.')+1));
                    if(path.endsWith(".js"))mime="text/javascript";
                    if(path.endsWith(".woff2"))mime="font/woff2";
                    if(path.endsWith(".webmanifest"))mime="application/manifest+json";
                    if(path.endsWith(".svg"))mime="image/svg+xml";
                    if(mime==null)mime="application/octet-stream";
                    Map<String,String> headers=new HashMap<>();
                    headers.put("Cache-Control","no-cache");
                    return new WebResourceResponse(mime,mime.startsWith("text/")?"UTF-8":null,200,"OK",headers,store.open(path));
                }catch(IOException ignored){
                    return new WebResourceResponse("text/plain","UTF-8",404,"Missing",null,new ByteArrayInputStream(new byte[0]));
                }
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest req){
                String url=req.getUrl().toString();
                if(url.startsWith(ORIGIN))return false;
                if(url.equals("https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornVerse.apk")){
                    try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(url)));}catch(Exception ignored){}
                }
                return true;
            }
        });
        web.loadUrl(ORIGIN+"index.html");
        new Thread(()->{
            try{
                if(store.update())runOnUiThread(()->Toast.makeText(this,"Oyun güncellendi. Yeni sürüm bir sonraki açılışta etkin.",Toast.LENGTH_LONG).show());
            }catch(Exception offline){/* Keep the last verified build and retry next launch. */}
        },"verse-update").start();
    }
    @Override public void onWindowFocusChanged(boolean focus){
        super.onWindowFocusChanged(focus);
        if(focus)getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY|View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }
    @Override public void onBackPressed(){
        web.evaluateJavascript("(function(){if(document.querySelector('#stage:not([hidden]),#overlay:not([hidden])')){document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return true}return false})()",v->{if("false".equals(v))finish();});
    }
    @Override protected void onPause(){web.onPause();super.onPause();}
    @Override protected void onResume(){super.onResume();web.onResume();}
    @Override protected void onDestroy(){web.destroy();super.onDestroy();}
}
