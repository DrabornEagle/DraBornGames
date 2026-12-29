import './style.css'
import {
  createIcons,
  ChevronRight,
  Volume2,
  VolumeX,
  Settings,
  Plus,
  Pause,
  Timer,
  ArrowBigUp,
  X,
  Users,
  ChevronLeft,
  Check,
  Lock,
  RefreshCw,
  Copy,
  ArrowRight,
  Star,
  Home,
  RotateCcw,
  Download,
  LogOut,
  UserRound,
  Gamepad2,
  Shield,
  Maximize,
  Trash2
} from 'lucide'
import { heroes, levels, fmt } from './levels'
import { sound, play, quiet, adjust, gain, effect } from './audio'
import { api, auth, session, setSession, connect, health } from './net'
const icons = {
  ChevronRight,
  Volume2,
  VolumeX,
  Settings,
  Plus,
  Pause,
  Timer,
  ArrowBigUp,
  X,
  Users,
  ChevronLeft,
  Check,
  Lock,
  RefreshCw,
  Copy,
  ArrowRight,
  Star,
  Home,
  RotateCcw,
  Download,
  LogOut,
  UserRound,
  Gamepad2,
  Shield,
  Maximize,
  Trash2
}
const $ = (s) => document.querySelector(s),
  icon = (s) => '<i data-lucide="' + s + '"></i>',
  art = (i) => '<i class="art a' + i + '"></i>'
const paint = () => createIcons({ icons })
const modal = $('#modal'),
  overlay = $('#overlay')
let step = '',
  toastTimer,
  game,
  selection = 0,
  previewCleanup,
  refresh,
  launching = false
const defaults = () => ({
  level: 0,
  expedition: 6,
  chapter: 0,
  skin: 0,
  total: 0,
  best: {},
  earned: [],
  daily: '',
  trails: [0],
  trail: 0,
  clears: 0,
  gems: 0
})
const key = () => 'dbp.v1.' + (session()?.name || '!guest')
const read = () => ({ ...defaults(), ...JSON.parse(localStorage.getItem(key()) || '{}') })
let save = read()
// The first six levels retain the v0.1 progress slot, even on older clients.
const chapterSize = 6
const progress = (chapter) => (chapter === 1 ? save.expedition : save.level)
const resume = () => progress(save.chapter)
let saving = Promise.resolve()
function persist() {
  localStorage.setItem(key(), JSON.stringify(save))
  if (session()) {
    const name = session().name,
      data = JSON.parse(JSON.stringify(save))
    saving = saving
      .then(() => session()?.name === name && api('save', { save: data }))
      .catch(() => toast('İlerleme cihazda saklandı.'))
  }
  render()
}
const day = () => new Date().toISOString().slice(0, 10)
const missions = () => [
  ['Işık avcısı', '5 kristal topla', save.gems, 5, 15],
  ['İlk zafer', 'Bir parkur bitir', save.clears, 1, 25],
  ['Gece yolcusu', 'Kızıl Tutulma’yı tamamla', +!!save.best[2], 1, 40],
  ['Zirve', 'Altı farklı parkuru tamamla', Object.keys(save.best).length, 6, 80],
  ['Kovan fatihi', 'Zırhlı Kraliçe’den kaç', +!!save.best[11], 1, 100]
]
function render() {
  $('#user').textContent = session()?.name || 'Misafir'
  $('#login').textContent = session() ? 'Profilim' : 'Giriş yap'
  $('#balance').textContent = save.total
  $('#level-label').textContent = 'Bölüm ' + (selection + 1) + '  •  ' + levels[selection].name
  $('nav [data-act=treasure]').classList.toggle('notify', save.daily !== day())
  $('nav [data-act=quests]').classList.toggle(
    'notify',
    missions().some((m, i) => m[2] >= m[3] && !save.earned.includes(i))
  )
  $('[data-act=sound]').innerHTML = icon(quiet() ? 'volume-x' : 'volume-2')
  paint()
}
function toast(s) {
  clearTimeout(toastTimer)
  $('#toast').hidden = false
  $('#toast').textContent = s
  toastTimer = setTimeout(() => ($('#toast').hidden = true), 3000)
}
function status(online) {
  $('#online').classList.toggle('connected', online)
  $('#online span').textContent = online ? 'Çevrimiçi' : 'Çevrimdışı'
}
function check() {
  health()
    .then(() => status(true))
    .catch(() => status(false))
}
check()
window.addEventListener('online', check)
window.addEventListener('offline', () => status(false))
for (let i = 0; i < 25; i++) {
  const el = document.createElement('i')
  el.style.cssText =
    'top:' +
    Math.random() * 100 +
    '%;left:' +
    Math.random() * 100 +
    '%;--size:' +
    (5 + Math.random() * 16) +
    'px;--delay:-' +
    Math.random() * 9 +
    's'
  $('#glints').append(el)
}
selection = resume()
render()
const btn = (id, label, cls = '') =>
  '<button class="btn ' + cls + '" data-act="' + id + '">' + label + '</button>'
const link = (href, label) =>
  '<a class="btn" href="' + href + '" target="_blank" rel="noopener">' + label + '</a>'
const github = 'https://github.com/DrabornEagle/DraBornPlatform'
const apk = github + '/releases/latest/download/DraBornPlatform.apk'
const stack = (body) => '<div class="stack">' + body + '</div>'
const row = (l, r) => '<div class="row card"><div>' + l + '</div>' + r + '</div>'
const form = (id, body) => '<form class="form" id="' + id + '">' + body + '</form>'
function showError(e) {
  if (e.status === 401 && session() && e.message.includes('Oturum')) {
    setSession(null)
    save = read()
    selection = resume()
    render()
    if (!game) login()
  }
  toast(e.message)
}
function clearModal() {
  previewCleanup?.()
  previewCleanup = null
  clearInterval(refresh)
  overlay.hidden = true
  modal.replaceChildren()
  step = ''
}
function dialog(id, title, body, wide = false, locked = false) {
  clearModal()
  step = id
  modal.className = wide ? 'wide' : ''
  modal.innerHTML =
    '<h2 id="heading">' +
    title +
    '</h2>' +
    (locked ? '' : '<button class="close" aria-label="Kapat" data-act="close">' + icon('x') + '</button>') +
    stack(body)
  overlay.hidden = false
  modal.scrollTop = 0
  paint()
}
function close() {
  if (step === 'win' || step === 'loading') return
  clearModal()
  game?.pause(false)
}
function login(register = false) {
  const title = register ? 'Kayıt ol' : 'Giriş yap'
  dialog(
    register ? 'register' : 'login',
    title,
    '<i class="art a1 sigil"></i>' +
      form(
        'credentials',
        '<label>Oyuncu adı<input name="name" class="field" placeholder="Gökyüzündeki adın" minlength="3" maxlength="16" autocomplete="username" autocapitalize="off" required></label>' +
          '<label>Parola<input type="password" name="password" class="field" placeholder="En az 8 karakter" minlength="8" maxlength="128" autocomplete="' +
          (register ? 'new' : 'current') +
          '-password" required></label>' +
          (register
            ? '<p>E-posta istemiyoruz. Parolanı sakla, Şu an parola sıfırlama yok. ' +
              (save.level || save.clears ? 'Misafir ilerlemen yeni hesabına taşınır.' : '') +
              '</p>'
            : '') +
          '<button class="btn green">' +
          title +
          icon('arrow-right') +
          '</button>'
      ) +
      '<button class="soft" data-act="' +
      (register ? 'login' : 'register') +
      '">' +
      (register ? 'Hesabın var mı? Giriş yap' : 'Hesap oluştur') +
      '</button>'
  )
}
function profile() {
  if (!session()) return login()
  dialog(
    'profile',
    'Profilim',
    '<i class="art a1 sigil"></i>' +
      row(session().name, 'Bölüm ' + (selection + 1)) +
      row('Bitirilen parkur', String(save.clears)) +
      btn('friends', 'Arkadaşlar') +
      btn('logout', icon('log-out') + ' Çıkış yap') +
      '<button class="soft" data-act="delete">Hesabımı sil</button>'
  )
}
function levelMenu(chapter = Math.floor(selection / chapterSize)) {
  const start = chapter * chapterSize
  const unlocked = progress(chapter)
  const current = selection >= start && selection <= unlocked ? selection : unlocked
  const tabs = ['Gökyüzü', 'Yeni Dünyalar']
    .map(
      (name, i) =>
        '<button aria-pressed="' + (i === chapter) + '" data-act="chapter:' + i + '">' + name + '</button>'
    )
    .join('')
  const cards = levels
    .slice(start, start + chapterSize)
    .map((l, idx) => {
      const i = start + idx
      const open = i <= unlocked
      return (
        '<button class="level ' +
        (current === i ? 'chosen' : '') +
        '" style="--scene:url(' +
        new URL('./worlds/' + i + '.webp', document.baseURI).href +
        ')" data-act="level:' +
        i +
        '" ' +
        (open ? '' : 'disabled') +
        '>' +
        '<small>BÖLÜM ' +
        String(i + 1).padStart(2, '0') +
        '</small><b>' +
        l.name +
        '</b><span class="muted">' +
        (save.best[i] ? 'Rekor ' + fmt(save.best[i]) : l.boss || l.theme) +
        '</span>' +
        (!open ? icon('lock') : current === i ? icon('check') : '') +
        '</button>'
      )
    })
    .join('')
  dialog(
    'levels',
    'Bölümler',
    '<div class="chapters">' +
      tabs +
      '</div><div class="levels">' +
      cards +
      '</div><p class="selected-hint">' +
      levels[current].hint +
      '</p>' +
      btn('next:' + current, levels[current].name + ' • Oyna', 'green'),
    true
  )
}
async function heroesMenu(i = save.skin) {
  const hero = heroes[i]
  const choices = heroes
    .map(
      (h, j) =>
        '<button class="' +
        (j === i ? 'active' : '') +
        '" style="--c:' +
        h.color +
        '" data-act="hero:' +
        j +
        '">' +
        h.name +
        '</button>'
    )
    .join('')
  dialog(
    'heroes',
    'Karakterler',
    '<div class="preview"></div><div class="herobar">' +
      choices +
      '</div><div class="flex">' +
      hero.name +
      ' • ' +
      hero.role +
      '</div>' +
      btn('choose:' + i, save.skin === i ? icon('check') + ' Seçili' : 'Karakteri seç', 'green')
  )
  const el = $('.preview')
  const { preview } = await import('./models.js')
  if (el.isConnected) previewCleanup = preview(el, i)
}
function quests() {
  dialog(
    'quests',
    'Görevler',
    missions()
      .map(([name, goal, value, limit, reward], i) => {
        const claimed = save.earned.includes(i),
          done = value >= limit
        return row(
          '<b>' + name + '</b><p>' + goal + ' • ' + Math.min(value, limit) + '/' + limit + '</p>',
          claimed
            ? icon('check')
            : done
              ? btn('claim:' + i, '+' + reward + art(5), 'green')
              : '<div class="flex">' + reward + art(5) + '</div>'
        )
      })
      .join('')
  )
}
function treasure() {
  const ready = save.daily !== day()
  const trails = ['Beyaz', 'Gökkuşağı', 'Altın', 'Kutup ışığı']
  dialog(
    'treasure',
    'Hazine sandığı',
    '<i class="art a4 sigil"></i><div class="flex">' +
      save.total +
      art(5) +
      ' kristal</div>' +
      (ready
        ? btn('daily', 'Günlük sandığı aç • +20 ' + art(5), 'gold')
        : '<p>Bugünkü sandık açıldı. Yarın yeniden uğra!</p>') +
      '<h3>Koşu izleri</h3>' +
      trails
        .map((name, i) =>
          row(
            name,
            save.trail === i
              ? icon('check')
              : btn('trail:' + i, save.trails.includes(i) ? 'Seç' : i * 20 + ' ' + art(5))
          )
        )
        .join('')
  )
}
async function friends() {
  const join = form(
    'code',
    '<div class="row"><input class="field" name="code" placeholder="6 haneli oda kodu" maxlength="6" minlength="6" required><button class="btn green">Katıl</button></div>'
  )
  dialog(
    'friends',
    'Arkadaşlar',
    join +
      (session()
        ? form(
            'invite',
            '<div class="row"><input class="field" name="name" placeholder="Oyuncu adı" maxlength="16" required><button class="btn">Ekle</button></div>'
          ) + '<div id="list" class="stack">Yükleniyor…</div>'
        : '<p>Oda koduyla misafir olarak katılabilirsin. Arkadaş eklemek, istek almak ve ilerlemeni taşımak için giriş yap.</p>' +
          btn('login', 'Giriş yap') +
          btn('register', 'Kayıt ol', 'green'))
  )
  if (session()) {
    const reload = async () => {
      const el = $('#list')
      try {
        const { friends } = await api('list')
        if (!el?.isConnected) return
        el.innerHTML =
          friends
            .map((f) => {
              const req = f.status === 'request',
                mate = f.status === 'friend'
              return row(
                f.name +
                  '<p>' +
                  (mate
                    ? f.room
                      ? levels[f.level].name
                      : 'Oyunda değil'
                    : req
                      ? 'Arkadaşlık isteği'
                      : 'İstek gönderildi') +
                  '</p>',
                '<div class="flex">' +
                  (req
                    ? btn('accept:' + f.name, 'Kabul', 'green')
                    : f.room
                      ? btn('join:' + f.room, 'Katıl', 'green')
                      : '') +
                  '<button class="soft" data-act="remove:' +
                  f.name +
                  '" aria-label="Kaldır">' +
                  icon('x') +
                  '</button></div>'
              )
            })
            .join('') || '<p>Listende kimse yok. Arkadaşının tam oyuncu adını yazarak istek gönder.</p>'
        paint()
      } catch (e) {
        if (el) el.textContent = e.message
        showError(e)
      }
    }
    refresh = setInterval(reload, 7000)
    await reload()
  }
}
function settings() {
  const quality = localStorage.dbpQuality || 'auto'
  dialog(
    'settings',
    'Ayarlar',
    row(
      'Ses düzeyi',
      '<input type="range" aria-label="Ses düzeyi" min="0" max="1" step=".05" value="' +
        gain() +
        '" id="volume">'
    ) +
      row(
        'Grafik kalitesi',
        '<select class="field" style="width:auto" id="quality">' +
          [
            ['auto', 'Otomatik'],
            ['high', 'Yüksek'],
            ['eco', 'Tasarruf']
          ]
            .map(
              ([v, l]) =>
                '<option value="' + v + '" ' + (v === quality ? 'selected' : '') + '>' + l + '</option>'
            )
            .join('') +
          '</select>'
      ) +
      row(
        'Dokunmatik tuşlar',
        '<input type="checkbox" aria-label="Dokunmatik tuşlar" ' + (touch() ? 'checked' : '') + ' id="touch">'
      ) +
      '<p>Ekranın sol yarısında sürükleyerek koş. Sağ yarıda herhangi bir yere dokunarak zıpla. İleri koşarken sağa basılı tutarsan art arda zıplarsın. Bilgisayarda WASD veya yön tuşlarıyla ilerle, boşlukla zıpla. R ile son bayrağa dön.</p>' +
      (document.fullscreenEnabled ? btn('fullscreen', icon('maximize') + ' Tam ekran') : '') +
      btn('version', icon('download') + ' Sürüm ve indirme') +
      btn('privacy', icon('shield') + ' Gizlilik')
  )
  $('#volume').oninput = (e) => {
    adjust(+e.target.value)
    if (quiet()) sound(true)
    render()
  }
  $('#quality').onchange = (e) => (localStorage.dbpQuality = e.target.value)
  $('#touch').onchange = (e) => (localStorage.dbpTouch = e.target.checked ? '1' : '0')
}
function touch() {
  return localStorage.dbpTouch
    ? localStorage.dbpTouch === '1'
    : matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0
}
function version() {
  dialog(
    'version',
    'DraBorn Platform',
    '<div class="flex">v0.2 • Android 2</div><p>12 parkur, 8 farklı boss ve 5 kişilik dünyalar. Bölümlerden Yeni Dünyalar’ı seçerek Fener Limanı’na geçebilirsin. Oyun dosyaları açılışta güncellenir. Android uygulama sürümü için GitHub paketini kullan.</p>' +
      link(apk, icon('download') + ' Android APK') +
      link(github, 'GitHub') +
      btn('update', icon('refresh-cw') + ' Güncellemeleri denetle', 'green')
  )
}
function pause() {
  if (!game || step) return
  game.pause(true)
  dialog(
    'pause',
    'Mola',
    btn('close', 'Devam et', 'green') +
      btn('respawn', icon('rotate-ccw') + ' Son bayrak') +
      btn('sound', icon(quiet() ? 'volume-x' : 'volume-2') + ' Sesi değiştir') +
      btn('home', icon('home') + ' Ana menü') +
      '<p>Molada kişisel süre ve kovalamaca durur. Çevrimiçi dünyanın hareketi sürer.</p>'
  )
}
function home() {
  game?.dispose()
  game = null
  clearModal()
  $('#world').hidden = true
  $('#launcher').hidden = false
  play()
  render()
  check()
}
function finish({ level, time, gems, deaths }) {
  const record = !save.best[level] || time < save.best[level]
  if (record) save.best[level] = time
  save.clears++
  save.total += gems + 5
  save.gems += gems
  if (level === save.level) save.level = Math.min(level + 1, chapterSize - 1)
  if (level === save.expedition) save.expedition = Math.min(level + 1, levels.length - 1)
  save.chapter = level + 1 >= chapterSize ? 1 : 0
  selection = resume()
  persist()
  play()
  effect('win')
  const next = level + 1
  dialog(
    'win',
    next < levels.length ? 'Parkur tamam!' : 'Gökyüzü senin!',
    '<i class="art a8 sigil"></i>' +
      row(levels[level].name, fmt(time) + (record ? ' ★' : '')) +
      row('Kristaller + bitiş ödülü', '+' + (gems + 5) + art(5)) +
      row('Düşüş / yakalanma', String(deaths)) +
      (next < levels.length && next <= progress(Math.floor(next / chapterSize))
        ? btn('next:' + next, 'Sıradaki • ' + levels[next].name, 'green')
        : '') +
      btn('next:' + level, 'Tekrar oyna') +
      btn('home', 'Ana menü'),
    false,
    true
  )
}
async function launch(room = '') {
  if (launching) return
  launching = true
  game?.dispose()
  game = null
  dialog(
    'loading',
    'Dünya açılıyor',
    '<i class="art a6 sigil"></i><p style="text-align:center">Adalar hazırlanıyor…</p>',
    false,
    true
  )
  let net
  try {
    const start = import('./game.js')
    try {
      net = await connect(selection, save.skin, room)
    } catch (e) {
      if (room) throw e
      status(false)
      toast('Çevrimdışı oyun • ' + e.message)
    }
    const { createGame } = await start
    clearModal()
    $('#world').hidden = false
    $('#world').classList.toggle('touch', touch())
    $('#launcher').hidden = true
    game = createGame({
      level: net?.level ?? selection,
      skin: save.skin,
      trail: save.trail,
      net,
      finish,
      pause,
      toast
    })
    paint()
    play()
  } catch (e) {
    console.error(e)
    net?.close()
    home()
    toast(room ? e.message : 'Oyun açılamadı. WebGL 2 destekli güncel tarayıcı kullan.')
  } finally {
    launching = false
  }
}
async function action(id) {
  const [cmd, n] = id.split(':'),
    i = Number(n)
  switch (cmd) {
    case 'play':
      return launch()
    case 'next':
      selection = i
      return launch()
    case 'join':
      return launch(n)
    case 'close':
      return close()
    case 'home':
      return home()
    case 'settings':
      return settings()
    case 'fullscreen':
      return document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
    case 'pause':
      return pause()
    case 'respawn':
      game.respawn()
      return close()
    case 'room': {
      const net = game.net
      game.pause(true)
      dialog(
        'room',
        'Dünya',
        net?.online
          ? row('Oda kodu', btn('copy', net.room + icon('copy'))) +
              '<p>Arkadaşlarına bu kodu ver. Ana menüde Arkadaşlar bölümünden katılabilirler.</p>' +
              row(net.name, 'Sen') +
              [...net.peers.values()]
                .map((p) =>
                  row(
                    p.name,
                    session() && !p.name.startsWith('Gezgin') ? btn('add:' + p.name, 'Ekle') : icon('users')
                  )
                )
                .join('')
          : '<p>Bu oturum çevrimdışı. Yeniden bağlanmak için ana menüye dön.</p>'
      )
      return
    }
    case 'copy':
      await navigator.clipboard.writeText(game.net.room)
      return toast('Oda kodu kopyalandı.')
    case 'profile':
      return profile()
    case 'login':
      return login()
    case 'register':
      return login(true)
    case 'logout':
      await api('logout').catch(() => {})
      setSession(null)
      save = read()
      selection = resume()
      close()
      return render()
    case 'delete':
      return dialog(
        'delete',
        'Hesabı sil',
        form(
          'erase',
          '<p>İlerlemen ve arkadaşlıkların kalıcı olarak silinir. Onaylamak için parolanı gir.</p><input class="field" type="password" name="password" required autocomplete="current-password" placeholder="Parola"><button class="btn red">Kalıcı olarak sil</button>'
        )
      )
    case 'friends':
      return friends()
    case 'add':
      await api('add', { name: n })
      return toast('İstek gönderildi.')
    case 'accept':
    case 'remove':
      await api(cmd, { name: n })
      return friends()
    case 'levels':
      return levelMenu()
    case 'chapter':
      return levelMenu(i)
    case 'level':
      selection = i
      render()
      return close()
    case 'heroes':
      return heroesMenu()
    case 'hero':
      return heroesMenu(i)
    case 'choose':
      save.skin = i
      persist()
      return close()
    case 'treasure':
      return treasure()
    case 'quests':
      return quests()
    case 'claim': {
      const m = missions()[i]
      if (!save.earned.includes(i) && m[2] >= m[3]) {
        save.earned.push(i)
        save.total += m[4]
        persist()
        effect('gem')
      }
      return quests()
    }
    case 'daily':
      if (save.daily !== day()) {
        save.daily = day()
        save.total += 20
        persist()
        effect('gem')
        toast('Sandıktan 20 kristal çıktı!')
      }
      return treasure()
    case 'trail':
      if (!save.trails.includes(i)) {
        if (save.total < 20 * i) return toast('Biraz daha kristal topla.')
        save.total -= 20 * i
        save.trails.push(i)
      }
      save.trail = i
      persist()
      return treasure()
    case 'sound':
      sound(quiet())
      render()
      if (step === 'pause') {
        clearModal()
        pause()
      }
      return
    case 'version':
      return version()
    case 'privacy':
      return dialog(
        'privacy',
        'Gizlilik',
        '<p>Misafir ilerlemesi cihazda saklanır. Kayıt açarsan kullanıcı adın, parolanın tuzlu özeti, oturumun, oyun ilerlemen ve arkadaşlıkların bu oyuna özel Cloudflare veri alanında tutulur.</p><p>Dünyadaki oyuncular adını, karakterini ve konumunu görür. Oda kodunu arkadaşların görebilir. İstek sınırları için IP adresinin özeti kısa süreli işlenir. Güncellemeler GitHub üzerinden alınır.</p><p>Hesabını Profilim bölümünden silebilirsin. İletişim için GitHub’da kişisel bilgi paylaşmadan sorun bildir.</p>' +
          link(github + '/issues', 'Destek')
      )
    case 'update':
      if (isAndroid()) return location.replace('./loader.html')
      return checkUpdate(true)
  }
}
document.addEventListener('click', async (e) => {
  const target = e.target.closest('[data-act]')
  if (!target || target.disabled) return
  effect('click')
  try {
    await action(target.dataset.act)
  } catch (e) {
    showError(e)
  }
})
document.addEventListener('submit', async (e) => {
  e.preventDefault()
  const f = e.target,
    values = Object.fromEntries(new FormData(f)),
    submit = f.querySelector('button')
  if (submit.disabled) return
  submit.disabled = true
  try {
    if (f.id === 'credentials') {
      const register = step === 'register'
      const result = await auth(step, values.name.trim(), values.password)
      setSession(result)
      save = register ? save : { ...defaults(), ...result.save }
      selection = resume()
      persist()
      close()
      toast('Hoş geldin, ' + result.name + '!')
    } else if (f.id === 'invite') {
      await api('add', { name: values.name.trim() })
      friends()
    } else if (f.id === 'code') await launch(values.code.trim().toUpperCase())
    else if (f.id === 'erase') {
      await auth('delete', session().name, values.password)
      localStorage.removeItem(key())
      setSession(null)
      save = read()
      selection = resume()
      close()
      render()
      toast('Hesap silindi.')
    }
  } catch (e) {
    showError(e)
  } finally {
    submit.disabled = false
  }
})
function back() {
  if (step) close()
  else if (game) pause()
  else return false
  return true
}
window.dbpBack = back
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') back()
  if (e.key === 'Enter' && !game && !step && document.activeElement === document.body) launch()
})
overlay.onclick = (e) => {
  if (e.target === overlay) close()
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game) pause()
})
const isAndroid = () => location.hostname === 'appassets.androidplatform.net'
async function checkUpdate(manual = false) {
  if (!import.meta.env.PROD || isAndroid() || !('serviceWorker' in navigator)) {
    if (manual) toast('Bu ortamda otomatik güncelleme kapalı.')
    return
  }
  try {
    await navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
    const reg = await navigator.serviceWorker.ready
    reg.active.postMessage({ check: true, manual })
  } catch {
    if (manual) toast('Güncelleme denetlenemedi.')
  }
}
navigator.serviceWorker?.addEventListener('message', ({ data }) => {
  if (data.updated) {
    if (game || (step && step !== 'version')) return toast('Güncelleme hazır. Sonraki açılışta etkinleşir.')
    toast('Yeni sürüm hazır. Başlatılıyor…')
    setTimeout(() => {
      if (!game) location.reload()
    }, 1200)
  } else if (data.manual) toast(data.error ? 'GitHub’a ulaşılamadı.' : 'Güncelsin!')
})
checkUpdate()
