package com.draborneagle.platform;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import org.json.JSONObject;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.*;
import java.util.concurrent.Executors;
import java.util.concurrent.ExecutorService;

public final class GameActivity extends Activity {
    static final String HOME="https://appassets.androidplatform.net/DraBornPlatform/";
    static final String REPO="https://raw.githubusercontent.com/DrabornEagle/DraBornGames/main/DraBornPlatform/dist/";
    final ExecutorService updates=Executors.newSingleThreadExecutor();
    WebView web;
    volatile File active;
    volatile boolean playing;

    @Override @SuppressLint("SetJavaScriptEnabled")
    public void onCreate(Bundle state) {
        super.onCreate(state);
        immersive();
        File current=currentDir();
        if(current!=null && new File(current,"index.html").isFile())active=current;
        web=new WebView(this);
        web.setBackgroundColor(Color.rgb(0,122,245));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){
                Uri u=r.getUrl();
                if(u.toString().startsWith(HOME))return false;
                if("https".equals(u.getScheme()) && "github.com".equals(u.getHost())){
                    try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ignored){}
                }
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest req){
                String url=req.getUrl().toString();
                if(!url.startsWith(HOME))return null;
                String name=req.getUrl().getPath().substring("/DraBornPlatform/".length());
                if(name.isEmpty())name="index.html";
                if(!safe(name))return missing();
                try {
                    String ext=name.substring(name.lastIndexOf('.')+1);
                    String mime=MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
                    if(ext.equals("js"))mime="application/javascript";
                    if(ext.equals("webp"))mime="image/webp";
                    if(ext.equals("woff2"))mime="font/woff2";
                    if(ext.equals("webmanifest"))mime="application/manifest+json";
                    if(mime==null)mime="application/octet-stream";
                    return new WebResourceResponse(mime,null,open(active,name));
                }catch(IOException e){return missing();}
            }
            @Override public void onPageFinished(WebView v,String url){
                if(url.startsWith(HOME+"loader.html"))updates.execute(GameActivity.this::check);
            }
        });
        setContentView(web);
        web.loadUrl(HOME+"loader.html");
    }

    private File currentDir(){
        String id=getSharedPreferences("game",MODE_PRIVATE).getString("live","");
        return id.matches("[0-9a-f]{16}")?new File(getFilesDir(),id):null;
    }
    private static boolean safe(String name){
        return name.matches("[a-zA-Z0-9_./-]+")&&!name.startsWith("/")&&!name.contains("..");
    }
    private static WebResourceResponse missing(){return new WebResourceResponse("text/plain","UTF-8",404,"Not found",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));}
    private InputStream open(File dir,String name)throws IOException{
        if(dir==null||name.equals("loader.html"))return getAssets().open(name);
        return new FileInputStream(new File(dir,name));
    }
    private static byte[] read(InputStream stream,int limit)throws IOException{
        try(InputStream in=stream; ByteArrayOutputStream out=new ByteArrayOutputStream()){
            byte[] buf=new byte[16384];
            for(int n;(n=in.read(buf))!=-1;){
                if(out.size()+n>limit)throw new IOException("Size limit");
                out.write(buf,0,n);
            }
            return out.toByteArray();
        }
    }
    private static byte[] download(String path,int max)throws IOException{
        HttpURLConnection c=(HttpURLConnection)new URL(REPO+path).openConnection();
        c.setConnectTimeout(3400);c.setReadTimeout(7000);c.setUseCaches(false);c.setInstanceFollowRedirects(false);
        try{
            if(c.getResponseCode()!=200)throw new IOException("Update unavailable");
            return read(c.getInputStream(),max);
        }finally{c.disconnect();}
    }
    private static void write(File root,String file,byte[] bytes)throws IOException{
        File dest=new File(root,file);dest.getParentFile().mkdirs();
        try(FileOutputStream out=new FileOutputStream(dest)){out.write(bytes);out.getFD().sync();}
    }
    private static void discard(File file){
        File[] children=file.listFiles();
        if(children!=null)for(File child:children)discard(child);
        file.delete();
    }
    private void progress(int percent,String message){
        runOnUiThread(()->{if(web!=null)web.evaluateJavascript("window.step("+percent+","+JSONObject.quote(message)+")",null);});
    }
    private void check(){
        File temp=null;
        try{
            progress(14,"GitHub sürümü kontrol ediliyor");
            JSONObject current=new JSONObject(new String(read(open(active,"version.json"),65536),"UTF-8"));
            byte[] bytes=download("version.json?t="+System.currentTimeMillis()/60000,65536);
            JSONObject next=new JSONObject(new String(bytes,"UTF-8"));
            String build=next.getString("build");
            if(!build.matches("[a-f0-9]{16}"))throw new IOException();
            if(!build.equals(current.getString("build"))){
                JSONObject files=next.getJSONObject("files"),old=current.getJSONObject("files");
                if(!files.has("index.html")||files.length()>100)throw new IOException();
                temp=new File(getFilesDir(),build+".staging");discard(temp);
                int size=0,i=0;
                for(Iterator<String> it=files.keys();it.hasNext();){
                    String name=it.next();
                    if(!safe(name))throw new IOException();
                    String hash=files.getString(name);
                    byte[] data=hash.equals(old.optString(name))?read(open(active,name),16777216):download(name+"?v="+build,16777216);
                    if((size+=data.length)>67108864)throw new IOException();
                    StringBuilder hex=new StringBuilder();
                    for(byte b:MessageDigest.getInstance("SHA-256").digest(data))hex.append(String.format(Locale.ROOT,"%02x",b&255));
                    if(!hash.contentEquals(hex))throw new IOException();
                    write(temp,name,data);
                    progress(20+(++i*75/files.length()),"Dünya güncelleniyor  "+i+" / "+files.length());
                }
                write(temp,"version.json",bytes);
                File ready=new File(getFilesDir(),build);
                if(ready.exists())discard(ready);
                if(!temp.renameTo(ready))throw new IOException();
                if(!getSharedPreferences("game",MODE_PRIVATE).edit().putString("live",build).commit())throw new IOException();
                File previous=active;active=ready;
                if(previous!=null)discard(previous);
            }
            progress(100,"Hazır • v"+next.getString("version"));
        }catch(Exception e){
            if(temp!=null)discard(temp);
            progress(100,"Cihazdaki sürüm hazır");
        }
        runOnUiThread(()->{if(web!=null)web.postDelayed(()->{
            if(web!=null){playing=true;web.loadUrl(HOME+"index.html");}
        },450);});
    }
    @SuppressWarnings("deprecation")
    private void immersive(){
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN |
            View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |
            View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }
    @Override public void onWindowFocusChanged(boolean hasFocus){super.onWindowFocusChanged(hasFocus);if(hasFocus)immersive();}
    @Override public void onBackPressed(){
        if(!playing){finish();return;}
        web.evaluateJavascript("typeof window.dbpBack==='function' && window.dbpBack()",r->{if(!"true".equals(r))finish();});
    }
    @Override public void onPause(){if(web!=null)web.onPause();super.onPause();}
    @Override public void onResume(){super.onResume();if(web!=null)web.onResume();}
    @Override public void onDestroy(){
        updates.shutdownNow();if(web!=null){web.destroy();web=null;}super.onDestroy();
    }
}
