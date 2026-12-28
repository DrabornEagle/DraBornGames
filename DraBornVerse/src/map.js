import { $, modal, btn, cleanup } from './ui.js'
import { clamp, N, sea, colors, hash, baseRadius, landmarks, caves, people, dist } from './world.js'
import { mobs } from './content.js'
function relief(w) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1280
  const ctx = canvas.getContext('2d')
  const alt = new Uint8Array(N * N)
  for (let x = 0; x < N; x++)
    for (let z = 0; z < N; z++) {
      const y = w.floor(x, z),
        b = w.get(x, y - 1, z),
        wet = y <= sea && w.get(x, 18, z) === 4
      alt[x + N * z] = y
      ctx.fillStyle = '#' + colors[wet ? 4 : b]
      ctx.fillRect(x * 8, z * 8, 8, 8)
      const delta =
        clamp((y - (alt[x + N * z - N] || y)) * 0.13 + (y - (alt[x + N * z - 1] || y)) * 0.095, -0.4, 0.24) +
        (hash(x, z) - 0.5) * 0.115
      ctx.fillStyle = wet ? '#004a8a' : '#071c34'
      ctx.globalAlpha = wet ? 0.19 + clamp((18 - y) * 0.08, 0, 0.4) : 0.22
      ctx.fillRect(x * 8, z * 8, 8, 8)
      if (!wet) {
        ctx.fillStyle = delta > 0 ? '#fff7ca' : '#12202f'
        ctx.globalAlpha = Math.abs(delta)
        ctx.fillRect(x * 8, z * 8, 8, 8)
      }
      ctx.globalAlpha = 1
    }
  ctx.strokeStyle = '#fff2'
  for (let i = 0; i < N; i += 16) {
    ctx.strokeRect(i * 8, 0, 128, 1280)
    ctx.strokeRect(0, i * 8, 1280, 128)
  }
  return canvas
}
export function showMap(g) {
  modal(
    'Auralis',
    '<div class="atlas"><div class="mapbox"><canvas id="atlas"></canvas><div class="tools">' +
      btn('zoomIn', '', 'plus') +
      btn('zoomOut', '', 'minus') +
      btn('locate', '', 'locate-fixed') +
      '</div></div><aside><div class="tag">Dünya haritası</div><div id="where"></div><p>Yeşil çember üssün güvenli sınırıdır. Hedef seçmek için haritaya dokun.</p><div id="pois" class="stack"></div></aside></div>',
    { tag: 'Keşif defteri', wide: true },
  )
  const canvas = $('#atlas'),
    c = canvas.getContext('2d'),
    base = relief(g.w)
  const p = g.p
  let x = 80,
    z = 80,
    zoom = 1,
    start
  const spots = () => [
    ...landmarks.map(([n, a, b], i) => [n, a, b, '#ffce67', i === 0 ? '⌂' : '◆']),
    ...caves.map(([a, b]) => ['Mağara', a, b, '#7bffff', '▲']),
    ...people.map(([n, a, b]) => [n, a, b, '#ffdd8e', '!']),
    ...g.enemies.filter((e) => e.kind >= 2).map((e) => [mobs[e.kind], e.x, e.z, '#ff797c', '☠']),
    ...Array.from(g.others.values(), (a) => [a.name, a.x, a.z, '#72ffc0', '●']),
  ]
  canvas.width = canvas.height = 1200
  function draw() {
    const s = (1200 * zoom) / 160,
      L = (a) => 600 + (a - x) * s,
      U = (b) => 600 + (b - z) * s
    c.fillStyle = '#081524'
    c.fillRect(0, 0, 1200, 1200)
    c.drawImage(base, L(0), U(0), 1200 * zoom, 1200 * zoom)
    c.save()
    c.beginPath()
    c.arc(L(landmarks[0][1]), U(landmarks[0][2]), s * baseRadius, 0, Math.PI * 2)
    c.fillStyle = '#75ffb135'
    c.fill()
    c.strokeStyle = '#adffcf'
    c.lineWidth = 4
    c.setLineDash([10, 6])
    c.stroke()
    c.restore()
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.lineJoin = 'round'
    function label(txt, a, b, color, size = 30) {
      c.font = '800 ' + size + 'px Manrope,sans-serif'
      c.strokeStyle = '#0c2133dd'
      c.lineWidth = 7
      c.strokeText(txt, a, b)
      c.fillStyle = color
      c.fillText(txt, a, b)
    }
    for (let [name, a, b] of [
      ['KIRAĞI ZİRVELERİ', 120, 17],
      ['YAĞMUR ORMANI', 30, 137],
      ['KEHRİBAR ÇÖLÜ', 128, 149],
      ['GÜNEŞ OVASI', 50, 64],
    ])
      label(name, L(a), U(b), '#fff5ce', 33)
    for (let [name, a, b, color, mark] of spots()) {
      if (zoom < 1.6 && mark === '!') continue
      label(mark, L(a), U(b), color, 47)
      if (mark !== '▲' || zoom > 1.6) label(name, L(a), U(b) + 40, color)
    }
    if (g.pin) {
      const [a, b] = g.pin
      c.beginPath()
      c.setLineDash([14, 11])
      c.moveTo(L(p.x), U(p.z))
      c.lineTo(L(a), U(b))
      c.strokeStyle = '#fff2b3'
      c.lineWidth = 4
      c.stroke()
      c.setLineDash([])
      label('✦', L(a), U(b), '#ffffff', 70)
    }
    c.save()
    c.translate(L(p.x), U(p.z))
    c.rotate(-p.yaw)
    c.beginPath()
    c.moveTo(0, -30)
    c.lineTo(22, 25)
    c.lineTo(0, 14)
    c.lineTo(-22, 25)
    c.closePath()
    c.fillStyle = '#54f5ff'
    c.strokeStyle = '#05243c'
    c.stroke()
    c.fill()
    c.restore()
    label('↑ K', 1140, 58, '#fff', 38)
    $('#where').textContent =
      'X ' +
      (p.x | 0) +
      '  •  Y ' +
      (p.y | 0) +
      '  •  Z ' +
      (p.z | 0) +
      (g.pin ? '   ✦ ' + Math.round(dist(p.x, p.z, ...g.pin)) + ' m' : '')
  }
  function center(a, b) {
    x = clamp(a, 80 / zoom, N - 80 / zoom)
    z = clamp(b, 80 / zoom, N - 80 / zoom)
    draw()
  }
  g.atlas = (a) => {
    if (a === 'locate') {
      zoom = 2
      center(p.x, p.z)
    } else {
      zoom = clamp(zoom * (a === 'zoomIn' ? 1.5 : 1 / 1.5), 1, 5)
      center(x, z)
    }
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    g.atlas(e.deltaY < 0 ? 'zoomIn' : 'zoomOut')
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    start = [e.clientX, e.clientY, x, z]
  }
  canvas.onpointermove = (e) => {
    if (!start) return
    let d = 160 / (zoom * canvas.clientWidth)
    center(start[2] - (e.clientX - start[0]) * d, start[3] - (e.clientY - start[1]) * d)
  }
  canvas.onpointerup = (e) => {
    if (start && dist(start[0], start[1], e.clientX, e.clientY) < 6) {
      const r = canvas.getBoundingClientRect()
      g.pin = [
        x + (((e.clientX - r.left) / r.width - 0.5) * 160) / zoom,
        z + (((e.clientY - r.top) / r.height - 0.5) * 160) / zoom,
      ]
    }
    start = null
    draw()
  }
  for (const [n, a, b, col, m] of spots()) {
    const el = document.createElement('button')
    el.innerHTML =
      '<b style="color:' +
      col +
      '">' +
      m +
      '</b>' +
      n +
      ' <small>' +
      Math.round(dist(a, b, p.x, p.z)) +
      ' m</small>'
    el.onclick = () => {
      g.pin = [a, b]
      zoom = 2
      center(a, b)
    }
    $('#pois').append(el)
  }
  draw()
  const handle = setInterval(draw, 300)
  cleanup(() => {
    g.atlas = null
    clearInterval(handle)
  })
}
