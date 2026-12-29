import { controls } from './controls.js'
import * as T from 'three'
import { levels, fmt, offset, heightAt } from './levels'
import { effect, play } from './audio'
import { hero, release } from './models'
import { scenery } from './scenery'
import { monster } from './monster'
import { simulation } from './physics'

const $ = (s) => document.querySelector(s)
function nametag(text, root) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 100
  const g = c.getContext('2d')
  g.fillStyle = '#082456d9'
  g.beginPath()
  g.roundRect(3, 2, 506, 93, 38)
  g.fill()
  g.fillStyle = 'white'
  g.font = 'bold 52px sans-serif'
  g.textAlign = 'center'
  g.fillText(text, 256, 65, 464)
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  const label = new T.Sprite(new T.SpriteMaterial({ map, depthWrite: false }))
  label.scale.set(2.4, 0.47, 1)
  label.position.y = 2.86
  root.add(label)
}
function dust(scene, trail) {
  const palettes = [
    [0xfffff8, 0xf4fcff],
    [0xff365f, 0x5cf942, 0xffff36, 0x17ddff, 0xfc70ec],
    [0xff9815, 0xffe444],
    [0x16ffd5, 0x3c96ff, 0xbf78ff]
  ]
  const colors = palettes[trail],
    n = 72
  const pool = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshBasicMaterial(), n)
  pool.frustumCulled = false
  scene.add(pool)
  const obj = new T.Object3D(),
    data = Array.from({ length: n }, () => ({ life: 0 }))
  let idx = 0
  function burst(p, count, glow = false) {
    for (let k = 0; k < count; k++) {
      const i = idx++ % n
      data[i] = {
        life: 0.36 + Math.random() * 0.28,
        x: p.x + (Math.random() - 0.5) * 0.48,
        y: p.y + 0.12,
        z: -p.s,
        dx: (Math.random() - 0.5) * 3,
        dy: Math.random() * 4,
        dz: (Math.random() - 0.5) * 3
      }
      pool.setColorAt(i, new T.Color(glow ? 0xff6eff : colors[i % colors.length]))
    }
    pool.instanceColor.needsUpdate = true
  }
  function animate(dt) {
    data.forEach((v, i) => {
      v.life -= dt
      if (v.life > 0) {
        v.x += dt * v.dx
        v.y += dt * v.dy
        v.dy -= dt * 9
        v.z += dt * v.dz
        obj.position.set(v.x, v.y, v.z)
        obj.rotation.set(i, v.life * 6, i)
        obj.scale.setScalar(v.life * 0.22)
      } else obj.scale.setScalar(0)
      obj.updateMatrix()
      pool.setMatrixAt(i, obj.matrix)
    })
    pool.instanceMatrix.needsUpdate = true
  }
  return { animate, burst }
}
let renderer
export function createGame({ level, skin, trail, net, finish, pause, toast }) {
  const theme = levels[level],
    controller = new AbortController(),
    { signal } = controller
  const high =
    localStorage.dbpQuality === 'high' ||
    (localStorage.dbpQuality !== 'eco' && (navigator.hardwareConcurrency || 4) >= 6)
  renderer ??= new T.WebGLRenderer({
    canvas: $('#game'),
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance'
  })
  renderer.shadowMap.enabled = high
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(59, 1, 0.06, 235)
  const resize = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, high ? 1.8 : 1.15))
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = innerWidth / innerHeight
    camera.fov = camera.aspect < 1 ? 71 : 58
    camera.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize, { signal })
  const hint = $('#hint'),
    danger = $('#danger'),
    clock = $('#time'),
    score = $('#gems'),
    room = $('.room'),
    meter = $('.track i')
  let paused = false,
    last = 0,
    acc = 0,
    send = 0,
    trailTime = 0,
    hintTime = 0,
    camY = 0,
    camX = 0,
    simTime = 0,
    wasOnline = net?.online
  const setHint = (message, seconds = 3) => {
    hint.textContent = message
    hint.style.opacity = 1
    hintTime = seconds
  }
  const particles = dust(scene, trail)
  const state = simulation(level, (type) => {
    if (type === 'win') {
      paused = true
      finish(state)
      return
    }
    if (type === 'boss') {
      setHint(theme.boss + ' • Kaç!', state.cinema ? 1.44 : 0)
      play('eclipse')
      effect('roar')
      return
    }
    if (type === 'shield' || type === 'guard') {
      particles.burst(p, 30, true)
      effect('flag')
      toast(type === 'shield' ? 'Bal kalkanı hazır!' : 'Kalkan saldırıyı durdurdu!')
      return
    }
    effect(type)
    if (type === 'jump' || type === 'spring') particles.burst(p, 9)
    if (type === 'gem') particles.burst(p, 21, true)
    if (type === 'flag') {
      particles.burst(p, 35)
      setHint('Kontrol noktası!', 1.45)
    }
    if (type === 'fall') {
      setHint('Yeniden dene!', 1.1)
      camY = p.y
      camX = p.x
    }
  })
  const { path, p } = state
  const input = controls(signal, () => paused, state.respawn)
  const world = scenery(scene, level, path, high),
    drawBoss = theme.boss && monster(scene, level)
  const model = hero(scene, skin)
  const shield = new T.Mesh(
    new T.IcosahedronGeometry(1.23, 1),
    new T.MeshBasicMaterial({
      color: 0x86ffff,
      transparent: true,
      opacity: 0.32,
      wireframe: true,
      depthWrite: false
    })
  )
  shield.position.y = 1.1
  model.root.add(shield)
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.49, 28),
    new T.MeshBasicMaterial({ color: 0x162447, transparent: true, opacity: 0.31, depthWrite: false })
  )
  shadow.rotation.x = -Math.PI / 2
  scene.add(shadow)
  const peers = new Map()
  const total = path.filter((v) => v.gem).length
  $('#route-name').textContent = level + 1 + ' • ' + theme.name
  danger.hidden = true
  setHint(theme.hint, 4.5)
  function multiplayer(dt, ms) {
    if (wasOnline && !net.online) {
      wasOnline = false
      toast('Bağlantı kesildi. Tek başına devam edebilirsin.')
    }
    const txt = net?.online ? '⬡ ' + net.room + ' · ' + (1 + net.peers.size) + '/5' : 'Tek başına'
    if (room.textContent !== txt) room.textContent = txt
    if (!net) return
    if (ms - send > 90) {
      send = ms
      net.send([p.x, p.y, p.s, p.angle, p.move, p.air].map((v) => +v.toFixed(3)))
    }
    for (const [id, ghost] of peers)
      if (!net.peers.has(id)) {
        scene.remove(ghost.root)
        release(ghost.root)
        peers.delete(id)
      }
    for (const [id, friend] of net.peers) {
      if (!friend.pos) continue
      let ghost = peers.get(id)
      const [x, y, s, angle, move, air] = friend.pos
      if (!ghost) {
        ghost = hero(scene, friend.skin)
        peers.set(id, ghost)
        nametag(friend.name, ghost.root)
        ghost.root.position.set(x, y, -s)
      }
      const g = ghost.root,
        step = Math.min(1, dt * 11)
      g.position.lerp(new T.Vector3(x, y, -s), step)
      const d = angle - g.rotation.y
      g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * step
      ghost.pose(ms * 0.001, move, air)
      const near = Math.hypot(p.x - x, p.s - s, p.y - y) < 0.9
      g.traverse((obj) => {
        if (obj.isInstancedMesh) {
          obj.material.transparent = near
          obj.material.opacity = near ? 0.28 : 1
        }
      })
    }
  }
  function frame(ms) {
    const dt = last ? Math.min(0.09, (ms - last) * 0.001) : 0.016
    last = ms
    const t = ((Date.now() + (net?.delta || 0)) % 86400000) * 0.001
    if (!paused) {
      simTime += dt
      acc += dt
      while (acc >= 1 / 120) {
        state.tick(1 / 120, input.read(), t - acc)
        acc -= 1 / 120
      }
      if (p.ground && p.move > 0.35 && simTime - trailTime > 0.052) {
        particles.burst(p, 2)
        trailTime = simTime
      }
      hintTime -= dt
      if (hintTime < 0) hint.style.opacity = 0
    }
    world.animate(t, camera, state.night, p.s)
    particles.animate(dt)
    model.root.position.set(p.x, p.y, -p.s)
    model.root.rotation.y = p.angle
    model.pose(simTime, p.move, p.air)
    shield.visible = state.shield
    shield.rotation.y = simTime * 1.5
    shadow.visible = false
    for (const b of path) {
      if (
        !b.fallen &&
        Math.abs(p.s - b.s) < b.d / 2 &&
        Math.abs(p.x - b.x - offset(b, t)) < b.w / 2 &&
        p.y >= heightAt(b, t) - 0.035
      ) {
        shadow.visible = true
        shadow.position.set(p.x, heightAt(b, t) + 0.12, -p.s)
        shadow.scale.setScalar(1 / (1 + 0.19 * (p.y - heightAt(b, t))))
      }
    }
    multiplayer(dt, ms)
    const ground = p.ground ? p.y : Math.min(p.y, camY + 1)
    camY += (ground - camY) * Math.min(1, dt * (p.ground ? 8 : 1.9))
    camX += (p.x - camX) * Math.min(1, dt * 7.7)
    const narrow = camera.aspect < 0.9
    camera.position.set(camX, camY + (narrow ? 6.2 : 4.52), -p.s + (narrow ? 6.63 : 6.03))
    camera.lookAt(camX * 0.86, camY + 0.85, -p.s - (narrow ? 3.82 : 4.48))
    clock.textContent = fmt(state.time)
    score.textContent = state.gems + '/' + total
    meter.style.width = Math.max(0, Math.min(100, (p.s / path.at(-1).s) * 100)) + '%'
    danger.hidden = !state.chase || state.cinema > 0
    if (state.cinema <= 0) renderer.render(scene, camera)
    if (state.chase) {
      danger.querySelector('span').textContent =
        (state.rush ? '⚡ ' : state.slow ? '❄ ' : '') +
        theme.boss +
        ' • ' +
        Math.max(0, Math.round(p.s - state.bossS - 4)) +
        ' m'
      danger.classList.toggle('rush', state.rush)
      drawBoss(renderer, t, p, state.bossS, state.cinema > 0, state.rush)
    }
  }
  renderer.setAnimationLoop(frame)
  return {
    net,
    respawn: state.respawn,
    pause(value) {
      paused = value
      input.reset()
    },
    dispose() {
      net?.close()
      controller.abort()
      renderer.setAnimationLoop(null)
      renderer.renderLists.dispose()
      release(scene)
      input.reset()
    }
  }
}
