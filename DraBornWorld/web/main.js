import {
  Play,
  settings as opt,
  sound,
  notify,
  saveSettings,
  tokenFor,
  hasSave,
  clearSave,
  endpoint,
} from './play.js'
import { blocks, names, npcs, regions } from './world.js'
import { cleanName, progress, recipes, quests, xpFor } from './rules.js'
import { icon } from './tiles.js'
import { svg } from './icons.js'
const $ = (id) => document.getElementById(id),
  panel = $('panel')
let game = null,
  modal = '',
  mode = 'survival',
  joining = null,
  attempt = 0,
  kind = 'online'
let invite =
  new URLSearchParams(location.search)
    .get('oda')
    ?.toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 8) || ''
const last = () => localStorage.getItem('dbw.recent') || ''
const recent = () => (/^[2-9A-HJ-NP-Z]{8}$/.test(last()) ? last() : '')
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const btn = (a, txt, cls = 'flat', i = '') =>
  '<button class="' + cls + '" data-action="' + a + '">' + (i ? svg(i) : '') + txt + '</button>'
const tabs = (selected, list) =>
  '<div class="tabs">' +
  list
    .map(
      ([a, s]) =>
        '<button class="' + (selected === a ? 'on' : '') + '" data-action="' + a + '">' + s + '</button>',
    )
    .join('') +
  '</div>'
const backButton = () => btn('back', 'Geri')
const modeName = (m) => (m === 'creative' ? 'Yaratıcı' : 'Hayatta kalma')
const errorName = (k) =>
  ({
    missing: 'Bu oda bulunamadı. Kodu kontrol et.',
    full: 'Oda dolu. En fazla 5 oyuncu katılabilir.',
    duplicate: 'Bu cihaz zaten odada. Diğer sekmeyi kapat.',
    rate: 'Çok sık işlem yapıldı. Tekrar bağlan.',
    invalid: 'Geçersiz bağlantı.',
    timeout: 'Bağlantı zaman aşımına uğradı.',
  })[k] || 'Sunucuya ulaşılamadı. İnternet bağlantını kontrol et.'
function soundIcon() {
  const el = document.querySelector('[data-action=sound]')
  el.innerHTML = svg(opt.sound ? 'sound' : 'mute')
  el.title = opt.sound ? 'Sesi kapat' : 'Sesi aç'
}
for (let el of document.querySelectorAll('[data-icon]')) el.innerHTML = svg(el.dataset.icon)
for (let el of document.querySelectorAll('[data-hold],button:empty')) {
  let i = el.dataset.hold || el.dataset.action
  if (i) el.innerHTML = svg(i)
}
soundIcon()
for (let i = 0; i < 36; i++) {
  let dot = document.createElement('i')
  dot.style.cssText =
    'left:' +
    Math.random() * 99 +
    '%;top:' +
    (35 + Math.random() * 63) +
    '%;animation-delay:-' +
    Math.random() * 7 +
    's'
  document.querySelector('.motes').append(dot)
}
if (location.hostname === 'appassets.androidplatform.net') {
  $('android').hidden = true
  document.querySelector('[data-action=full]').hidden = true
}
function show(name, title, html, wide = false, closable = true) {
  document.exitPointerLock?.()
  modal = name
  if (game) {
    game.paused = true
    game.routeName = name
    game.release()
  }
  panel.className = wide ? 'wide' : ''
  panel.innerHTML =
    '<header><h2>' +
    title +
    '</h2>' +
    (closable
      ? '<button aria-label="Kapat" data-action="back" class="square">' + svg('close') + '</button>'
      : '') +
    '</header>' +
    html
  $('shade').hidden = false
  panel.scrollTop = 0
}
function close() {
  modal = ''
  $('shade').hidden = true
  panel.replaceChildren()
  if (game) {
    game.paused = false
    game.routeName = ''
    game.last = performance.now()
  }
}
function end() {
  attempt++
  joining?.close()
  joining = null
  game?.close()
  game = null
  close()
}
function goBack() {
  if (modal === 'death' || modal === 'lost') return
  if (modal === 'loading') {
    end()
    return
  }
  if (modal === 'new') {
    menu('solo')
    return
  }
  if (modal === 'guide' || modal === 'settings' || modal === 'room') {
    if (game) return route('pause')
  }
  if (modal) return close()
  if (game) return route('pause')
}
window.dbwBack = () => {
  if (game || modal) {
    goBack()
    return true
  }
  return false
}
function menu(which) {
  kind = which
  const network = which === 'online'
  let m = tabs(mode, [
    ['survival', 'Hayatta kalma'],
    ['creative', 'Yaratıcı'],
  ])
  const saved = hasSave(mode)
  let n =
    '<label for="name">Oyuncu adı</label><input id="name" maxlength="16" autocomplete="off" value="' +
    esc(opt.name) +
    '">'
  const desc =
    mode === 'creative'
      ? 'Tüm bloklar açık. Uç, inşa et ve dünyanı tasarla.'
      : 'Kaynak topla, görev al ve geceye hazırlan.'
  if (network) {
    show(
      'online',
      'Çevrimiçi oyna',
      '<div class="lobby"><section>' +
        n +
        '<label for="code">Oda koduyla katıl</label><div class="row"><input maxlength="8" autocapitalize="characters" autocorrect="off" placeholder="8 karakter" id="code" value="' +
        (invite || recent()) +
        '">' +
        btn('join', 'Katıl', 'gold') +
        '</div></section><hr><section><h3>Yeni oda oluştur</h3><p>1–5 oyuncu • Oda kodunu arkadaşlarınla paylaş.</p>' +
        m +
        '<small>' +
        desc +
        '</small><div style="height:10px"></div>' +
        btn('create', 'Oda oluştur', 'blue', 'group') +
        '<small>Karakterin bu cihaz ve tarayıcıya bağlı. Oda kodunu sakla.</small></section></div>',
      true,
    )
  } else
    show(
      'solo',
      'Tek oyunculu',
      n +
        '<label>Oyun modu</label>' +
        m +
        '<p>' +
        desc +
        '</p>' +
        btn('play', saved ? 'Devam et' : 'Dünyayı başlat', 'gold', mode === 'creative' ? 'put' : 'sword') +
        (saved ? btn('new', 'Yeni dünya') : '') +
        '<small>Her mod için ayrı bir kayıt bu cihazda tutulur.</small>',
    )
}
function saveName() {
  if ($('name')) opt.name = cleanName($('name').value)
  if ($('code'))
    invite = $('code')
      .value.toUpperCase()
      .trim()
      .slice(0, 8)
      .replace(/[^A-Z0-9]/g, '')
  saveSettings()
}
function start(msg, code, ws) {
  close()
  game = new Play(route)
  try {
    if (code) {
      game.online(code, ws, msg)
      localStorage.setItem('dbw.recent', code)
      invite = code
      notify('Oda  •  ' + code + '   /   Paylaşmak için oyuncu sayısına dokun.')
    } else {
      game.solo(mode)
      notify(game.creative ? 'Çantadan istediğin bloğu seç.' : 'İlk görev için Mira’ya yaklaş.')
    }
  } catch (e) {
    console.error(e)
    end()
    show(
      'error',
      'Dünya açılamadı',
      '<p>WebGL 2 destekli güncel Chrome veya Android System WebView kullan. Depolama iznini ve boş alanı kontrol et.</p>' +
        btn('back', 'Tamam', 'gold'),
    )
  }
}
async function connect(id) {
  const step = ++attempt
  show(
    'loading',
    id ? 'Odaya bağlanılıyor…' : 'Oda kuruluyor…',
    '<p>Oyuncular ve dünya kayıtları eşleştiriliyor.</p>' + btn('back', 'İptal'),
  )
  try {
    if (!id) {
      const r = await fetch(endpoint + '/rooms?mode=' + mode, {
        method: 'POST',
        signal: AbortSignal.timeout?.(15000),
      })
      if (!r.ok) throw Error('network')
      id = (await r.json()).id
    }
    if (step !== attempt) return
    invite = id
    const ws = (joining = new WebSocket(endpoint.replace('https:', 'wss:') + '/play/' + id))
    const tok = tokenFor(id)
    const msg = await new Promise((resolve, reject) => {
      const limit = setTimeout(() => reject(Error('timeout')), 18000)
      ws.onopen = () => ws.send(JSON.stringify({ op: 'join', token: tok, name: opt.name }))
      ws.onmessage = (e) => {
        const m = JSON.parse(e.data)
        clearTimeout(limit)
        if (m.type === 'welcome') resolve(m)
        else reject(Error(m.why || 'network'))
      }
      ws.onerror = ws.onclose = () => {
        clearTimeout(limit)
        reject(Error('network'))
      }
    })
    if (step !== attempt) {
      ws.close()
      return
    }
    joining = null
    start(msg, id, ws)
  } catch (e) {
    if (step !== attempt) return
    joining?.close()
    joining = null
    show(
      'error',
      'Bağlantı kurulamadı',
      '<p>' +
        errorName(e.message) +
        '</p>' +
        btn('online', 'Odalara dön', 'gold') +
        btn('solo', 'Tek oyunculu'),
    )
  }
}
const mapText =
  '<div class="list"><strong>Kuzey</strong> · Köprü ve Kırağı Dağları<br><strong>Doğu</strong> · Çöl, Girdap Devi (36, 8)<br><strong>Batı</strong> · Yağmur Ormanı<br><strong>Güney</strong> · Kızıl Koruluk<br><strong>Kuzeybatı</strong> · Kırağı Hükümdarı (−35, −31)</div>'
function route(a) {
  const p = game?.me,
    q = p && quests[p.q],
    id = game?.code
  if (game?.lost && a !== 'reconnect' && a !== 'exit') a = 'lost'
  switch (a) {
    case 'back':
      return goBack()
    case 'sound':
      opt.sound = !opt.sound
      saveSettings()
      soundIcon()
      return
    case 'full':
      if (document.fullscreenElement) document.exitFullscreen?.()
      else document.documentElement.requestFullscreen?.().catch(() => notify('Tam ekran kullanılamıyor.'))
      return
    case 'online':
    case 'solo':
      return menu(a)
    case 'survival':
    case 'creative':
      saveName()
      mode = a
      return menu(kind)
    case 'play':
      saveName()
      show('loading', 'Vadi hazırlanıyor…', '<p>Bloklar ve ormanlar oluşturuluyor.</p>', false, false)
      setTimeout(() => {
        if (modal === 'loading') start()
      }, 65)
      return
    case 'new':
      saveName()
      show(
        'new',
        'Yeni dünya',
        '<p>' +
          modeName(mode) +
          ' kaydın silinecek. Bu işlem geri alınamaz.</p>' +
          btn('reset', 'Sil ve yeniden başla', 'gold') +
          backButton(),
      )
      return
    case 'reset':
      clearSave(mode)
      return route('play')
    case 'join':
      saveName()
      if (!/^[2-9A-HJ-NP-Z]{8}$/.test(invite)) return notify('Geçerli 8 karakterli oda kodunu yaz.')
      return connect(invite)
    case 'create':
      saveName()
      return connect()
    case 'lost':
      return show(
        'lost',
        'Bağlantı kesildi',
        '<p>' +
          errorName(game.reason) +
          '</p><div class="list">Oda • ' +
          id +
          '</div>' +
          btn('reconnect', 'Yeniden bağlan', 'gold') +
          btn('exit', 'Ana menü'),
        false,
        false,
      )
    case 'reconnect':
      end()
      return connect(id)
    case 'guide':
      return show(
        a,
        'Nasıl oynanır?',
        '<h3>İlk geceye hazırlan</h3><p>Mira’ya yaklaş, görevi al ve üç çam kütüğü kır. Çantada tahta üret. Çiçekli çalılar erzak, gök kristalleri silah malzemesi verir. Kırmızı çubuk canını, sarı açlığını, turkuaz deneyimini gösterir.</p><h3>Dokunmatik</h3><p>Soldaki kol hareket ettirir. Sağda kaydırarak bak. Ortadaki artıyla nişan al. Kazma tuşu kırar veya saldırır, küp blok koyar. Okla zıpla, suda yüz veya yaratıcı modda uç. Çantadan aktif yuvayı değiştir.</p><h3>Klavye ve fare</h3><p>Oyun alanına tıkla. WASD ile yürü, fareyle bak. Sol tık kırar ve saldırır, sağ tık inşa eder. Boşluk zıplar veya yükseltir, Shift alçaltır. 1–6 blok, B çanta, E konuş, M harita, F ye, T sohbet, P menü.</p><h3>Arkadaşlarınla oyna</h3><p>Çevrimiçi oyna → Oda oluştur. Sağ üstteki oyuncu sayısına bas ve kodu paylaş. Arkadaşların aynı kodu girerek katılabilir. Gece Ay Canavarı gelir. Dev saldırılarında kırmızı çemberden çık.</p>' +
          mapText +
          btn('back', 'Anladım', 'gold'),
        true,
      )
    case 'settings':
      show(
        a,
        'Ayarlar',
        '<label>Görüntü kalitesi</label>' +
          tabs('q' + opt.quality, [
            ['q0', 'Akıcı'],
            ['q1', 'Dengeli'],
            ['q2', 'Yüksek'],
          ]) +
          '<label for="sense">Bakış hassasiyeti • <span id="sval">' +
          opt.sense +
          '</span>%</label><input type="range" min="35" max="200" value="' +
          opt.sense +
          '" id="sense"><div class="row">' +
          btn('audio', opt.sound ? 'Ses açık' : 'Ses kapalı', 'flat', opt.sound ? 'sound' : 'mute') +
          btn('controls', opt.touch ? 'Dokunmatik' : 'Fare', 'flat') +
          '</div>' +
          btn('back', 'Tamam', 'gold') +
          '<small>v0.1 &nbsp; • &nbsp; Three.js &nbsp; • &nbsp; DraBornEagle</small>',
      )
      $('sense').oninput = (e) => {
        opt.sense = +e.target.value
        $('sval').textContent = opt.sense
        saveSettings()
      }
      return
    case 'audio':
    case 'controls':
    case 'q0':
    case 'q1':
    case 'q2':
      if (a === 'audio') opt.sound = !opt.sound
      else if (a === 'controls') opt.touch = !opt.touch
      else opt.quality = +a[1]
      saveSettings()
      game?.options()
      soundIcon()
      return route('settings')
    case 'pause':
      return show(
        a,
        id ? 'Oda • ' + id : 'Oyun duraklatıldı',
        '<small>' +
          modeName(game.mode) +
          '  •  ' +
          (id ? 'Dünya hareket etmeye devam ediyor.' : 'Yerel kayıt') +
          '</small><p></p>' +
          btn('back', 'Devam et', 'gold') +
          (id ? btn('room', 'Oda ve davet', 'blue', 'group') : '') +
          '<div class="row">' +
          btn('bag', 'Çanta', 'flat', 'bag') +
          btn('quest', 'Harita', 'flat', 'map') +
          '</div><div class="row">' +
          btn('settings', 'Ayarlar') +
          btn('guide', 'Yardım') +
          '</div>' +
          btn('home', 'Kampa dön') +
          btn('exit', 'Kaydet ve çık', 'blue'),
      )
    case 'room':
      return show(
        a,
        'Oda ve davet',
        '<p>Arkadaşların çevrimiçi menüsünde bu kodla katılabilir. Kodu yalnızca davet ettiğin kişilerle paylaş.</p>' +
          btn('copy', id, 'gold', 'copy') +
          btn('link', 'Davet bağlantısını kopyala', 'blue') +
          '<div class="list">' +
          game.frame.players
            .map(
              ([i, n, x, y, z, yaw, l]) =>
                esc(n) +
                (i === p.id ? ' • Sen' : '') +
                '  ·  Sv. ' +
                l +
                '  (' +
                Math.floor(x) +
                ', ' +
                Math.floor(z) +
                ')',
            )
            .join('<br>') +
          '</div>' +
          btn('resume', 'Oyuna dön'),
      )
    case 'link':
    case 'copy': {
      const text = a === 'copy' ? id : 'https://www.draborneagle.com/DraBornGames/DraBornWorld/?oda=' + id
      const fallback = () => {
        const input = document.createElement('input')
        input.value = text
        panel.append(input)
        input.select()
        try {
          document.execCommand('copy')
        } catch {}
      }
      if (navigator.clipboard)
        navigator.clipboard
          .writeText(text)
          .then(() => notify('Kopyalandı.'))
          .catch(fallback)
      else fallback()
      return
    }
    case 'chat':
      show(
        a,
        'Oda sohbeti',
        '<div class="list">' +
          (game.messages.slice(-5).map(esc).join('<br>') || 'Henüz mesaj yok.') +
          '</div><input id="msg" maxlength="120" placeholder="Mesaj yaz…" autocomplete="off">' +
          btn('send', 'Gönder', 'gold'),
      )
      $('msg').focus()
      return
    case 'send':
      if ($('msg').value.trim()) game.send({ op: 'chat', text: $('msg').value })
      return close()
    case 'home':
      game.send({ op: 'home' })
      return close()
    case 'exit':
      return end()
    case 'resume':
      return close()
    case 'death':
      return show(
        'death',
        'Yeniden doğ',
        '<p>Vadi seni geri çağırıyor. Seviyen, eşyaların ve görev ilerlemen korundu.</p>' +
          btn('revive', 'Kampta uyan', 'gold') +
          btn('exit', 'Ana menü'),
        false,
        false,
      )
    case 'revive':
      game.send({ op: 'revive' })
      return close()
    case 'talk': {
      const i = game.view.near?.i,
        n = npcs[i]
      if (!n) return
      const correct = !game.creative && q && q.n === i
      show(
        'talk',
        n.name + ' • ' + n.title,
        correct
          ? '<h3>' +
              q.name +
              '</h3><p>' +
              q.info +
              '</p><div class="list">' +
              q.tip +
              ' • ' +
              progress(p) +
              '/' +
              q.count +
              '<br><strong>+' +
              q.xp +
              ' XP • 3 erzak • 1 kristal</strong></div>' +
              (!p.active || progress(p) === q.count
                ? btn('accept', p.active ? 'Ödülü al' : 'Görevi kabul et', 'gold')
                : btn('back', 'Göreve dön', 'blue'))
          : '<p>' +
              (game.creative
                ? 'Hayal ettiğin şehri burada inşa edebilirsin. Tüm malzemeler çantanda.'
                : q
                  ? 'Şu an ' + npcs[q.n].name + ' seni bekliyor. Haritanda yerini görebilirsin.'
                  : 'Vadiyi korudun, kahraman!') +
              '</p>' +
              btn('quest', 'Haritayı göster', 'gold'),
      )
      return
    }
    case 'accept':
      game.send({ op: 'quest', i: q.n })
      return close()
    case 'quest': {
      const n = q && npcs[q.n]
      const px = Math.floor(game.pos.x),
        pz = Math.floor(game.pos.z)
      show(
        'quest',
        game.creative ? 'Dünya haritası' : 'Görev ve harita',
        (!game.creative && q
          ? '<h3>' +
            q.name +
            '</h3><p>' +
            n.name +
            ' (' +
            Math.floor(n.x) +
            ', ' +
            Math.floor(n.z) +
            ') • ' +
            (p.active ? q.tip + ' ' + progress(p) + '/' + q.count : 'Görevi almak için yanına git.') +
            '</p>'
          : '') +
          '<canvas id="map" width="384" height="384" style="display:block;width:min(100%,32vh);margin:0 auto;border-radius:12px"></canvas><p>Konumun (' +
          px +
          ', ' +
          pz +
          ') • Beyaz nokta sensin. Sarı noktalar köylüleri, kırmızılar devleri gösterir.</p>' +
          mapText +
          btn('home', 'Kampa dön', 'blue'),
      )
      const g = $('map').getContext('2d')
      for (let z = -64; z < 64; z++)
        for (let x = -64; x < 64; x++) {
          let y = game.w.ground[(z + 64) * 128 + x + 64]
          g.fillStyle =
            y < 10 ? '#36a2d1' : ['#719e49', '#cfe8fa', '#eeba63', '#307159', '#b46641'][regionFor(x, z)]
          g.fillRect((x + 64) * 3, (z + 64) * 3, 3, 3)
        }
      for (let [x, z, c] of [
        ...npcs.map((n) => [n.x, n.z, '#ffde53']),
        [36, 8, '#f33'],
        [-35, -31, '#f33'],
        [px, pz, 'white'],
      ]) {
        g.beginPath()
        g.arc((x + 64) * 3, (z + 64) * 3, 7, 0, Math.PI * 2)
        g.fillStyle = c
        g.fill()
        g.lineWidth = 3
        g.strokeStyle = '#1b2535'
        g.stroke()
      }
      return
    }
    case 'bag':
    case 'craft':
      show(
        a,
        game.creative ? 'Blok paleti' : 'Sırt çantası',
        (!game.creative
          ? tabs(a, [
              ['bag', 'Envanter'],
              ['craft', 'Üretim'],
            ]) +
            '<small>Sv. ' +
            p.lvl +
            ' • ' +
            p.xp +
            '/' +
            xpFor(p.lvl) +
            ' XP &nbsp; | &nbsp; Can ' +
            p.hp +
            ' • Tokluk ' +
            p.hunger +
            '%' +
            (p.sword ? ' • Kristal kılıç' : '') +
            '</small>'
          : '') +
          (a === 'craft'
            ? recipes
                .map(
                  ([label, cost, b], i) =>
                    '<button class="craft" data-craft="' +
                    i +
                    '" ' +
                    (cost.some(([b, n]) => !(p.inv[b] >= n)) || (b === 'sword' && p.sword)
                      ? 'disabled'
                      : '') +
                    '>' +
                    (typeof b === 'number'
                      ? '<img alt="" src="' + icon(b) + '">'
                      : svg(b === 'sword' ? 'sword' : 'bag')) +
                    '<span>' +
                    label +
                    '<small>' +
                    cost.map(([id, n]) => names[id] + ' × ' + n).join(' + ') +
                    '</small></span><b>Üret</b></button>',
                )
                .join('')
            : '<p>Seçtiğin blok ' +
              (game.pick + 1) +
              '. yuvaya gelir.</p><div class="grid">' +
              blocks
                .filter((i) => game.creative || p.inv[i] > 0)
                .map(
                  (i) =>
                    '<button data-tile="' +
                    i +
                    '" class="' +
                    (game.slots[game.pick] === i ? 'on' : '') +
                    '"><img alt="" src="' +
                    icon(i) +
                    '">' +
                    names[i] +
                    '<b style="top:3px;bottom:auto">' +
                    (game.creative ? '∞' : p.inv[i]) +
                    '</b></button>',
                )
                .join('') +
              '</div>' +
              (!game.creative ? btn('eat', 'Erzak ye  •  ' + p.food, 'gold') : '') +
              btn('back', 'Oyuna dön')),
        true,
      )
      return
    case 'eat':
      game.send({ op: 'eat' })
      close()
      return
  }
}
import { region as regionFor } from './world.js'
document.addEventListener('click', (e) => {
  const el = e.target.closest('button')
  if (!el || el.disabled) return
  const d = el.dataset
  if (d.hold) return
  sound(580, 0.05)
  if (d.action) route(d.action)
  else if (d.slot !== undefined) game.select(+d.slot)
  else if (d.tile) {
    game.assign(+d.tile)
    close()
  } else if (d.craft) {
    game.send({ op: 'craft', i: +d.craft })
    setTimeout(
      () => {
        if (modal === 'craft') route('craft')
      },
      game.code ? 380 : 5,
    )
  }
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    e.preventDefault()
    goBack()
  }
  if (e.key === 'Enter') {
    if (modal === 'chat') route('send')
    else if (modal === 'online' && $('code').value) route('join')
    else if (modal === 'solo') route('play')
  }
})
if (invite) menu('online')
if ('serviceWorker' in navigator && location.hostname === 'www.draborneagle.com')
  navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {})
