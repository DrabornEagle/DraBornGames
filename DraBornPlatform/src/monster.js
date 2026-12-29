import { pursuers } from './pursuers.js'
import { levels } from './levels.js'
import * as T from 'three'
import { blocks, group, glow } from './models'

function spike(parent, x, y, z, length, width, color, up = false) {
  const m = new T.Mesh(
    new T.ConeGeometry(width, length, 4),
    new T.MeshStandardMaterial({ color, flatShading: true })
  )
  m.position.set(x, y, z)
  m.rotation.z = up ? 0 : Math.PI
  m.rotation.y = Math.PI * 0.25
  parent.add(m)
  return m
}
function moon(root) {
  const stone = blocks(root),
    fire = blocks(root, false, false)
  const colors = [0x68649d, 0x8e85bc, 0x7467a1, 0x5f548c, 0x9488bd]
  for (let x = -6; x <= 6; x++)
    for (let y = -6; y <= 6; y++) {
      const h = 6.55 ** 2 - x * x - y * y
      if (h <= 0) continue
      const z = Math.round(Math.sqrt(h)) * 0.63
      const c = colors[Math.abs(x * 13 + y * 23 + x * y * 41) % 5]
      stone(x * 0.63, y * 0.63, -0.28, 0.644, 0.644, z * 2, c)
    }
  for (const [x, y, z, r] of [
    [-0.74, 3, 2.62, 0.57],
    [2.62, 1.9, 2.59, 0.48],
    [-2.97, -0.67, 2.47, 0.59],
    [1.96, -2.53, 2.35, 0.53],
    [-2.23, 2.35, 2.3, 0.39],
    [0.54, 2.65, 3.03, 0.29]
  ]) {
    stone(x, y, z, 0.94 * r, 0.93 * r, 0.46, 0x3b3565)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      stone(x + r * Math.sin(a), y + r * Math.cos(a), z + 0.08, r * 0.71, r * 0.49, 0.544, 0x645886, -a)
    }
  }
  for (const d of [-1, 1]) {
    glow(root, 0xff1728, d * 1.3, 0.6, 4.5, 3, 0.82)
    stone(d * 1.44, 0.737, 3.65, 2.36, 1.21, 0.94, 0x28143d, d * 0.37)
    fire(d * 1.34, 0.664, 4.14, 1.63, 0.68, 0.15, 0xff142b, d * 0.37)
    fire(d * 1.06, 0.644, 4.24, 0.457, 0.55, 0.077, 0xffad52, d * 0.37)
    stone(d * 1.51, 1.463, 4, 2.95, 0.64, 0.74, 0x484075, d * 0.51)
    stone(d * 2.231, -0.693, 3.75, 1.46, 0.33, 0.855, 0x534277, d * 0.31)
  }
  stone(0, -1.43, 3.76, 4.85, 1.49, 0.64, 0x230c32)
  stone(0, -2.14, 3.55, 3.14, 0.62, 0.82, 0x341039)
  for (let i = -3; i <= 3; i++) {
    const y = Math.abs(i) * 0.095
    spike(root, i * 0.684, -1.21 + y, 4.245, i % 2 === 0 ? 1.29 : 0.91, 0.414, 0xfff2d2)
    if (Math.abs(i) < 3) spike(root, i * 0.754, -1.99, 4.27, 0.79, 0.392, 0xffdab8, true)
  }
  stone.bake(false)
  fire.bake(false)
  return () => {}
}
function vortex(root) {
  const core = blocks(root, true),
    hot = blocks(root, true, false)
  const tails = []
  for (let j = 0; j < 4; j++) {
    const ring = group(root),
      q = blocks(ring, true)
    for (let i = 0; i < 13; i++) {
      const a = (i * Math.PI * 2) / 13,
        r = 2.4 + j * 0.49
      q(
        Math.sin(a) * r,
        1.78 - j * 1.31,
        Math.cos(a) * r * 0.52,
        1.15,
        0.6 + 0.22 * Math.sin(i),
        1.04,
        i % 3 ? 0x392442 : 0xff5014,
        a,
        a * 0.7
      )
    }
    q.bake(false)
    tails.push(ring)
  }
  core(0, 0.57, 2.23, 5.06, 3.95, 2.94, 0x331537, 0.04)
  core(0, -1, 2.4, 3.33, 2.24, 2.45, 0x551d35)
  for (const d of [-1, 1]) {
    spike(root, 2.29 * d, 2.64, 2, 3, 0.7, 0xff6520, true).rotation.z = -d * 0.48
    core(d * 1.13, 0.889, 3.73, 2.37, 0.54, 0.43, 0x743545, d * 0.49)
    glow(root, 0xff5908, d * 1.2, 0.4, 4.37, 2.7, 0.75)
    hot(d * 1.28, 0.385, 3.79, 1.72, 0.47, 0.24, 0xff7021, d * 0.4)
    hot(d * 1.07, 0.358, 3.99, 0.67, 0.19, 0.15, 0xffdb6c, d * 0.4)
    for (let i = 0; i < 3; i++) spike(root, d * (0.35 + i * 0.65), -0.9, 3.85, 1, 0.39, 0xffc54c)
  }
  hot(0, 1.82, 3.71, 0.767, 0.767, 0.27, 0xff381a, 0.785)
  hot(0, -1.23, 3.62, 3.98, 0.67, 0.21, 0xff4618)
  core.bake(false)
  hot.bake(false)
  return (t) =>
    tails.forEach((o, i) => {
      o.rotation.y = t * (1.63 + i * 0.31)
      o.rotation.z = 0.26 * Math.sin(t * 3 + i)
    })
}
export function monster(scene, index) {
  const root = group(scene)
  const theme = levels[index]
  const build = { ...pursuers, vortex }[theme.enemy] ?? moon
  const update = build(root)
  root.rotation.y = Math.PI
  root.visible = false
  const light = new T.PointLight(index >= 6 ? theme.accent : 0xff2919, 64, 16, 2)
  light.position.set(0, 0.1, 6.52)
  root.add(light)
  const camera = new T.PerspectiveCamera(41, 2.6, 0.1, 320)
  function render(renderer, t, player, boss, cinema, rush) {
    root.position.set(
      player.x * 0.6 + Math.sin(t * 2) * 0.45,
      player.y + 4.9 + Math.sin(t * 2.4) * 0.3,
      -boss
    )
    root.rotation.z = Math.sin(t * 2) * 0.086
    update(t, rush)
    light.intensity = rush ? 130 : 64
    root.visible = true
    const rect = document.querySelector('#rear').getBoundingClientRect()
    const w = cinema ? innerWidth : rect.width,
      h = cinema ? innerHeight : rect.height
    const dist = Math.max(13.8, player.s - boss + (cinema ? 6 : 3))
    camera.aspect = w / h
    camera.fov = cinema ? Math.max(47, (2 * Math.atan(0.53 / camera.aspect) * 180) / Math.PI) : 39
    camera.position.set(
      root.position.x + (cinema ? 2.1 : 0),
      root.position.y - (cinema ? 2.3 : 0),
      -boss - dist
    )
    camera.lookAt(root.position)
    camera.updateProjectionMatrix()
    if (!cinema) {
      renderer.setScissorTest(true)
      renderer.setScissor(rect.x + 2, innerHeight - rect.bottom + 2, w - 4, h - 4)
      renderer.setViewport(rect.x + 2, innerHeight - rect.bottom + 2, w - 4, h - 4)
    }
    renderer.shadowMap.autoUpdate = false
    renderer.render(scene, camera)
    renderer.shadowMap.autoUpdate = true
    renderer.setScissorTest(false)
    renderer.setViewport(0, 0, innerWidth, innerHeight)
    root.visible = false
  }
  return render
}
