import './game.css'
import { Simulation } from './sim.js'
import { View } from './view.js'
import { controls } from './input.js'
import { showMap } from './map.js'
import {
  $,
  face,
  settings,
  mobile,
  remember,
  icon,
  drawIcons,
  modal,
  close,
  toast,
  choice,
  btn,
} from './ui.js'
import { people, biomes, climate, dist, atBase, blocks, colors } from './world.js'
import { gear, mobs, hp, recipes } from './content.js'
import { effect } from './audio.js'
const cube = (k) => '<b class="voxel" style="background:#' + colors[k] + '"></b>'
const stack = (body) => '<div class="stack">' + body + '</div>'
const ready = (r) => Object.entries(r.cost)
export function createGame(options) {
  return new Game(options)
}
class Game extends Simulation {
  run() {
    this.view = new View(this)
    this.input = controls(this)
    this.aimAt()
    $('#avatar').innerHTML = face(settings.type)
    $('#boss').innerHTML = ''
    $('#hint').hidden = mobile
    $('#talk').hidden = true
    this.uiDirty = true
    this.hud()
    drawIcons($('.actions'))
    drawIcons($('#mobile'))
    drawIcons($('#flight'))
    $('#flight').hidden = !this.fun
    this.flightHud()
    let last = performance.now(),
      lastHud = 0
    const loop = (now) => {
      const dt = Math.min(0.12, (now - last) * 0.001)
      last = now
      const paused = !$('#overlay').hidden
      if (paused) this.input.reset()
      for (let rem = dt; rem > 0; rem -= 1 / 60) this.tick(Math.min(1 / 60, rem), paused)
      if (!paused || this.peer || !this.rendered) {
        this.view.draw(this.t, dt)
        this.rendered = true
        if (now - lastHud > 112 || this.uiDirty) {
          this.hud()
          lastHud = now
        }
      }
      this.raf = requestAnimationFrame(loop)
    }
    this.raf = requestAnimationFrame(loop)
    if (this.peer?.lost) {
      this.disconnected = true
      this.menu()
    } else
      toast(
        this.fun
          ? 'Eğlence modu • Menüden boss çağırabilirsin.'
          : mobile
            ? 'Köy yolundaki Lyra ile konuş.'
            : 'Bakış için ekrana tıkla • Lyra ile konuş.',
        3200,
      )
  }
  resize() {
    this.view?.resize()
  }
  stop() {
    cancelAnimationFrame(this.raf)
    this.persist()
    this.peer?.quit()
    this.input?.stop()
    this.view?.stop()
  }
  resume() {
    this.input.reset()
    if (!mobile) this.view.r.domElement.parentNode.requestPointerLock?.()?.catch(() => {})
  }
  select(i, skip = false) {
    if (!gear[i]) return
    if (skip) while (!this.count('w' + i)) i = (i + 1) % gear.length
    if (!this.count('w' + i)) return this.crafting(gear[i].name)
    this.slot = i
    this.uiDirty = true
    toast(gear[i].name, 850)
  }
  floatDamage(n) {
    const el = document.createElement('strong')
    el.textContent = '−' + n
    $('#labels').append(el)
    el.animate(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(-72px)', opacity: 0 }],
      610,
    ).onfinish = () => el.remove()
  }
  flightHud() {
    $('#flight').setAttribute('aria-pressed', String(this.flying))
    $('#flight span').textContent = (this.flying ? 'İniş' : 'Uç') + (mobile ? '' : ' · G')
    $('.descend').hidden = !this.flying
    $('.hop').setAttribute('aria-label', this.flying ? 'Yüksel' : 'Zıpla')
  }
  hud() {
    const d = this.d,
      p = this.p
    const hour = Math.floor((this.time / 20 + 5) % 24),
      min = Math.floor((this.time % 20) * 3)
    $('#info').textContent =
      (this.flying
        ? 'Uçuş • ' + Math.floor(p.y) + ' m'
        : atBase(p.x, p.z)
          ? 'Şafak Üssü · Güvenli'
          : biomes[climate(p.x, p.z)]) +
      '   ·   ' +
      String(hour).padStart(2, '0') +
      ':' +
      String(min).padStart(2, '0') +
      (this.peer ? '   ·   ' + this.peer.users.length + '/5' : '')
    $('#lv').textContent = this.user + '   •   Sv. ' + d.lv
    $('.life b').style.width = (this.fun ? 100 : (100 * d.hp) / this.maxHP) + '%'
    $('.life span').textContent = this.fun ? '∞' : Math.ceil(d.hp) + ' / ' + this.maxHP
    $('.hunger b').style.width = (this.fun ? 100 : d.food) + '%'
    $('.xp b').style.width = (100 * d.xp) / this.next + '%'
    let j = d.quest.findIndex((q) => q === 1),
      k = d.quest.indexOf(0)
    let msg =
      j !== -1
        ? people[j][3] +
          ' • ' +
          (people[j][5] === 'kills' ? d.kills : this.count(people[j][5])) +
          '/' +
          people[j][6]
        : this.fun
          ? '✦  Eğlence modu'
          : k === -1
            ? 'Lonca görevleri tamamlandı'
            : people[k][0] + ' ile konuş'
    if (this.pin) {
      const delta = Math.atan2(this.pin[0] - p.x, p.z - this.pin[1]) + p.yaw
      const range = dist(...this.pin, p.x, p.z)
      msg =
        '<b style="display:inline-block;transform:rotate(' +
        delta +
        'rad)">↑</b> Hedef  ' +
        Math.round(range) +
        ' m'
      if (range < 2) this.pin = null
    }
    $('#quest').innerHTML = msg
    const boss = this.boss
    $('#boss').innerHTML = boss
      ? mobs[boss.kind] +
        '<div class="bar"><b style="width:' +
        (100 * boss.hp) / hp[boss.kind] +
        '%"></b></div>'
      : ''
    $('#talk').hidden = this.near < 0 || Math.abs(this.p.pitch) > 0.38
    if (this.near >= 0)
      $('#talk').textContent = (mobile ? '' : 'F  ·  ') + people[this.near][0] + ' ile konuş'
    $('#cross').classList.toggle('foe', !!this.aim?.e)
    if (this.uiDirty) {
      const belt = $('#belt')
      belt.innerHTML =
        gear
          .map(
            (a, i) =>
              '<button aria-label="' +
              a.name +
              '" data-act="select:' +
              i +
              '" class="' +
              (this.slot === i ? 'on ' : '') +
              (this.count('w' + i) ? '' : 'locked') +
              '" style="color:' +
              a.color +
              '">' +
              icon(a.icon) +
              '<small>' +
              (i + 1) +
              '</small></button>',
          )
          .join('') +
        '<button data-act="inventory" aria-label="Blok">' +
        cube(this.build) +
        '<small>' +
        (this.fun ? '∞' : this.count(this.build)) +
        '</small></button><button data-act="eat" aria-label="Çorba">' +
        icon('soup') +
        '<small>' +
        (this.fun ? '∞' : this.count('meal')) +
        '</small></button>'
      drawIcons(belt)
      this.uiDirty = false
    }
  }
  death() {
    if (this.dead) return
    this.dead = true
    modal(
      'Şafak seni çağırıyor',
      '<p>Sırt çantan ve seviyen korundu.</p>' + btn('revive', 'Üste yeniden doğ', 'house', 'gilded'),
      { lock: true },
    )
  }
  recipe(r) {
    return ready(r).every(([k, n]) => this.count(k) >= n)
  }
  crafting(selected) {
    const current =
      recipes.find((r) => r.name === selected) ||
      recipes.find((r) => String(r.key) === selected) ||
      recipes[0]
    const groups = ['Silah', 'Yapı', 'Erzak'],
      owned =
        !this.fun &&
        (String(current.key).startsWith('w') || current.key === 'heart') &&
        this.count(current.key)
    let list = recipes.filter((r) => r.type === current.type)
    modal(
      'Üretim tezgâhı',
      '<div class="stack"><div class="tabs">' +
        groups
          .map((k) =>
            btn('recipe:' + recipes.find((r) => r.type === k).key, k, '', k === current.type ? 'sel' : ''),
          )
          .join('') +
        '</div><div class="work"><div class="stack">' +
        list
          .map((r) => choice('recipe:' + r.key, r.icon, r.name, r.qty ? '× ' + r.qty : '', r === current))
          .join('') +
        '</div><article>' +
        icon(current.icon) +
        '<h3>' +
        current.name +
        '</h3><p>' +
        current.info +
        '</p>' +
        ready(current)
          .map(
            ([k, n]) =>
              '<div class="mat">' +
              cube(k) +
              blocks[k] +
              '<b class="' +
              (this.count(k) >= n ? 'ok' : '') +
              '">' +
              (this.fun ? '∞' : this.count(k)) +
              ' / ' +
              n +
              '</b></div>',
          )
          .join('') +
        '<button class="gilded" data-act="make:' +
        current.key +
        '" ' +
        (owned || !this.recipe(current) ? 'disabled' : '') +
        '>' +
        (owned ? 'Çantada' : this.recipe(current) ? 'Üret' : 'Eksik malzeme') +
        '</button></article></div></div>',
      { wide: true, tag: 'Zanaat • Sv. ' + this.d.lv },
    )
  }
  inventory() {
    let tiles = blocks
      .map((n, i) =>
        !i || i === 4 || !this.count(i)
          ? ''
          : '<button data-act="block:' +
            i +
            '" class="tile ' +
            (this.build === i ? 'sel' : '') +
            '">' +
            cube(i) +
            '<span>' +
            n +
            '<small>' +
            (this.fun ? '∞' : this.count(i)) +
            '</small></span></button>',
      )
      .join('')
    modal(
      'Sırt çantası',
      '<p>Yerleştirmek istediğin bloğu seç. Sağ tıkla veya küp düğmesiyle inşa et.</p><div class="tiles">' +
        tiles +
        '</div>' +
        stack(
          '<div class="row">' +
            btn('eat', 'Çorba × ' + (this.fun ? '∞' : this.count('meal')), 'soup') +
            (this.count('sigil') ? btn('sigil', 'Mühür × ' + this.count('sigil'), 'orbit') : '') +
            btn('craft', 'Üretim', 'hammer', 'gilded') +
            '</div><small>Deneyim • ' +
            this.d.xp +
            ' / ' +
            this.next +
            ' XP　Av • ' +
            this.d.kills +
            (this.count('heart') ? '　Kor tılsımı etkin' : '') +
            '</small>',
        ),
      { wide: true, tag: this.user + ' • Sv. ' + this.d.lv },
    )
  }
  interact() {
    const i = this.near
    if (i < 0) return
    const [n, , , title, task, k, qty, reward] = people[i],
      q = this.d.quest[i],
      progress = k === 'kills' ? this.d.kills : this.count(k)
    modal(
      title,
      '<p>' +
        (q === 2 ? 'Yardımın için teşekkürler, gezgin. Auralis sana minnettar.' : task) +
        '</p>' +
        stack(
          '<div class="tile">' +
            icon('sparkles') +
            ' Ödül • ' +
            reward +
            ' XP + 2 çorba</div>' +
            (q === 2
              ? ''
              : q && progress < qty
                ? '<div class="notice">İlerleme • ' + progress + ' / ' + qty + '</div>'
                : btn('quest:' + i, q ? 'Ödülü al' : 'Görevi kabul et', 'scroll-text', 'gilded')),
        ),
      { tag: n + ' • Lonca' },
    )
  }
  action(a, v) {
    const i = +v
    switch (a) {
      case 'map':
        return showMap(this)
      case 'zoomIn':
      case 'zoomOut':
      case 'locate':
        return this.atlas?.(a)
      case 'select':
        return this.select(i)
      case 'craft':
      case 'recipe':
        return this.crafting(v)
      case 'inventory':
        return this.inventory()
      case 'make': {
        const r = recipes.find((r) => String(r.key) === v)
        if (!this.recipe(r)) return
        ready(r).forEach(([k, n]) => this.gain(k, -n))
        this.gain(v, r.qty || 1)
        this.xp(12)
        effect('mine')
        if (v.startsWith('w')) this.slot = +v[1]
        if (!isNaN(i)) this.build = i
        toast(r.name + ' üretildi.')
        break
      }
      case 'block':
        this.build = i
        this.uiDirty = true
        toast(blocks[i] + ' seçildi.')
        break
      case 'eat':
        if (!this.count('meal')) return toast('Üretimden çorba hazırla.')
        if (this.d.food >= 99 && this.d.hp >= this.maxHP) return toast('Zaten toksun.')
        this.gain('meal', -1)
        this.d.food = Math.min(100, this.d.food + 35)
        this.d.hp = Math.min(this.maxHP, this.d.hp + 18)
        toast('Çorba içtin.')
        break
      case 'interact':
        return this.interact()
      case 'quest': {
        const [, , , , , k, qty, r] = people[i]
        if (!this.d.quest[i]) this.d.quest[i] = 1
        else if (this.d.quest[i] === 1 && (k === 'kills' ? this.d.kills : this.count(k)) >= qty) {
          if (k !== 'kills') this.gain(k, -qty)
          this.d.quest[i] = 2
          this.gain('meal', 2)
          this.xp(r)
        }
        break
      }
      case 'menu':
        if (this.disconnected)
          return modal(
            'Bağlantı kesildi',
            '<p>Son kaydın korundu. Launcher üzerinden yeniden bağlanabilirsin.</p>' +
              btn('exit', 'Ana menü', 'arrow-left', 'gilded'),
            { lock: true },
          )
        return modal(
          this.peer ? 'Ortak dünya' : 'Oyun duraklatıldı',
          stack(
            btn('close', 'Devam et', 'play', 'gilded') +
              (this.fun
                ? choice('summons', 'skull', 'Boss çağır', 'Dünya Yutan, Dişay veya Kum Muhafızı')
                : '') +
              '<div class="row">' +
              btn('home', 'Üsse dön', 'house') +
              btn('camera', 'Kamera', 'camera') +
              btn('settings', 'Ayarlar', 'settings') +
              '</div>' +
              btn('exit', 'Kaydet ve çık', 'log-out'),
          ),
          {
            tag:
              (this.fun ? 'Eğlence' : 'Hayatta kalma') +
              ' • ' +
              (this.peer ? this.peer.users.join(' · ') : 'Tek oyuncu'),
          },
        )
      case 'summons':
        if (this.fun)
          return modal(
            'Boss çağır',
            stack(
              [2, 3, 4]
                .map((k, j) =>
                  choice(
                    'call:' + k,
                    ['orbit', 'moon', 'crown'][j],
                    mobs[k],
                    [
                      'Pasif • Uçuşla yakından keşfet.',
                      'Geceyi başlatır. Güneşle kaybolur.',
                      'Pasif • Saldırılarını üzerinde dene.',
                    ][j],
                  ),
                )
                .join(''),
            ),
            { tag: 'Eğlence modu' },
          )
        break
      case 'call':
        if (this.fun) {
          this.summon(i)
          this.focusTarget = i
        }
        break
      case 'sigil':
        if (!this.fun && atBase(this.p.x, this.p.z)) return toast('Mührü kullanmak için güvenli alandan çık.')
        if (this.count('sigil')) {
          this.gain('sigil', -1)
          this.summon(2)
        }
        break
      case 'flight':
        if (!this.fun) return
        this.toggleFlight()
        this.flightHud()
        toast(
          this.flying ? (mobile ? '↑ Yüksel  ·  ↓ Alçal' : 'Boşluk • Yüksel　Shift • Alçal') : 'Uçuş kapalı',
        )
        return
      case 'camera':
        settings.third = !settings.third
        remember()
        break
      case 'revive':
        this.dead = false
        this.d.hp = this.maxHP
        this.d.food = 85
        this.damageAt = this.t + 3
        this.home()
        break
      case 'home':
        this.home()
        this.flightHud()
        break
      default:
        return
    }
    close()
    this.resume()
  }
}
