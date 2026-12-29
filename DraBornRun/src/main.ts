import './ui/style.css'; import { Engine } from './render/engine.ts'; import { App } from './ui/app.ts'; import { Launcher, native } from './ui/launcher.ts'; import { net } from './net/net.ts';
const c = document.getElementById('c') as HTMLCanvasElement; const L = new Launcher(); document.getElementById('ui')!.append(L.el); requestAnimationFrame(() => L.el.classList.add('on')); document.getElementById('pre')?.remove(); if (native) document.documentElement.classList.add('app');
(async () => {
  L.status(); if (await L.update()) return; L.set(0.12, 'Hesap denetleniyor'); const who = net.resume(); L.set(0.2, 'Motor ısınıyor'); await new Promise(r => setTimeout(r, 30));
  let app: App; try { const E = new Engine(c); app = new App(E, c); app.quality(); } catch (e) { console.error(e); L.set(0.2, 'Bu cihaz 3B grafikleri açamadı', 'Tarayıcını güncelle ve WebGL 2 desteğini aç'); return; } addEventListener('resize', () => app.E.resize(innerWidth, innerHeight));
  await app.boot((f, m) => L.set(0.25 + f * 0.65, m)); L.set(0.93, 'Son dokunuşlar'); await Promise.race([who, new Promise(r => setTimeout(r, 5000))]); await document.fonts.ready.catch(() => {});
  let last = performance.now(); const loop = (n: number) => { requestAnimationFrame(loop); const dt = Math.min(0.1, (n - last) / 1000); last = n; if (!document.hidden) app.frame(dt); }; requestAnimationFrame(loop); L.ready(); L.onGo = () => { app.enter(); L.bye(); }; (window as any).app = app; who.then(r => { if (r && app.state !== 'boot') app.synced(); });
})();
