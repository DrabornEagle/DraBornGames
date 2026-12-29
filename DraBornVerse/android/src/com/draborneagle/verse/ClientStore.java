package com.draborneagle.verse;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.*;
import org.json.JSONObject;

/** The current WebView keeps one immutable build for the duration of the session. */
final class ClientStore {
    static final String SOURCE = "https://raw.githubusercontent.com/DrabornEagle/DraBornGames/main/DraBornVerse/dist/";
    private final Context app;
    private final File root;
    private final String active;
    private final SharedPreferences prefs;
    ClientStore(Context context) {
        app = context.getApplicationContext();
        root = new File(app.getFilesDir(), "clients");
        root.mkdirs();
        prefs = app.getSharedPreferences("launcher", 0);
        if(prefs.getInt("shell",0)!=2)prefs.edit().remove("ready").putInt("shell",2).commit();
        active = prefs.getString("ready", "");
    }
    static boolean safe(String path) {
        return path.matches("[A-Za-z0-9_./-]+") && !path.contains("..") && !path.startsWith("/");
    }
    InputStream open(String path) throws IOException {
        if(!safe(path)) throw new IOException("Invalid file");
        if(!active.isEmpty()) {
            File local = new File(new File(root,active),path);
            if(local.isFile()) return new FileInputStream(local);
        }
        return app.getAssets().open(path);
    }
    private byte[] read(InputStream stream, int limit) throws IOException {
        try (InputStream in=stream; ByteArrayOutputStream out=new ByteArrayOutputStream()) {
            byte[] buf=new byte[16384];
            int n;
            while((n=in.read(buf))!=-1) {
                if(out.size()+n>limit) throw new IOException("File too large");
                out.write(buf,0,n);
            }
            return out.toByteArray();
        }
    }
    private byte[] get(String path,int max) throws IOException {
        HttpURLConnection conn=(HttpURLConnection)new URL(SOURCE+path).openConnection();
        try {
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(5500);
            conn.setReadTimeout(10000);
            conn.setUseCaches(false);
            if(conn.getResponseCode()!=200) throw new IOException("Remote unavailable");
            return read(conn.getInputStream(),max);
        } finally {conn.disconnect();}
    }
    static String hash(byte[] data) throws Exception {
        StringBuilder result=new StringBuilder();
        for(byte b:MessageDigest.getInstance("SHA-256").digest(data))
            result.append(String.format(Locale.US,"%02x", b & 255));
        return result.toString();
    }
    private void discard(File dir) {
        File[] children=dir.listFiles();
        if(children!=null) for(File f:children) discard(f);
        dir.delete();
    }
    synchronized boolean update() throws Exception {
        JSONObject meta=new JSONObject(new String(get("client.json?m="+System.currentTimeMillis()/60000,65536),"UTF-8"));
        String rev=meta.getString("build");
        if(!rev.matches("[a-f0-9]{40}") || meta.optInt("code")>2 || rev.equals(active))return false;
        if(rev.equals(prefs.getString("ready","")))return true;
        String installed=new JSONObject(new String(read(open("version.json"),4096),"UTF-8")).getString("build");
        if(installed.equals(rev))return false;
        JSONObject files=meta.getJSONObject("files");
        if(!files.has("index.html")||!files.has("version.json")||files.length()>250)return false;
        File stage=new File(root,rev);
        int left=48*1024*1024;
        for(Iterator<String> it=files.keys();it.hasNext();) {
            String path=it.next();
            if(!safe(path))return false;
            String checksum=files.getString(path);
            byte[] data=null;
            try {data=read(open(path),left);}catch(IOException missing){}
            if(data==null||!hash(data).equals(checksum))data=get(path+"?v="+rev,left);
            if(!hash(data).equals(checksum))return false;
            left-=data.length;
            File file=new File(stage,path);
            file.getParentFile().mkdirs();
            try(FileOutputStream out=new FileOutputStream(file)){out.write(data);}
        }
        if(!prefs.edit().putString("ready",rev).commit())return false;
        File[] siblings=root.listFiles();
        if(siblings!=null) for(File dir:siblings)
            if(!dir.getName().equals(active)&&!dir.equals(stage))discard(dir);
        return true;
    }
}
