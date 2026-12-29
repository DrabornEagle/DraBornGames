package com.draborneagle.drabornrunner;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import android.widget.Toast;
import android.graphics.Color;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.*;
import org.json.JSONObject;

// The APK contains a complete offline client. A verified update is activated
// on a fresh launch, never between two requests in a running world.
public final class Runner extends Activity {
    private static final String HOST="appassets.androidplatform.net";
    private static final String HOME="https://"+HOST+"/";
    private static final String CHANNEL="https://raw.githubusercontent.com/DrabornEagle/DraBornGames/main/DraBornRunner/dist/";
    private static final String APK="https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornRunner.apk";
    private WebView web;
    private File active;
    private String build;
    private final Map<String,String> types=new HashMap<>();
    private static final java.util.concurrent.ExecutorService updates=java.util.concurrent.Executors.newSingleThreadExecutor();

    @Override @SuppressLint("SetJavaScriptEnabled")
    public void onCreate(Bundle state){
        super.onCreate(state);
        fullscreen();
        types.put("js","text/javascript"); types.put("html","text/html");types.put("css","text/css");
        types.put("png","image/png");types.put("svg","image/svg+xml");types.put("mp3","audio/mpeg");
        types.put("json","application/json");types.put("webmanifest","application/manifest+json");types.put("woff2","font/woff2");
        try{
            JSONObject builtin=new JSONObject(new String(read(getAssets().open("manifest.json"),128*1024),StandardCharsets.UTF_8));
            build=builtin.getString("build");
            String stored=getPreferences(MODE_PRIVATE).getString("current","");
            if(stored.matches("[a-f0-9]{20}")&&!stored.equals(build)){
                File f=new File(getFilesDir(),stored);
                if(new File(f,"index.html").isFile()&&new File(f,".complete").isFile()){
                    active=f;build=stored;
                }
            }
        }catch(Exception ignore){}
        web=new WebView(this);
        web.setBackgroundColor(Color.rgb(12,23,56));
        WebSettings s=web.getSettings();
        s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setDatabaseEnabled(false);
        s.setMediaPlaybackRequiresUserGesture(false);s.setAllowFileAccess(false);s.setAllowContentAccess(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest request){
                Uri uri=request.getUrl();
                if(uri.toString().startsWith(HOME))return false;
                if((uri.toString().equals(APK) || uri.toString().equals("https://github.com/DrabornEagle/DraBornGames/tree/main/DraBornRunner")))external(uri.toString());
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView w,WebResourceRequest request){
                Uri uri=request.getUrl();
                if(!HOST.equals(uri.getHost()))return null;
                String path=uri.getPath().substring(1);
                if(path.isEmpty())path="index.html";
                String type=types.get(path.substring(path.lastIndexOf('.')+1));
                if(!valid(path)||type==null)return missing();
                try{
                    InputStream in=active==null?getAssets().open(path):new FileInputStream(new File(active,path));
                    return new WebResourceResponse(type,type.startsWith("text/")?"UTF-8":null,in);
                }catch(Exception bad){return missing();}
            }
        });
        web.setWebChromeClient(new WebChromeClient());
        setContentView(web);
        web.loadUrl(HOME+"index.html");
        updates.execute(new Runnable(){public void run(){checkForUpdates();}});
    }
    private static boolean valid(String path){
        return path.matches("([a-zA-Z0-9_-]+/)*[a-zA-Z0-9_.-]+")&&!path.contains("..");
    }
    private static WebResourceResponse missing(){
        return new WebResourceResponse("text/plain","UTF-8",404,"Missing",null,new ByteArrayInputStream(new byte[0]));
    }
    private void fullscreen(){
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }
    private void external(String url){
        try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(url)));}catch(Exception unavailable){
            Toast.makeText(this,"Tarayıcı açılamadı.",Toast.LENGTH_SHORT).show();
        }
    }
    private static byte[] read(InputStream stream,int limit) throws IOException{
        try(InputStream in=stream; ByteArrayOutputStream out=new ByteArrayOutputStream()){
            byte[] buf=new byte[16384]; int n;
            while((n=in.read(buf))!=-1){
                if(n+out.size()>limit)throw new IOException("size");
                out.write(buf,0,n);
            }
            return out.toByteArray();
        }
    }
    private static byte[] get(String name,int limit)throws IOException{
        HttpURLConnection c=(HttpURLConnection)new URL(CHANNEL+name).openConnection();
        c.setConnectTimeout(6500);c.setReadTimeout(12000);c.setUseCaches(false);c.setInstanceFollowRedirects(false);
        try{
            if(c.getResponseCode()!=200)throw new IOException("download");
            return read(c.getInputStream(),limit);
        }finally{c.disconnect();}
    }
    private static boolean matches(byte[] data,String expected)throws Exception{
        StringBuilder h=new StringBuilder();
        for(byte b:MessageDigest.getInstance("SHA-256").digest(data))h.append(String.format(Locale.ROOT,"%02x",b&255));
        return h.toString().equals(expected);
    }
    private static void clean(File f){
        File[] children=f.listFiles();
        if(children!=null)for(File child:children)clean(child);
        f.delete();
    }
    private void checkForUpdates(){
        try{
            JSONObject manifest=new JSONObject(new String(get("manifest.json",128*1024),StandardCharsets.UTF_8));
            String next=manifest.getString("build");
            if(manifest.getInt("nativeCode")>getPackageManager().getPackageInfo(getPackageName(),0).versionCode){
                runOnUiThread(new Runnable(){public void run(){
                    if(!isFinishing()&&!isDestroyed())new AlertDialog.Builder(Runner.this).setTitle("Yeni Android sürümü")
                    .setMessage("İmzalı APK dosyasını GitHub’dan indirip kurabilirsin.")
                    .setPositiveButton("İndir",(d,i)->external(APK)).setNegativeButton("Sonra",null).show();
                }});
                return;
            }
            if(next.equals(build)||!next.matches("[a-f0-9]{20}"))return;
            JSONObject files=manifest.getJSONObject("files");
            if(files.length()>180||!files.has("index.html"))throw new IOException("manifest");
            File stage=new File(getFilesDir(),"staging"),out=new File(getFilesDir(),next);
            clean(stage);stage.mkdirs();
            int total=0;
            Iterator<String> names=files.keys();
            while(names.hasNext()){
                String path=names.next();
                JSONObject info=files.getJSONObject(path);
                int size=info.getInt("size");
                if(!valid(path)||!types.containsKey(path.substring(path.lastIndexOf('.')+1))||size<1||size>16000000||(total+=size)>80000000)throw new IOException("size");
                String sha=info.getString("sha256");
                byte[] data=null;
                try{
                    data=read(active==null?getAssets().open(path):new FileInputStream(new File(active,path)),size);
                }catch(IOException ignored){}
                if(data==null||!matches(data,sha))data=get(path,size);
                if(data.length!=size||!matches(data,sha))throw new IOException("hash");
                File dest=new File(stage,path);
                dest.getParentFile().mkdirs();
                try(FileOutputStream stream=new FileOutputStream(dest)){stream.write(data);stream.getFD().sync();}
            }
            new File(stage,".complete").createNewFile();
            if(out.exists())clean(out);
            if(stage.renameTo(out)&&getPreferences(MODE_PRIVATE).edit().putString("current",next).commit()){
                File[] old=getFilesDir().listFiles();
                if(old!=null)for(File f:old)if(f.getName().matches("[a-f0-9]{20}")&&!f.equals(out)&&!f.equals(active))clean(f);
                runOnUiThread(new Runnable(){public void run(){
                    if(!isDestroyed())Toast.makeText(Runner.this,"Güncelleme hazır. Bir sonraki açılışta uygulanacak.",Toast.LENGTH_LONG).show();
                }});
            }
        }catch(Exception offline){android.util.Log.i("DraBornRunner","Önceki paket korunuyor.");}
    }
    @Override protected void onResume(){super.onResume();fullscreen();if(web!=null)web.onResume();}
    @Override protected void onPause(){if(web!=null)web.onPause();super.onPause();}
    @Override public void onWindowFocusChanged(boolean focused){super.onWindowFocusChanged(focused);if(focused)fullscreen();}
    @Override public void onBackPressed(){web.evaluateJavascript("window.backToRunner&&window.backToRunner()",null);}
    @Override public void onDestroy(){if(web!=null)web.destroy();super.onDestroy();}
}
