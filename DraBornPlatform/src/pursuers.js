import * as T from 'three'
import { blocks, group, glow } from './models'

const sides = [-1, 1],
  ink = 0x150f33,
  ivory = 0xffedbf,
  gold = 0xffb715,
  cyan = 0x23ffff
function point(g, x, y, z, r, h, c, angle = 0) {
  const q = new T.Mesh(
    new T.ConeGeometry(r, h, 5),
    new T.MeshStandardMaterial({ color: c, flatShading: true })
  )
  q.position.set(x, y, z)
  q.rotation.z = angle
  g.add(q)
}
function mask(g, x, y, z, color, tilt = 0.32, size = 1) {
  const b = blocks(g, true),
    light = blocks(g, true, false)
  for (const d of sides) {
    b(d * x, y, z, 1.68 * size, 1.16 * size, 0.4, ink, d * tilt)
    light(d * x, y, z + 0.245, 1.25 * size, 0.62 * size, 0.13, color, d * tilt)
    light(d * (x - 0.18 * size), y, z + 0.339, 0.26 * size, 0.57 * size, 0.12, ivory, d * tilt)
    glow(g, color, d * x, y, z + 0.43, 2.45 * size, 0.72)
  }
  b.bake(false)
  light.bake(false)
}
function dragon(root) {
  const g = group(root),
    head = blocks(g, true),
    green = 0x00a887,
    sea = 0x034966
  head(0, 0.5, 0.32, 4.7, 3.82, 3.93, sea)
  head(0, 0.96, 1.01, 4.88, 2.11, 3.04, green)
  head(0, -0.86, 2.01, 3.49, 1.37, 3.3, green)
  head(0, -1.44, 2.47, 3.53, 0.28, 2.46, ivory)
  head(0, -1.85, 1.72, 3.31, 0.95, 2.94, ink)
  head(0, 1.71, 2.53, 0.83, 0.83, 0.27, gold, 0.78)
  head(0, 1.71, 2.73, 0.54, 0.54, 0.17, cyan, 0.78)
  const jaw = group(g, 0, -2.34, 1.14),
    lower = blocks(jaw, true)
  lower(0, 0, 1.08, 3.28, 0.52, 2.7, 0x17c49a)
  lower(0, -0.24, 1.08, 2.54, 0.28, 2.45, ivory)
  lower.bake(false)
  mask(g, 1.18, 0.64, 2.56, 0xff5720, 0.38, 1.18)
  const fins = []
  for (const d of sides) {
    head(d * 0.91, -0.72, 3.69, 0.52, 0.31, 0.18, ink, -d * 0.14)
    head(d * 1.31, 1.38, 2.78, 2.53, 0.48, 0.46, gold, d * 0.47)
    head(d * 2.44, -0.54, 2.17, 1.33, 0.45, 0.61, ivory, d * 0.61)
    for (let i = 0; i < 4; i++) {
      head(d * (2.52 + i * 0.42), 0.92 - i * 0.62, 0, 2.16, 0.56, 1.58, i % 2 ? 0x27ecbe : 0x006d84, d * 0.56)
      head(d * (1.5 + i * 0.36), -0.95 - i * 0.23, 3.17, 0.69, 0.135, 0.128, gold, -d * 0.59)
    }
    point(g, d * 1.85, 3.12, 0, 0.58, 3.21, gold, -d * 0.49)
    point(g, d * 2.08, 3.12, 0.19, 0.36, 1.5, ivory, -d * 1.14)
    point(g, d * 1.23, -1.86, 3.48, 0.31, 0.9, ivory, Math.PI)
    point(jaw, d * 0.84, 0.41, 2.11, 0.22, 0.67, ivory)
    const wing = group(g, d * 2, 0.6, -0.9),
      w = blocks(wing)
    for (let j = 0; j < 6; j++) {
      const h = 3.45 - 0.38 * j
      w(d * (0.57 + j * 0.83), 0.48 * j - h / 2, 0, 0.93, h, 0.44, j % 2 ? 0x04cfad : 0x0ba1a4)
      w(d * (0.57 + j * 0.83), 0.48 * j, 0, 0.99, 0.35, 0.67, gold, d * 0.51)
    }
    w.bake(false)
    fins.push([d, wing])
  }
  head.bake(false)
  return (t, rush) => {
    jaw.rotation.x = 0.13 + 0.21 * Math.sin(t * 5) + (rush ? 0.42 : 0)
    g.rotation.y = 0.17 * Math.sin(t * 2)
    for (const [d, w] of fins) w.rotation.z = d * (0.02 + 0.47 * Math.sin(t * 4.8))
  }
}
function jelly(root) {
  const g = group(root),
    b = blocks(g, true)
  for (let j = 0; j < 6; j++) {
    const w = 5.7 - Math.abs(j - 2) * 0.73
    b(0, j * 0.83 - 2, 0, w, 0.97, w * 0.73, j === 0 ? 0xb61667 : 0xf83895)
  }
  for (let i = 0; i < 5; i++) b((i - 2) * 1.11, -2.12, 0.92, 1.22, 0.81 + (i % 2) * 0.48, 2.44, 0xed2378)
  b(0, -0.97, 2.16, 2.63, 0.67, 0.38, ink)
  for (const d of sides) {
    b(d * 1.28, 1.18, 1.82, 0.74, 0.32, 0.29, 0xffc5dc, d * 0.27)
    b(d * 1.91, -0.65, 2.05, 0.62, 0.19, 0.15, 0xff8baf)
    point(g, d * 0.84, -0.94, 2.4, 0.29, 0.58, ivory, Math.PI)
  }
  mask(g, 1.03, 0.24, 2.13, 0xffe829, 0.28, 1.03)
  const crown = group(g, 0, 2.43, 0),
    c = blocks(crown, true)
  c(0, 0.05, 0, 3.8, 0.75, 2.9, gold)
  c(0, 0.09, 1.46, 0.6, 0.6, 0.27, cyan, 0.785)
  for (let i = -1; i < 2; i++) {
    point(crown, i * 1.48, 0.94, 0.71, 0.72, i ? 1.48 : 2, gold, -i * 0.28)
    c(i * 1.66, i ? 1.55 : 1.94, 0.71, 0.42, 0.42, 0.41, 0xfa435d, 0.786)
  }
  c.bake(false)
  b.bake(false)
  const candy = group(root),
    l = blocks(candy, true)
  for (let j = 0; j < 8; j++) {
    const a = (Math.PI * j) / 4
    l(4.27 * Math.cos(a), 2.78 * Math.sin(a), Math.sin(a * 2), 0.84, 0.84, 0.84, j % 2 ? cyan : gold, a, 0.53)
  }
  l.bake(false)
  return (t) => {
    const wave = Math.sin(t * 4.1)
    g.scale.set(1 - 0.119 * wave, 1 + 0.16 * wave, 1)
    g.position.y = 0.52 * wave
    crown.rotation.z = 0.17 + 0.18 * Math.sin(3 * t)
    candy.rotation.z = t * 0.64
  }
}
function kraken(root) {
  const g = group(root),
    b = blocks(g, true)
  for (let i = 0; i < 6; i++) {
    const w = 5.43 - 0.35 * (i - 2.3) ** 2
    b(0, i * 0.81 - 1.49, 0, w, 0.98, w * 0.78, i < 2 ? 0x4d187d : 0x8437cc)
  }
  b(0, -1.15, 1.96, 2.66, 1.32, 0.51, ink, 0.02)
  for (const d of sides) {
    b(d * 1.42, 1.1, 2.03, 2.89, 0.49, 0.49, 0x431067, d * 0.44)
    for (let j = 0; j < 3; j++)
      b(d * (0.54 + j * 0.51), 2.13 + 0.42 * Math.sin(j), 1.45, 0.32, 0.32, 0.29, cyan, 0.73)
  }
  for (let i = -2; i <= 2; i++) point(g, i * 0.52, -0.95, 2.22, 0.26, 0.79, ivory, Math.PI)
  b.bake(false)
  mask(g, 1.24, 0.35, 2.04, 0x1affef, 0.36, 1.23)
  const arms = []
  for (let i = 0; i < 8; i++) {
    const d = i < 4 ? -1 : 1,
      k = i % 4
    const pivot = group(g, d * (0.43 + 0.44 * k), -1.69 + 0.36 * k, -0.42 + 0.46 * k)
    const arm = blocks(pivot, true)
    let x = 0,
      y = 0
    for (let j = 0; j < 9; j++) {
      const a = 0.38 * k + 0.18 + j * (0.14 + k * 0.022)
      const size = 0.89 - j * 0.071
      x += d * Math.sin(a) * 0.58
      y -= Math.cos(a) * 0.58
      arm(x, y, 0, size, 0.81, size, j % 2 ? 0x6730be : 0x8224c9, d * a)
      arm(x, y, size * 0.55, size * 0.43, size * 0.43, 0.17, j % 3 ? 0xff57b4 : 0x51ffe6, 0.78)
    }
    arm.bake(false)
    arms.push([pivot, d, k])
  }
  return (t) => {
    g.rotation.y = 0.14 * Math.sin(t * 1.7)
    for (const [p, d, k] of arms) p.rotation.z = d * (0.51 * Math.sin(t * 3 + k) + 0.16)
  }
}
function scorpion(root) {
  const shell = group(root),
    b = blocks(shell, true)
  const copper = 0xc06319
  b(0, -0.26, 0, 4.84, 2.89, 4.52, copper)
  b(0, 0.49, 0.27, 4.26, 2.2, 4.36, gold)
  b(0, 0.87, 2.45, 1.02, 1.02, 0.25, 0x206e85, 0.79)
  b(0, 0.87, 2.65, 0.6, 0.6, 0.12, cyan, 0.79)
  mask(shell, 1.12, -0.07, 2.45, 0x00d7f6, 0.26, 1.09)
  const claws = []
  for (const d of sides) {
    for (let i = 0; i < 3; i++) {
      b(d * (2.91 + 0.47 * i), -1.11, -i, 2.66, 0.48, 0.76, i % 2 ? gold : copper, d * 0.6)
      point(shell, d * (4.31 + i * 0.49), -1.73, -i, 0.48, 3.1, 0x723149, Math.PI + d * 0.36)
    }
    point(shell, 0.66 * d, -1.31, 2.42, 0.44, 1.62, ivory, Math.PI - d * 0.43)
    const pivot = group(shell, d * 2.5, -0.89, 1.39),
      q = blocks(pivot, true)
    q(d * 1.18, 0.07, 0.3, 2.65, 1.01, 1.3, 0x682942, d * 0.27)
    q(d * 2.3, 0.95, 1.07, 2.15, 1.92, 1.61, 0xf07817)
    q(d * 2.3, 0.95, 1.93, 1.1, 1.1, 0.14, gold, 0.74)
    for (const j of sides) {
      q(d * (2.36 + 0.83 * j), 2.06, 1.02, 0.7, 1.44, 1.37, gold, -j * d * 0.16)
      point(pivot, d * (2.36 + j * 0.63), 3, 1.03, 0.48, 1.42, 0xf86b22, j * d * 0.61)
    }
    q.bake(false)
    claws.push([pivot, d])
  }
  b.bake(false)
  const tail = group(shell, 0, 0, -2.1),
    q = blocks(tail, true)
  for (let i = 0; i < 9; i++) {
    const a = i * 0.4
    q(0, 2.18 - 2.29 * Math.cos(a), 2.12 * Math.sin(-a), 1.26, 1.08, 1.29, i % 2 ? gold : copper, 0, 0, a)
  }
  q(0, 4.31, 1.17, 1.07, 0.96, 1.91, 0x9c3d26)
  point(tail, 0, 3.29, 1.94, 0.59, 1.86, cyan, Math.PI)
  q.bake(false)
  return (t, rush) => {
    tail.rotation.z = 0.68 * Math.sin(t * 1.9)
    tail.rotation.x = rush ? 0.61 : 0.29
    for (const [p, d] of claws) p.rotation.z = d * (Math.sin(t * 4) * 0.26 + (rush ? 0.42 : -0.29))
  }
}
function train(root) {
  const g = group(root),
    b = blocks(g, true),
    lit = blocks(g, false, false),
    wheels = []
  b(0, 0.12, -2.11, 5.77, 4.91, 9.32, 0x191745)
  b(0, 0.28, 2.56, 6.22, 3.34, 1.03, 0x284497)
  b(0, 0.57, 3.09, 5.69, 2.55, 0.43, 0x090a27)
  b(0, 2.16, 2.58, 5.42, 0.58, 1.48, 0x787fd8)
  lit(0, 2.1, 3.39, 4.15, 0.13, 0.14, cyan)
  mask(g, 1.38, 0.69, 3.32, 0xff1454, 0.28, 1.49)
  for (let i = -4; i <= 4; i++) {
    const x = 0.62 * i
    b(x, -1.77, 3.1 - Math.abs(i) * 0.11, 0.56, 1.51, 0.63, 0x4b6bbc, i * 0.12)
    lit(x, -1.38, 3.48 - Math.abs(i) * 0.11, 0.25, 1.26, 0.19, i % 2 ? 0xfc20cb : cyan, i * 0.12)
  }
  for (const d of sides) {
    b(2.87 * d, 1.52, 0.8, 0.58, 4.44, 1.21, 0xc425b8, -d * 0.23)
    lit(3 * d, 1.52, 1.47, 0.21, 4.2, 0.14, cyan, -d * 0.23)
    b(d * 1.24, 3.26, 0, 0.19, 2, 0.42, 0x5492ff, -d * 0.78)
    lit(0, 3.96, 0, 4.46, 0.18, 0.4, cyan)
    const wheel = group(g, d * 3.93, -0.71, 1)
    const q = blocks(wheel, true)
    q(0, 0, -1.1, 2.26, 2.26, 5.92, 0x391679)
    q(0, 0, 2, 0.81, 0.81, 0.58, cyan)
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4
      q(0.87 * Math.cos(a), 0.87 * Math.sin(a), 2, 0.37, 0.62, 0.54, j % 2 ? 0xff21bd : cyan, a)
    }
    q.bake(false)
    glow(wheel, cyan, 0, 0, 2.57, 2.36, 0.75)
    wheels.push([wheel, d])
  }
  b.bake(false)
  lit.bake(false)
  return (t) => {
    for (const [w, d] of wheels) w.rotation.z = d * t * 4.8
    g.rotation.z = 0.11 * Math.sin(t * 3)
  }
}
function queen(root) {
  const g = group(root),
    b = blocks(g, true),
    wings = []
  for (let j = 0; j < 6; j++) {
    const w = 4.42 - 0.21 * (j - 2) ** 2
    b(0, 0.76 - j * 0.52, -0.5 - j * 0.88, w, w, 0.99, j % 2 ? gold : ink)
  }
  b(0, 0.28, 1.74, 4.41, 3.66, 2.37, gold)
  b(0, -0.44, 2.76, 3.95, 1.74, 0.73, ink)
  mask(g, 1.38, 0.34, 3.02, 0xff2b79, 0.41, 1.14)
  for (let j = -1; j <= 1; j++) {
    b(j * 1.12, 2.55, 1.77, 0.88, 1.28, 1.19, 0xff8022, -0.19 * j)
    b(j * 1.17, 3.11, 1.76, 0.72, 0.72, 0.72, 0xff2373, 0.78)
  }
  b(0, 2.22, 2.11, 3.58, 0.44, 1.43, gold)
  for (const d of sides) {
    point(g, d * 0.74, -1.41, 3.08, 0.49, 1.54, ivory, Math.PI - d * 0.72)
    b(d * 2.31, 2.18, 1.37, 0.21, 2.42, 0.22, ink, -d * 0.46)
    b(d * 2.88, 3.29, 1.37, 0.54, 0.54, 0.54, 0xffc828, 0.79)
    for (let i = 0; i < 2; i++) {
      const pivot = group(g, 1.72 * d, 0.12, -i * 0.93)
      const q = blocks(pivot, true)
      for (let j = 0; j < 5; j++) {
        const h = 1.33 + 0.88 * Math.sin(j * 0.73)
        q(d * (0.48 + j * 0.9), 0, 0, 0.98, h, 0.26, 0x99eaff)
        q(d * (0.48 + j * 0.9), h / 2, 0, 1, 0.18, 0.31, 0x4087bf)
        q(d * (0.51 + j * 0.9), 0, 0.14, 0.95, 0.09, 0.05, ivory)
      }
      q.bake(false)
      wings.push([pivot, d, i])
    }
    for (let j = 0; j < 3; j++) {
      b(d * 2.32, -1.76, -j, 1.72, 0.36, 0.46, ink, -d * 0.87)
      b(d * 3.07, -2.86, -j, 0.43, 1.74, 0.51, gold, d * 0.35)
    }
  }
  b.bake(false)
  return (t, rush) => {
    for (const [w, d, i] of wings)
      w.rotation.z = d * ((i ? -0.35 : 0.59) + 0.44 * Math.sin(t * (rush ? 22 : 15) + i))
  }
}
export const pursuers = { dragon, jelly, kraken, scorpion, train, queen }
