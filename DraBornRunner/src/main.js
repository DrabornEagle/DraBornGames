import './style.css'
import {
  createIcons,
  Users,
  Volume2,
  VolumeX,
  Settings,
  Play,
  ChevronsRight,
  ChevronRight,
  Shirt,
  Map as MapIcon,
  Signal,
  Download,
  UserRoundPlus,
  Pause,
  Zap,
  ArrowBigUp,
  X,
  LogOut,
  Lock,
  Copy,
  Maximize,
  RotateCcw,
  House,
  ArrowRight,
  RefreshCw,
} from 'lucide'
import { worlds, runners, modes, themes } from './worlds.js'
import { Run, clamp } from './physics.js'
import { auth, sign, api, health, setAuth, connect } from './net.js'
import { begin, mute, music, enabled, sfx } from './audio.js'
import { updater, download } from './update.js'
const $ = (s) => document.querySelector(s)
const icons = {
  Users,
  Volume2,
  VolumeX,
  Settings,
  Play,
  ChevronsRight,
  ChevronRight,
  Shirt,
  Map: MapIcon,
  Signal,
  Download,
  UserRoundPlus,
  Pause,
  Zap,
  ArrowBigUp,
  X,
  LogOut,
  Lock,
  Copy,
  Maximize,
  RotateCcw,
  House,
  ArrowRight,
  RefreshCw,
}
const refresh = () => createIcons({ icons })
const icon = (n) => '<i data-lucide="' + n + '"></i>'
const btn = (a, text, cls = '', v = '') =>
  '<button class="' + cls + '" data-action="' + a + '" data-value="' + v + '">' + text + '</button>'
const mobile = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0
const panel = $('#panel'),
  game = $('#game'),
  veil = $('#veil'),
  launcher = $('#launcher')
const repo = 'https://github.com/DrabornEagle/DraBornGames/tree/main/DraBornRunner'
let id = Number(localStorage.getItem('dbr.character')) || 0
let quality = localStorage.getItem('dbr.quality') || (mobile ? 'balanced' : 'high')
let controls = localStorage.getItem('dbr.controls') || (mobile ? 'touch' : 'keys')
let progress,
  stage,
  view,
  run,
  connection,
  team = [],
  host = true,
  dialog = '',
  disposePortrait
let toastTimer,
  portraitVersion = 0,
  playing = false,
  starting = false,
  raf,
  last,
  sendTime = 0,
  deadline = 0,
  guideTime = 0
let verified = false,
  onNetwork = true
const preload = () => import('./view.js')

function loadProgress() {
  progress = JSON.parse(
    localStorage.getItem('dbr.progress.' + (auth.name || 'guest')) || '{"stage":0,"unlocked":0,"best":{}}',
  )
  stage = progress.stage
}
function saveProgress() {
  localStorage.setItem('dbr.progress.' + (auth.name || 'guest'), JSON.stringify(progress))
}
async function syncProgress() {
  if (!auth.token) return
  const user = auth.name
  try {
    const { best } = await api('progress', { best: progress.best })
    if (user !== auth.name) return
    for (const [i, n] of Object.entries(best)) progress.best[i] = Math.max(progress.best[i] ?? 0, n)
    const unlocked = Math.min(
      worlds.length - 1,
      Math.max(0, ...Object.keys(best).map((k) => Number(k) + 1)),
    )
    if (unlocked > progress.unlocked) {
      progress.unlocked = unlocked
      progress.stage = unlocked
      if (!playing && !starting) stage = unlocked
    }
    saveProgress()
    if (dialog === 'map') map()
  } catch {
    if (user !== auth.name) {
      loadProgress()
      updateProfile()
    }
  }
}
loadProgress()
function updateProfile() {
  $('#user').textContent = auth.name || 'Misafir'
  $('#sign').innerHTML = (auth.name ? 'Hesabım' : 'Giriş yap') + icon('chevron-right')
  $('#sound').innerHTML = icon(enabled ? 'volume-2' : 'volume-x')
  $('#sound').setAttribute('aria-label', enabled ? 'Sesi kapat' : 'Sesi aç')
  $('#account img').style.filter = ['', 'hue-rotate(247deg)', 'hue-rotate(146deg)'][id]
  document.body.classList.toggle('touch', controls === 'touch')
  refresh()
}
function toast(msg, ms = 2850) {
  const el = $('#toast')
  el.hidden = false
  el.textContent = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (el.hidden = true), ms)
}
function close() {
  ++portraitVersion
  disposePortrait?.()
  disposePortrait = null
  dialog = ''
  veil.hidden = true
  panel.replaceChildren()
  last = performance.now()
}
function modal(name, title, html, wide = false) {
  close()
  clearKeys()
  dialog = name
  veil.hidden = false
  panel.classList.toggle('wide', wide)
  panel.innerHTML =
    '<h2>' +
    title +
    '<button aria-label="Kapat" class="circle" data-action="close">' +
    icon('x') +
    '</button></h2>' +
    html
  panel.scrollTop = 0
  refresh()
}
function settings() {
  modal(
    'settings',
    'Ayarlar',
    '<div class="line">Müzik ve sesler' +
      btn('sound', icon(enabled ? 'volume-2' : 'volume-x') + (enabled ? 'Açık' : 'Kapalı')) +
      '</div>' +
      '<div class="line">Grafik kalitesi' +
      btn('quality', quality === 'high' ? 'Yüksek' : 'Dengeli') +
      '</div>' +
      '<div class="line">Kontrol' +
      btn('controls', controls === 'touch' ? 'Dokunmatik' : 'Klavye') +
      '</div>' +
      '<div class="line">Ekran' +
      btn('full', icon('maximize') + 'Tam ekran') +
      '</div>' +
      '<p>Yön tuşları veya WASD ile hareket et. İki kez zıplamak için boşluk tuşuna iki kez bas. Shift ile atıl, Esc ile menüyü aç.</p>' +
      '<div class="row">' +
      btn('update', icon('refresh-cw') + 'Güncellemeleri denetle') +
      btn('repo', 'GitHub') +
      '</div>',
  )
}
function account(tab = 'login') {
  if (auth.name) {
    modal(
      'account',
      auth.name,
      '<p>Arkadaşların, oyuncu adını kullanarak sana istek gönderebilir. Tamamladığın bölümler ve en iyi skorların hesabınla eşitlenir.</p><div class="row">' +
        btn('friends', icon('users') + 'Arkadaşlar') +
        btn('logout', icon('log-out') + 'Çıkış yap') +
        '</div>',
    )
    return
  }
  const register = tab === 'register'
  modal(
    'account',
    'Oyuncu hesabı',
    '<div class="tabs row">' +
      btn('login', 'Giriş yap', register ? '' : 'active') +
      btn('register', 'Kayıt ol', register ? 'active' : '') +
      '</div>' +
      '<form data-form="' +
      tab +
      '"><label>Oyuncu adı<input name="player" autocomplete="username" placeholder="3–18 harf, rakam veya _" maxlength="18" required></label><label>Parola<input name="password" autocomplete="' +
      (register ? 'new' : 'current') +
      '-password" type="password" minlength="8" maxlength="96" placeholder="En az 8 karakter" required></label><small class="hint"></small><button class="primary">' +
      (register ? 'Hesap oluştur' : 'Giriş yap') +
      '</button></form>',
  )
}
async function friends() {
  modal(
    'friends',
    'Arkadaşlar',
    '<div class="stack">' +
      (auth.name
        ? '<form data-form="add"><div class="row"><input name="player" placeholder="Arkadaşının oyuncu adı" maxlength="18" required style="width:54%"><button>İstek gönder</button></div></form><div id="list">Liste alınıyor…</div>'
        : '<small>Oyuncu adıyla arkadaş eklemek için giriş yap. Misafir olarak dünya koduyla katılabilirsin.</small>' +
          btn('account', 'Giriş yap / Kayıt ol', 'active')) +
      '<form data-form="join"><label>Dünya koduyla katıl<input name="code" placeholder="10 haneli kod" minlength="10" maxlength="10" required autocapitalize="characters"></label><button class="primary">Dünyaya katıl</button></form></div>',
  )
  if (!auth.name) return
  try {
    const { friends } = await api('friends')
    if (dialog !== 'friends') return
    $('#list').innerHTML =
      friends
        .map(
          (m) =>
            '<div class="line"><span>' +
            m.name +
            '<small>' +
            {
              request: 'Arkadaşlık isteği',
              sent: 'İstek gönderildi',
              friend: m.playing ? 'Oyunda' : 'Çevrimdışı',
            }[m.state] +
            '</small></span><span class="row">' +
            (m.state === 'request'
              ? btn('accept', 'Kabul et', 'active', m.name)
              : m.playing
                ? btn('join', 'Katıl', 'active', m.name)
                : '') +
            btn('remove', icon('x'), 'remove', m.name) +
            '</span></div>',
        )
        .join('') || '<small>Henüz arkadaşın yok.</small>'
    $('#list').innerHTML += btn('friends', icon('refresh-cw') + 'Yenile', 'big')
    refresh()
  } catch (e) {
    if ($('#list')) $('#list').textContent = e.message
  }
}
async function characters(preferred = id) {
  const r = runners[preferred]
  modal(
    'characters',
    'Koşucunu seç',
    '<div id="portrait"></div><div class="choices">' +
      runners
        .map((m, i) =>
          btn(
            'select',
            '<b style="--tint:' +
              m.color +
              '">' +
              m.name +
              '</b><small>' +
              m.species +
              '</small><small>' +
              m.perk +
              '</small>',
            preferred === i ? 'active' : '',
            i,
          ),
        )
        .join('') +
      '</div>' +
      btn('choose', r.name + ' ile devam et', 'primary big', preferred),
    true,
  )
  const version = ++portraitVersion
  const mod = await preload()
  if (version === portraitVersion) disposePortrait = mod.portrait($('#portrait'), preferred)
}
function map() {
  modal(
    'map',
    'Bölümler',
    '<div class="levels">' +
      worlds
        .map(
          (m, i) =>
            '<button ' +
            (i > progress.unlocked ? 'disabled' : '') +
            ' data-action="stage" data-value="' +
            i +
            '" class="' +
            (stage === i ? 'active' : '') +
            '" style="--tint:' +
            m.tint +
            '"><em>' +
            (i > progress.unlocked ? icon('lock') : String(i + 1).padStart(2, '0')) +
            '</em>' +
            m.name +
            '<small>' +
            m.type +
            '</small><small>' +
            (progress.best[i] != null ? '◆ ' + progress.best[i] : '') +
            '</small></button>',
        )
        .join('') +
      '</div><p>Bir sonraki geçidi açmak için parkuru bitir. Serbest keşifte tüm altın mühürleri bul.</p>',
    true,
  )
}
function party() {
  if (!connection) {
    modal(
      'party',
      'Tek oyunculu',
      '<p>Bağlantı kurulduğunda ana menüden yeniden oyna. Arkadaşlarını dünyana davet etmek için dünya kodunu paylaş.</p>' +
        btn('home', 'Ana menü', 'big'),
    )
    return
  }
  modal(
    'party',
    'Takım · ' + team.length + ' / 5',
    '<small>Dünya kodunu arkadaşına gönder.</small><div class="line"><code>' +
      connection.room +
      '</code>' +
      btn('copy', icon('copy') + 'Kopyala') +
      '</div><p>Ev sahibi bölümleri yönetir. Birlikte oynarken dünya akmaya devam eder.</p>' +
      team
        .map(
          (m) =>
            '<div class="line"><b>' +
            m.name +
            '</b><small>' +
            runners[m.character].name +
            (m.host ? ' · Ev sahibi' : '') +
            '</small></div>',
        )
        .join(''),
  )
}
function pause() {
  if (!playing) return
  if (run.done) return finish()
  modal(
    'pause',
    team.length > 1 ? 'Oyun menüsü' : 'Duraklatıldı',
    '<div class="stack">' +
      btn('close', icon('play') + 'Devam et', 'primary') +
      btn('restart', icon('rotate-ccw') + 'Kontrol noktasına dön') +
      btn('party', icon('users') + 'Dünya kodu ve takım') +
      btn('settings', icon('settings') + 'Ayarlar') +
      btn('home', icon('house') + 'Ana menü') +
      '</div>',
  )
}
function finish() {
  const final = stage === worlds.length - 1
  modal(
    'finish',
    final ? 'Gökyüzü kurtuldu!' : 'Geçit açıldı!',
    '<p>' +
      worlds[stage].name +
      ' · ' +
      run.count +
      ' / ' +
      run.w.items.length +
      ' kristal · ' +
      run.deaths +
      ' yeniden doğuş</p><div class="stack">' +
      (host && !final
        ? btn('next', worlds[stage + 1].name + icon('arrow-right'), 'primary')
        : !host
          ? '<small>Ev sahibinin sonraki bölüme geçmesi bekleniyor.</small>'
          : '') +
      (host ? btn('repeat', 'Yeniden oyna') : '') +
      btn('home', 'Ana menü') +
      '</div>',
  )
}
function trigger(e) {
  if (e !== 'land') sfx(e)
  if (['jump', 'dash', 'gem', 'land', 'key'].includes(e)) view.burst(e === 'gem' ? 10 : 4)
  if (['death', 'zone', 'finish'].includes(e)) {
    const f = $('#flash')
    f.style.background = e === 'death' ? '#ff4566' : '#faffff'
    f.classList.remove('go')
    void f.offsetWidth
    f.classList.add('go')
  }
  if (e === 'key' || e === 'gem') score()
  if (e === 'death') {
    carry = false
    hint('Kontrol noktasına döndün')
  }
  if (e === 'save' && run.time > deadline) hint('Kontrol noktası')
  if (e === 'key' && connection?.ws.readyState === 1) {
    run.w.items
      .filter((m) => m.key)
      .forEach((m, index) => {
        if (m.got && !m.shared) {
          m.shared = true
          connection.ws.send(JSON.stringify({ t: 'seal', stage, index }))
        }
      })
  }
  if (e === 'key')
    hint(
      run.keys === run.w.keys
        ? 'Mühürler tamam! Geçide koş.'
        : 'Altın mühür · ' + run.keys + ' / ' + run.w.keys,
    )
  if (e === 'locked') hint('Önce tüm altın mühürleri bul.')
  if (e === 'zone') zoneHint()
  if (e === 'finish') {
    progress.best[stage] = Math.max(progress.best[stage] || 0, run.count)
    progress.stage = Math.min(worlds.length - 1, stage + 1)
    progress.unlocked = Math.max(progress.unlocked, progress.stage)
    saveProgress()
    syncProgress()
    finish()
  }
}
function score() {
  $('#crystals').textContent = run.count + ' / ' + run.w.items.length
}
function hint(s, d = 1.65) {
  $('#objective').textContent = s
  deadline = run.time + d
}
function zoneHint() {
  const [, mode, skin] = run.zone
  hint(modes[mode] + '  ·  ' + themes[skin][0])
  const touch = controls === 'touch'
  $('#guide').textContent =
    mode === 'rear'
      ? touch
        ? 'İleri gitmek için yukarı sürükle'
        : 'W / ↑  İleri koş   ·   A D  Yön değiştir'
      : mode === 'iso'
        ? touch
          ? 'Çubukla yön ver ve zıpla'
          : 'D / →  İlerle   ·   W S  Derinliği değiştir'
        : touch
          ? 'Sağa koş   ·   Çift zıpla   ·   ⚡ Atıl'
          : 'D / →  Koş    ·    Boşluk  Çift zıpla    ·    Shift  Atıl'
  guideTime = run.time + 5.7
}
function receiveSeal(index, notify = true) {
  const item = run.w.items.filter((i) => i.key)[index]
  if (!item || item.got) return
  item.got = item.shared = true
  run.keys++
  run.count++
  score()
  if (notify) trigger('key')
}
function enter(next, age = 0, pos, seals = []) {
  close()
  stage = next
  clearKeys()
  run = new Run(stage, id, trigger, age)
  for (const seal of seals) receiveSeal(seal, false)
  if (pos && Number.isFinite(pos[0]) && pos[0] >= 0 && pos[0] < run.w.exit.x + 2) {
    run.save = run.w.tiles.filter((t) => t.kind === 'save' && t.x < pos[0]).at(-1) || run.save
    run.reset()
    ;[run.x, run.y, run.z] = pos
    run.ground = null
    run.chaser = run.x - 10
  }
  if (host) {
    progress.stage = stage
    saveProgress()
  }
  view.load(run, id)
  view.roster(team, connection?.id)
  $('#stageName').textContent = run.w.name
  $('#stageno').textContent = String(stage + 1).padStart(2, '0')
  $('#bossWarning').hidden = !run.w.boss
  if (run.w.boss) $('#bossWarning').textContent = run.w.type + '  ·  Kaç!'
  $('#mapView').hidden = !run.w.open
  score()
  zoneHint()
  if (run.w.open) {
    hint('Adaları keşfet · ' + run.w.keys + ' altın mühür bul', 3.5)
    $('#guide').textContent =
      controls === 'touch'
        ? 'Harita simgesiyle adaları yukarıdan gör'
        : 'M  Ada haritası   ·   WASD  Hareket'
  }
  if (run.w.boss) hint('', 0)
  music(!!run.w.boss)
  last = performance.now()
}
function switchStage(n) {
  if (!host) return
  if (connection?.ws.readyState === 1) connection.ws.send(JSON.stringify({ t: 'stage', stage: n }))
  else enter(n)
}
function message(m) {
  if (!playing || !connection) return
  if (m.t === 'team') {
    team = m.players
    host = !!team.find((p) => p.id === connection.id)?.host
    $('#count').textContent = team.length
    view.roster(team, connection.id)
    if (dialog === 'party') party()
    if (dialog === 'finish') finish()
  } else if (m.t === 'p') view.pose(m.id, m.p)
  else if (m.t === 'seal' && m.stage === stage) receiveSeal(m.index)
  else if (m.t === 'stage') enter(m.stage)
}
function lost(ws) {
  if (ws !== connection?.ws) return
  connection = null
  team = []
  host = true
  $('#count').textContent = '1'
  view?.roster([], null)
  if (dialog === 'finish') finish()
  toast('Bağlantı kesildi. Tek başına devam ediyorsun.')
}
async function start(extra = {}) {
  if (starting || playing) return
  starting = true
  const join = extra.code || extra.friend
  close()
  $('#play').disabled = true
  $('#play').innerHTML = 'Yükleniyor…'
  const module = preload()
  try {
    const { View } = await module
    let room
    if (verified && !onNetwork && !join) toast('Çevrimdışı oynuyorsun.')
    else
      try {
        room = await connect({ stage, character: id, ...extra }, message, lost)
      } catch (e) {
        if (join) throw e
        toast('Tek oyunculu · ' + e.message, 4200)
      }
    connection = room || null
    team = []
    host = !join
    playing = true
    game.hidden = false
    launcher.hidden = true
    view = new View($('#scene'), quality === 'high')
    enter(room?.stage ?? stage, (room?.age || 0) / 1000, room?.pos, room?.seals)
    $('#count').textContent = team.length || 1
    raf = requestAnimationFrame(frame)
  } catch (e) {
    console.error(e)
    if (playing) home()
    toast(e.message || 'Oyun yüklenemedi.')
  } finally {
    starting = false
    $('#play').disabled = false
    $('#play').innerHTML = icon('play') + 'OYNA' + icon('chevrons-right')
    refresh()
  }
}
function home() {
  close()
  cancelAnimationFrame(raf)
  playing = false
  const ws = connection?.ws
  connection = null
  ws?.close()
  team = []
  view?.dispose()
  view = null
  run = null
  game.hidden = true
  launcher.hidden = false
  music(false)
  loadProgress()
  updateProfile()
  ping()
}
const keys = new Set()
let stick = [0, 0],
  pointer = null,
  buffer = 0,
  carry = false
function clearKeys() {
  keys.clear()
  stick = [0, 0]
  pointer = null
  carry = false
  $('#pad span').style.transform = ''
}
function frame(now) {
  raf = requestAnimationFrame(frame)
  if ((dialog && team.length < 2) || document.hidden) {
    last = now
    return
  }
  const dt = Math.min(0.1, (now - last) / 1000)
  last = now
  const axis = (a, b) => (keys.has(a) || keys.has(b) ? 1 : 0)
  let x = axis('KeyD', 'ArrowRight') - axis('KeyA', 'ArrowLeft') + stick[0],
    z = axis('KeyS', 'ArrowDown') - axis('KeyW', 'ArrowUp') + stick[1]
  if (x < 0.2 || Math.abs(z) > 0.2) carry = false
  if (run.zone[1] === 'rear' && !view.overhead && !carry) [x, z] = [-z, x]
  buffer += dt
  while (buffer >= 1 / 120) {
    const prev = run.zone
    run.step(1 / 120, x, z)
    if (prev !== run.zone && run.zone[1] === 'rear' && x > 0.6 && Math.abs(z) < 0.2) carry = true
    buffer -= 1 / 120
  }
  if (connection?.ws.readyState === 1 && now - sendTime > (team.length > 1 ? 99 : 800)) {
    const p = [run.x, run.y, run.z, run.dir, Math.hypot(run.vx, run.vz), run.ground ? 0 : 1].map(
      (n) => Math.round(n * 100) / 100,
    )
    connection.ws.send(JSON.stringify({ t: 'p', p }))
    sendTime = now
  }
  if (run.time > deadline) $('#objective').textContent = ''
  if (run.w.boss) $('#bossWarning').hidden = run.time <= deadline
  if (run.time > guideTime) {
    let tip = ''
    if (run.w.open) {
      const target =
        run.w.items
          .filter((i) => i.key && !i.got)
          .sort((a, b) => Math.hypot(a.x - run.x, a.z - run.z) - Math.hypot(b.x - run.x, b.z - run.z))[0] ||
        run.w.exit
      const dx = target.x - run.x,
        dz = target.z - run.z,
        rear = run.zone[1] === 'rear' && !view.overhead
      const a = view.overhead
        ? Math.atan2(dz, dx)
        : Math.atan2(rear ? -dx : dz * 0.8 - dx * 0.6, rear ? dz : dx * 0.8 + dz * 0.6)
      tip =
        (target.key ? 'Mühür ' + run.keys + '/' + run.w.keys : 'Geçit') +
        '   ' +
        ['→', '↘', '↓', '↙', '←', '↖', '↑', '↗'][(Math.round((a * 4) / Math.PI) + 8) % 8] +
        '  ' +
        Math.round(Math.hypot(dx, dz)) +
        ' m'
    }
    $('#guide').textContent = tip
  }
  $('#progress>div').style.width = clamp((run.x / run.w.exit.x) * 100, 0, 100) + '%'
  $('#dash').style.opacity = run.cooldown > 0 ? 0.42 : 1
  view.draw(dt)
}
function toggleFull() {
  if (document.fullscreenElement) return document.exitFullscreen()
  return document.documentElement
    .requestFullscreen?.()
    .catch(() => toast('Tam ekran bu tarayıcıda desteklenmiyor.'))
}
async function handle(action, v) {
  if (starting) return
  switch (action) {
    case 'play':
      return start()
    case 'stage':
      stage = Number(v)
      return start()
    case 'map':
      return map()
    case 'characters':
      return characters()
    case 'select':
      return characters(Number(v))
    case 'choose':
      id = Number(v)
      localStorage.setItem('dbr.character', id)
      updateProfile()
      close()
      toast(runners[id].name + ' seçildi.')
      break
    case 'close':
      if (dialog === 'finish') return home()
      return close()
    case 'account':
    case 'login':
    case 'register':
      return account(action === 'register' ? 'register' : 'login')
    case 'logout':
      await api('logout')
      setAuth({})
      loadProgress()
      updateProfile()
      close()
      break
    case 'friends':
      return friends()
    case 'join':
      return start({ friend: v })
    case 'accept':
    case 'remove':
      await api('friend', { action, name: v })
      return friends()
    case 'overhead':
      if (run?.w.open) {
        clearKeys()
        view.overhead = !view.overhead
        hint(view.overhead ? 'Ada haritası · Yön tuşlarıyla gez' : 'Koşucu kamerası')
        if (controls === 'touch' && view.overhead) hint('Ada haritası · Çubukla gez')
      }
      break
    case 'party':
      return party()
    case 'copy':
      try {
        await navigator.clipboard.writeText(connection.room)
        toast('Dünya kodu kopyalandı.')
      } catch {
        toast('Kodunu seçerek kopyalayabilirsin.')
      }
      break
    case 'home':
      return home()
    case 'pause':
      return pause()
    case 'restart':
      run.reset()
      close()
      zoneHint()
      break
    case 'repeat':
      return switchStage(stage)
    case 'next':
      return switchStage(stage + 1)
    case 'settings':
      return settings()
    case 'controls':
      controls = controls === 'touch' ? 'keys' : 'touch'
      localStorage.setItem('dbr.controls', controls)
      updateProfile()
      return settings()
    case 'quality':
      quality = quality === 'high' ? 'balanced' : 'high'
      localStorage.setItem('dbr.quality', quality)
      if (playing) toast('Bir sonraki oyunda uygulanacak.')
      return settings()
    case 'sound':
      mute()
      updateProfile()
      if (dialog === 'settings') settings()
      break
    case 'android':
      return download()
    case 'repo':
      window.open(repo, '_blank', 'noopener')
      break
    case 'update':
      return updater(toast, true)
    case 'full':
      return toggleFull()
  }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-action]')
  if (!b) return
  if (b.dataset.action !== 'sound') {
    begin()
    sfx('tap')
  }
  handle(b.dataset.action, b.dataset.value).catch((err) => toast(err.message))
})
document.addEventListener('submit', async (e) => {
  e.preventDefault()
  const form = e.target,
    data = new FormData(form),
    a = form.dataset.form,
    submit = form.querySelector('button')
  if (submit.disabled) return
  submit.disabled = true
  try {
    if (a === 'join') await start({ code: data.get('code').trim().toUpperCase() })
    else if (a === 'add') {
      await api('friend', { name: data.get('player').trim(), action: 'add' })
      await friends()
    } else {
      await sign(a, data.get('player').trim(), data.get('password'))
      close()
      loadProgress()
      updateProfile()
      syncProgress()
      toast('Hoş geldin, ' + auth.name + '!')
    }
  } catch (err) {
    if (form.querySelector('.hint')) form.querySelector('.hint').textContent = err.message
    else toast(err.message)
  } finally {
    submit.disabled = false
  }
})
veil.addEventListener('click', (e) => {
  if (e.target === veil && dialog !== 'finish') close()
})
document.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') {
    if (dialog && dialog !== 'finish') close()
    else if (playing) pause()
    return
  }
  if (!playing || dialog || e.altKey || e.ctrlKey || e.metaKey) return
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault()
  keys.add(e.code)
  if (!e.repeat) {
    if (e.code === 'KeyM') handle('overhead')
    if (e.code === 'Space' || e.code === 'KeyK') run.jump()
    if (['ShiftLeft', 'ShiftRight', 'KeyJ'].includes(e.code)) run.burst()
  }
})
document.addEventListener('keyup', (e) => keys.delete(e.code))
window.addEventListener('blur', () => {
  clearKeys()
  if (playing && !dialog && team.length < 2) pause()
})
const pad = $('#pad')
function drag(e) {
  if (pointer !== e.pointerId) return
  const r = pad.getBoundingClientRect(),
    x = e.clientX - r.x - r.width / 2,
    y = e.clientY - r.y - r.height / 2
  const length = Math.hypot(x, y),
    max = r.width * 0.31,
    f = length > max ? max / length : 1
  $('#pad span').style.transform = 'translate(' + x * f + 'px,' + y * f + 'px)'
  const a = (x * f) / max,
    b = (y * f) / max
  stick = [Math.abs(a) > 0.21 ? a : 0, Math.abs(b) > 0.21 ? b : 0]
}
pad.onpointerdown = (e) => {
  pointer = e.pointerId
  pad.setPointerCapture(pointer)
  drag(e)
}
pad.onpointermove = drag
pad.onpointerup = pad.onpointercancel = (e) => {
  if (pointer === e.pointerId) clearKeys()
}
$('#jump').onpointerdown = () => run?.jump()
$('#dash').onpointerdown = () => run?.burst()
game.oncontextmenu = (e) => e.preventDefault()
window.backToRunner = () => {
  if (dialog && dialog !== 'finish') close()
  else if (playing) pause()
  else settings()
}
for (let j = 0; j < 44; j++) {
  const b = document.createElement('b')
  b.style.cssText =
    'left:' +
    Math.random() * 96 +
    '%;top:' +
    Math.random() * 118 +
    '%;--size:' +
    (1 + Math.random() * 3.5) +
    'px;--duration:' +
    (5 + Math.random() * 8) +
    's;--delay:-' +
    Math.random() * 14 +
    's'
  $('#embers').append(b)
}
async function ping() {
  onNetwork = await health()
  verified = true
  $('#status').classList.toggle('off', !onNetwork)
  $('#online').textContent = onNetwork ? 'Sunucu çevrimiçi' : 'Çevrimdışı'
}
window.addEventListener('online', () => {
  ping()
  syncProgress()
})
window.addEventListener('offline', ping)
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !playing) ping()
})
if (location.hostname === 'appassets.androidplatform.net') {
  $('#android').hidden = true
  $('.party').style.display = 'flex'
}
updateProfile()
ping()
syncProgress()
updater(toast)
