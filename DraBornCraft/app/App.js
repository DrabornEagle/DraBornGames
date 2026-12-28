// DraBornCraft Android kabuğu: oyunu tam ekran çalıştırır, güncellemeleri yönetir
import * as Haptics from 'expo-haptics';
import { useKeepAwake } from 'expo-keep-awake';
import { NavigationBar } from 'expo-navigation-bar';
import * as ScreenOrientation from 'expo-screen-orientation';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

import * as updater from './updater';

const BASE = 'https://www.draborneagle.com/DraBornGames/DraBornCraft/';
const HAPTIC = { light: 'Light', medium: 'Medium', heavy: 'Heavy' };

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  useKeepAwake();
  const web = useRef(null);
  const [html, setHtml] = useState(null);
  const [error, setError] = useState('');
  const [key, setKey] = useState(0);
  const deaths = useRef([]);

  const send = useCallback(m => {
    web.current?.injectJavaScript(`window.__native&&window.__native(${JSON.stringify(m)});true;`);
  }, []);
  const upd = useCallback(m => send({ t: 'upd', ...m }), [send]);

  const load = useCallback(async () => {
    setError('');
    try {
      const page = await updater.loadGame();
      // Görüntü süreci yeni çöktüyse oyun en düşük grafikle açılır
      setHtml(deaths.current.length ? page.replace('<head>', '<head><script>window.__dusuk=1</script>') : page);
      setKey(k => k + 1);
    } catch (e) {
      setError(String(e?.message || e));
      SplashScreen.hideAsync().catch(() => {});
    }
  }, []);

  // WebView'in görüntü süreci öldü: yeniden aç, üst üste olursa sonsuz döngü yerine nedenini söyle
  const onGone = useCallback(() => {
    const t = Date.now();
    deaths.current = [...deaths.current.filter(x => t - x < 180000), t];
    if (deaths.current.length < 3) return void load();
    deaths.current = [t];
    setHtml(null);
    setError('Telefonun web bileşeni oyunu çalıştıramadı. Play Store\'dan "Android System WebView" ve Chrome uygulamalarını güncelle, açık uygulamaları kapat, sonra tekrar dene.');
    SplashScreen.hideAsync().catch(() => {});
  }, [load]);

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
    load();
    const back = BackHandler.addEventListener('hardwareBackPress', () => {
      send({ t: 'back' });
      return true;
    });
    return () => back.remove();
  }, [load, send]);

  const onMessage = useCallback(
    e => {
      let m;
      try {
        m = JSON.parse(e.nativeEvent.data);
      } catch {
        return;
      }
      if (m.t === 'haptic') Haptics.impactAsync(Haptics.ImpactFeedbackStyle[HAPTIC[m.k] || 'Light']).catch(() => {});
      else if (m.t === 'ready' || m.t === 'checkUpdate') {
        updater.gameStarted();
        SplashScreen.hideAsync().catch(() => {});
        if (m.t === 'checkUpdate') updater.check(upd);
      } else if (m.t === 'startUpdate') updater.start(upd);
      else if (m.t === 'reload') load();
      else if (m.t === 'exit') BackHandler.exitApp();
    },
    [load, upd]
  );

  // Oyun dışındaki bağlantılar tarayıcıda açılsın
  const onNav = useCallback(r => {
    if (r.url.startsWith(BASE) || /^(about|blob|data):/.test(r.url)) return true;
    if (r.url.startsWith('https://')) Linking.openURL(r.url).catch(() => {});
    return false;
  }, []);

  return (
    <View style={s.root}>
      <StatusBar hidden />
      <NavigationBar hidden />
      {html ? (
        <WebView
          key={key}
          ref={web}
          style={s.web}
          source={{ html, baseUrl: BASE }}
          originWhitelist={['*']}
          onMessage={onMessage}
          onLoadEnd={() => setTimeout(() => SplashScreen.hideAsync().catch(() => {}), 400)}
          onShouldStartLoadWithRequest={onNav}
          onRenderProcessGone={onGone}
          javaScriptEnabled
          domStorageEnabled
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
          setSupportMultipleWindows={false}
          setBuiltInZoomControls={false}
          textZoom={100}
          overScrollMode="never"
          bounces={false}
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          webviewDebuggingEnabled={__DEV__}
        />
      ) : null}
      {error ? (
        <View style={s.err}>
          <Text style={s.title}>Oyun açılamadı</Text>
          <Text style={s.text}>{error}</Text>
          <Pressable style={s.btn} onPress={load}>
            <Text style={s.btnText}>Tekrar dene</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#07090f' },
  web: { flex: 1, backgroundColor: '#07090f' },
  err: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', backgroundColor: '#07090f', padding: 24 },
  title: { color: '#f0c46a', fontSize: 24, fontWeight: '700' },
  text: { color: '#c3cbe0', fontSize: 15, marginVertical: 14, textAlign: 'center' },
  btn: { backgroundColor: '#e9b04a', paddingHorizontal: 26, paddingVertical: 13 },
  btnText: { color: '#1b1408', fontSize: 17, fontWeight: '700' },
});
