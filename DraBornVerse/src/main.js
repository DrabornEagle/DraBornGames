import { checkUpdates } from './updates.js'
import './style.css'
import {
  $,
  settings,
  remember,
  load,
  save,
  toast,
  modal,
  close,
  choice,
  btn,
  icon,
  face,
  drawIcons,
  pane,
  cleanup,
  mobile,
} from './ui.js'
import { classes } from './content.js'
import { auth, account, api, join, healthy } from './net.js'
import { music, unlock, effect } from './audio.js'
let game,
  busy = false,
  mode = 'wild'
const server = $('#server')
function profile() {
  const c = classes[settings.type]
  $('#portrait').innerHTML = face(settings.type)
  $('#who').innerHTML =
    (auth?.name || 'Gezgin') +
    '<small>Sv. ' +
    load('lv:' + (auth?.name || '-'), 1) +
    ' · ' +
    c.name +
    '</small>'
  $('#login').innerHTML = icon(auth ? 'user-round' : 'log-in') + (auth ? 'Hesabım' : 'Giriş Yap')
  $('[data-act=sound]').innerHTML = icon(settings.sound ? 'volume-2' : 'volume-x')
  drawIcons($('#home'))
}
async function status() {
  const ok = await healthy()
  server.innerHTML = '<em></em>' + (ok ? 'Sunucu çevrim içi' : 'Çevrim dışı')
  server.classList.toggle('online', ok)
}
profile()
status()
setInterval(() => {
  if (!game) status()
}, 60000)
for (let i = 0; i < 50; i++) {
  const el = document.createElement('i'),
    s = 1 + Math.random() * 3
  el.style.cssText =
    'width:' +
    s +
    'px;height:' +
    s +
    'px;left:' +
    Math.random() * 96 +
    '%;top:' +
    (48 + Math.random() * 73) +
    '%;animation-duration:' +
    (6 + Math.random() * 10) +
    's;animation-delay:-' +
    Math.random() * 14 +
    's'
  $('#embers').append(el)
}
function gate() {
  modal(
    'Dünya seç',
    '<p>Auralis’te hangi maceraya çıkacaksın?</p><div class="stack">' +
      choice('wild', 'leaf', 'Hayatta kalma', 'Kaynak topla, görev al ve geceye hazırlan.', mode === 'wild') +
      choice('fun', 'sparkles', 'Eğlence', 'Uçuş, sınırsız eşya ve pasif düşmanlar.', mode === 'fun') +
      (auth
        ? btn('online', 'Çevrim içi oyna', 'globe', 'gilded')
        : btn('account', 'Çevrim içi için giriş yap', 'log-in')) +
      btn('solo', 'Tek başına oyna', 'play', auth ? 'ghost' : 'gilded') +
      '</div><small style="margin-top:16px">' +
      (auth
        ? 'Arkadaşların dünyana katılabilir. En fazla 5 kişi.'
        : 'Misafir ilerlemesi bu cihazda saklanır.') +
      '</small>',
  )
}
function login(reg = false) {
  if (auth) {
    return modal(
      auth.name,
      '<p>Başka bir cihazda giriş yapmak için adını ve özel giriş anahtarını sakla. Anahtarını kimseyle paylaşma.</p><div class="stack">' +
        btn('reveal', 'Anahtarı göster', 'shield') +
        '<div id="secret" class="notice" hidden></div>' +
        btn('friends', 'Arkadaşlar', 'users-round') +
        btn('logout', 'Çıkış yap', 'log-out') +
        '</div>',
      { tag: 'Hesabım' },
    )
  }
  modal(
    reg ? 'Hesap oluştur' : 'Tekrar hoş geldin',
    '<p>' +
      (reg
        ? 'Oyuncu adına özel bir giriş anahtarı üreteceğiz.'
        : 'Oyuncu adın ve giriş anahtarınla bağlan.') +
      '</p><div class="tabs">' +
      btn('account', 'Giriş yap', '', reg ? '' : 'sel') +
      btn('register', 'Kayıt ol', '', reg ? 'sel' : '') +
      '</div><form id="auth"><label for="name">Oyuncu adı</label><input id="name" name="name" autocomplete="username" required maxlength="20" minlength="3" placeholder="Örn. kartal_01" autocapitalize="none">' +
      (reg
        ? ''
        : '<label for="key">Giriş anahtarı</label><input id="key" type="password" required autocomplete="current-password" placeholder="32 haneli giriş anahtarı">') +
      '<button class="gilded">' +
      (reg ? 'Hesap oluştur' : 'Giriş yap') +
      '</button></form>',
  )
  $('#auth').onsubmit = async (e) => {
    e.preventDefault()
    let name = $('#name').value.trim().toLowerCase(),
      key = $('#key')?.value.trim()
    let submit = e.target.querySelector('button')
    submit.disabled = true
    try {
      const data = await api(reg ? 'register' : 'login', { name, key })
      account({ name, key: reg ? data.key : key })
      profile()
      if (reg)
        modal(
          'Anahtarını kaydet',
          '<p>Bu anahtar hesabına erişmenin tek yoludur. Adınla birlikte güvenli bir yerde sakla.</p><div class="stack"><div class="notice">' +
            name +
            '<br>' +
            data.key +
            '</div>' +
            btn('copy', 'Anahtarı kopyala', 'copy') +
            btn('start', 'Kaydettim, devam et', 'check', 'gilded') +
            '</div>',
          { lock: true },
        )
      else {
        gate()
        toast('Hoş geldin, ' + name)
      }
    } catch (e) {
      toast(e.message)
      submit.disabled = false
    }
  }
}
async function friends() {
  if (!auth) return login()
  modal(
    'Arkadaşlar',
    '<form id="add" class="row"><input style="flex:1" placeholder="Oyuncu adı" required maxlength="20" id="target"><button class="gilded">' +
      icon('user-plus') +
      ' Ekle</button></form><div id="people" class="stack"><small>Yükleniyor…</small></div><div class="stack">' +
      btn('friends', 'Yenile', 'refresh-cw') +
      '</div>',
    { tag: auth.name + ' • 5 kişilik dünyalar' },
  )
  $('#add').onsubmit = (e) => {
    e.preventDefault()
    add($('#target').value.trim().toLowerCase())
  }
  const el = $('#people')
  const { people } = await api('friends')
  el.innerHTML =
    people
      .map(
        (p) =>
          '<div class="row tile"><span>' +
          p.name +
          '<small>' +
          (p.state === 'out'
            ? 'İstek gönderildi'
            : p.state === 'in'
              ? 'Arkadaşlık isteği'
              : p.online
                ? 'Dünyada'
                : 'Çevrim dışı') +
          '</small></span><div class="row">' +
          (p.state === 'in'
            ? btn('add:' + p.name, 'Kabul et')
            : p.online
              ? btn('join:' + p.name, 'Katıl', 'play', 'gilded')
              : '') +
          btn('remove:' + p.name, '', 'x') +
          '</div></div>',
      )
      .join('') ||
    '<p>Arkadaşını oyuncu adıyla ekle. İsteğini kabul ettiğinde aynı dünyada buluşabilirsin.</p>'
  drawIcons(el)
}
async function add(target, remove = false) {
  try {
    await api('friend', { target, remove })
    await friends()
  } catch (e) {
    toast(e.message)
  }
}
function prefs() {
  modal(
    'Ayarlar',
    '<div class="stack"><label class="row">Ses düzeyi<input type="range" min="0" max="1" step=".05" value="' +
      settings.volume +
      '" id="vol"></label><label class="row">Bakış hassasiyeti<input type="range" min=".3" max="2.4" step=".1" value="' +
      settings.look +
      '" id="look"></label><label class="row">Görüş açısı (FOV) <output id="angle" for="fov"></output><input type="range" min="50" max="105" step="1" id="fov"></label><label class="row">Görüntü<select id="quality"><option>Performans</option><option>Dengeli</option><option>Yüksek</option></select></label><label class="row">Üçüncü kişi<input type="checkbox" id="cam"></label><label class="row">Otomatik basamak<input type="checkbox" id="auto"></label>' +
      btn('help', 'Kontroller', 'gamepad-2') +
      btn('close', 'Tamam', 'check', 'gilded') +
      '</div>',
  )
  $('#fov').value = settings.fov
  $('#angle').textContent = settings.fov + '°'
  $('#fov').oninput = (e) => {
    settings.fov = +e.target.value
    $('#angle').textContent = settings.fov + '°'
    remember()
    if (game) {
      game.view.cam.fov = settings.fov
      game.view.cam.updateProjectionMatrix()
      game.rendered = false
    }
  }
  $('#vol').oninput = (e) => {
    settings.volume = +e.target.value
    settings.sound = settings.volume > 0
    remember()
    music()
    profile()
  }
  $('#look').oninput = (e) => {
    settings.look = +e.target.value
    remember()
  }
  $('#quality').selectedIndex = settings.quality
  $('#quality').onchange = (e) => {
    settings.quality = e.target.selectedIndex
    remember()
    game?.resize()
  }
  for (let [id, k] of [
    ['cam', 'third'],
    ['auto', 'auto'],
  ]) {
    const el = $('#' + id)
    el.checked = settings[k]
    el.onchange = () => {
      settings[k] = el.checked
      remember()
    }
  }
}
async function character() {
  const i = settings.type,
    c = classes[i]
  modal(
    'Karakter seç',
    '<div class="heroes"><div id="preview"></div><div class="stack">' +
      classes
        .map((cl, n) => choice('pick:' + n, ['shield', 'bow', 'wand-sparkles'][n], cl.name, cl.perk, i === n))
        .join('') +
      '<small>' +
      c.story +
      '</small>' +
      btn('close', 'Seçimi tamamla', 'check', 'gilded') +
      '</div></div>',
    { wide: true },
  )
  const el = $('#preview')
  const [{ hero, clear }, T] = await Promise.all([import('./models.js'), import('three')])
  if (!el.isConnected) return
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(31, 1, 0.1, 15),
    r = new T.WebGLRenderer({ antialias: true, alpha: true })
  const model = hero(i)
  scene.add(model, new T.HemisphereLight(0xfff9ef, 0x88acff, 2.2))
  let key = new T.DirectionalLight(0xffdda3, 2.1)
  key.position.set(4, 7, 5)
  scene.add(key)
  el.append(r.domElement)
  cam.position.set(0, 1, 4.45)
  cam.lookAt(0, 1, 0)
  let t = 0
  function render(now) {
    let w = el.clientWidth,
      h = el.clientHeight
    if (w && h) {
      if (r.domElement.width !== w * 2 || r.domElement.height !== h * 2) {
        r.setSize(w * 2, h * 2, false)
        cam.aspect = w / h
        cam.updateProjectionMatrix()
      }
      model.rotation.y = Math.sin(now * 0.0009) * 0.52
      model.animate(now * 0.001, 0)
      r.render(scene, cam)
    }
    t = requestAnimationFrame(render)
  }
  render(0)
  cleanup(() => {
    cancelAnimationFrame(t)
    clear(model)
    r.dispose()
    r.forceContextLoss()
  })
}
async function play(net = false, target) {
  if (busy) return
  busy = true
  let peer
  try {
    modal('Auralis', '<p id="progress">Dünya hazırlanıyor…</p><div class="loading"></div>', {
      lock: true,
      tag: 'Şafak Çağı',
    })
    const lib = await import('./game.js')
    if (net) peer = await join(mode === 'fun', target)
    await new Promise((resolve) => setTimeout(resolve, 45))
    game = lib.createGame({
      peer,
      fun: peer ? peer.id.endsWith('.fun') : mode === 'fun',
      exit,
      menu: () => action('menu'),
    })
    $('#home').hidden = true
    $('#stage').hidden = false
    close()
    music('wild')
    game.run()
  } catch (e) {
    console.error(e)
    peer?.quit()
    if (game) exit()
    gate()
    toast(e.message, 4600)
  } finally {
    busy = false
  }
}
function exit() {
  game?.stop()
  game = null
  close()
  $('#home').hidden = false
  $('#stage').hidden = true
  profile()
  music('dawn')
  status()
}
async function action(cmd) {
  const [a, v] = cmd.split(':')
  switch (a) {
    case 'close':
      close()
      game?.resume()
      break
    case 'character':
      return character()
    case 'pick':
      settings.type = +v
      remember()
      profile()
      return character()
    case 'start':
      gate()
      break
    case 'wild':
    case 'fun':
      mode = a
      gate()
      break
    case 'account':
      login()
      break
    case 'reveal':
      $('#secret').hidden = !$('#secret').hidden
      $('#secret').textContent = auth.key
      break
    case 'logout':
      modal(
        'Çıkış yapılsın mı?',
        '<p>Giriş anahtarını sakladığından emin ol.</p><div class="stack">' +
          btn('confirmout', 'Çıkış yap') +
          '</div>',
      )
      break
    case 'confirmout':
      account(null)
      profile()
      close()
      break
    case 'register':
      login(true)
      break
    case 'friends':
      return friends()
    case 'add':
    case 'remove':
      return add(v, a === 'remove')
    case 'copy':
      await navigator.clipboard.writeText(auth.key)
      toast('Anahtar kopyalandı.')
      break
    case 'settings':
      prefs()
      break
    case 'sound':
      settings.sound = !settings.sound
      if (!settings.volume) settings.volume = 0.35
      remember()
      profile()
      music()
      break
    case 'update':
      return checkUpdates()
    case 'reload':
      location.reload()
      break
    case 'download':
      window.open('https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornVerse.apk', '_blank', 'noopener')
      break
    case 'news':
      modal(
        'Şafak Çağı',
        '<p>v0.1.1 • Uçuş, güvenli üs ve ayarlanabilir görüş açısı.</p><div class="stack">' +
          choice(
            'start',
            'compass',
            'Auralis kapıları açıldı',
            'Dört iklim, kristal mağaraları ve üç lonca görevi.',
          ) +
          choice('character', 'swords', 'Üç kahraman', 'Muhafız, İzci ve Kâhin arasından seç.') +
          choice('friends', 'users-round', 'Birlikte keşfet', 'Beş kişilik çevrim içi dünyalar.') +
          btn('download', 'Android sürümünü indir', 'download') +
          '</div>',
      )
      break
    case 'help':
      modal(
        'Kontroller',
        '<p>Bilgisayarda WASD ile yürü, Shift ile koş, boşlukla zıpla. Fareyle bak, sol tuşla saldır veya kaz, sağ tuşla blok yerleştir. F ile konuş. Eğlence modunda G ile uçuşu aç, Boşluk ile yüksel, Shift ile alçal. V kamera, E çanta, C üretim ve M haritayı açar.</p><p>Telefonda sol çubukla yürü. Bakmak için ekranı sürükle. Kılıcı basılı tutarak vur, küple blok koy, ok ile zıpla. Tüy simgesiyle uçuşu aç, oklarla yüksel veya alçal. Yaklaşınca konuşma düğmesine dokun.</p><p>İlk odun için ağaç gövdesini hedefle. Can ve tokluk için çorbaya dokun. Kendi dünyana dönmek için menüden üsse ışınlan.</p>' +
          btn('settings', 'Ayarlara dön', 'arrow-left'),
      )
      break
    case 'online':
    case 'solo':
    case 'join':
      return play(a !== 'solo', v)
    case 'exit':
      exit()
      break
    default:
      return game?.action(a, v)
  }
}
document.addEventListener('pointerdown', unlock, { once: true })
document.addEventListener('click', (e) => {
  const act = e.target.closest('[data-act]')?.dataset.act
  if (act) {
    effect('tap')
    action(act).catch((e) => toast(e.message))
  } else if (e.target === $('#overlay') && !pane.dataset.lock) action('close')
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !pane.dataset.lock) {
    if (!$('#overlay').hidden) action('close')
    else if (game) game.action('menu')
  }
})
if (
  import.meta.env.PROD &&
  location.hostname !== 'appassets.androidplatform.net' &&
  'serviceWorker' in navigator
) {
  const sw = navigator.serviceWorker
  sw.addEventListener('message', (event) => {
    if (event.data.ready && event.data.ready !== __BUILD_ID__ && !game && !busy && $('#overlay').hidden) {
      if (sessionStorage.getItem('dv-updated') === event.data.ready) return
      sessionStorage.setItem('dv-updated', event.data.ready)
      location.reload()
    }
  })
  sw.register(import.meta.env.BASE_URL + 'sw.js', { updateViaCache: 'none' })
    .then(() => sw.ready)
    .then((reg) => {
      reg.active?.postMessage('update')
      setInterval(() => {
        if (!game) reg.active?.postMessage('update')
      }, 600000)
    })
    .catch(() => {})
}
