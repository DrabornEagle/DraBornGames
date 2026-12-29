import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { themes } from './worlds.js'
const shapes = {
  box: new T.BoxGeometry(),
  soft: new RoundedBoxGeometry(1, 1, 1, 2, 0.17),
  orb: new T.SphereGeometry(0.5, 16, 12),
  rock: new T.DodecahedronGeometry(0.54),
  low: new T.IcosahedronGeometry(0.55, 0),
  cone: new T.ConeGeometry(0.5, 1, 8),
  cylinder: new T.CylinderGeometry(0.5, 0.5, 1, 12),
  gem: new T.OctahedronGeometry(0.5),
  ring: new T.TorusGeometry(0.5, 0.038, 6, 36),
  fang: new T.ConeGeometry(0.5, 1, 5),
  isle: new T.CylinderGeometry(0.5, 0.28, 1, 8),
}
const palette = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 })
const luminous = new T.MeshBasicMaterial({ vertexColors: true })
const mat4 = new T.Matrix4(),
  norm = new T.Matrix3(),
  v = new T.Vector3(),
  color = new T.Color(),
  e = new T.Euler(),
  q = new T.Quaternion()
// Bake the decorative parts into a single vertex-coloured draw per moving piece.
export class Sculpt {
  constructor() {
    this.p = []
    this.n = []
    this.c = []
    this.i = []
  }
  add(type, c, x, y, z, w, h = w, d = w, rx = 0, ry = 0, rz = 0) {
    const g = shapes[type],
      a = g.attributes,
      start = this.p.length / 3
    mat4
      .makeRotationFromQuaternion(q.setFromEuler(e.set(rx, ry, rz)))
      .scale(v.set(w, h, d))
      .setPosition(x, y, z)
    norm.getNormalMatrix(mat4)
    color.set(c)
    for (let i = 0; i < a.position.count; i++) {
      v.fromBufferAttribute(a.position, i).applyMatrix4(mat4)
      this.p.push(v.x, v.y, v.z)
      v.fromBufferAttribute(a.normal, i).applyNormalMatrix(norm)
      this.n.push(v.x, v.y, v.z)
      this.c.push(color.r, color.g, color.b)
    }
    const count = g.index ? g.index.count : a.position.count
    for (let i = 0; i < count; i++) this.i.push(start + (g.index ? g.index.getX(i) : i))
    return this
  }
  mesh(parent, light = false) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3))
    g.setIndex(this.i)
    const m = new T.Mesh(g, light ? luminous : palette)
    m.castShadow = m.receiveShadow = !light
    if (parent) parent.add(m)
    return m
  }
}
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  parent?.add(g)
  g.position.set(x, y, z)
  return g
}
export function release(o) {
  o.removeFromParent()
  o.traverse((m) => {
    if (m.geometry) m.geometry.dispose()
    if (m.material && ![palette, luminous].includes(m.material)) m.material.dispose()
  })
}
export function rng(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}
const gold = 0xffb12c,
  night = 0x182443,
  ink = 0x111532,
  white = 0xfff2cd,
  brown = 0x68382c
export function character(id = 0, voxel = false) {
  const root = group(),
    body = group(root),
    face = group(body, 0, 1.29, 0.03),
    tail = group(body, 0, 0.56, -0.18),
    scarf = group(body, 0, 1, -0.19)
  const [fur, dark, tip, accent, coat] = [
    [0xff7119, 0xcc3914, white, 0x09dcf1, night],
    [0xebe5ff, 0x9e8ed8, 0xffc1ef, 0xff5496, 0x513694],
    [0x19b9bf, 0x1b588e, 0xffc949, 0xfcea68, 0x183c66],
  ][id]
  const fox = id === 0,
    bunny = id === 1
  const round = voxel ? 'box' : 'orb',
    soft = voxel ? 'box' : 'soft',
    point = voxel ? 'box' : 'cone'
  let b = new Sculpt()
  b.add(soft, coat, 0, 0.739, 0, 0.56, 0.59, 0.417).add(soft, brown, 0, 0.553, 0, 0.583, 0.113, 0.436)
  b.add('box', gold, 0, 0.554, 0.218, 0.15, 0.106, 0.033).add('box', gold, 0, 0.8, 0.21, 0.042, 0.32, 0.036)
  b.add(soft, accent, 0, 0.986, 0, 0.673, 0.2, 0.52, 0, 0, -0.087)
  b.add('box', gold, 0, 0.96, 0.271, 0.175, 0.175, 0.032, 0, 0, 0.785).add(
    'gem',
    0x30edff,
    0,
    0.96,
    0.298,
    0.167,
    0.175,
    0.101,
  )
  b.add(soft, brown, 0, 0.718, -0.225, 0.417, 0.38, 0.185)
    .add(soft, 0xbb6231, 0, 0.794, -0.313, 0.431, 0.16, 0.074)
    .add('box', gold, 0, 0.78, -0.36, 0.081, 0.088, 0.033)
  for (const s of [-1, 1]) b.add(soft, 0xb9602e, 0.258 * s, 0.568, 0, 0.17, 0.21, 0.242)
  b.mesh(body)
  const f = new Sculpt()
  f.add(round, fur, 0, 0.104, 0, 1.09, 0.89, 0.88)
  f.add(round, tip, 0, -0.05, 0.279, 0.754, 0.394, 0.494)
  f.add(round, ink, 0, 0.024, 0.523, 0.148, 0.095, 0.078)
  for (const s of [-1, 1]) {
    if (bunny) {
      f.add(round, dark, s * 0.257, 0.684, -0.056, 0.284, 0.813, 0.217, -0.1, 0, -s * 0.24)
      f.add(round, tip, s * 0.258, 0.69, 0.012, 0.206, 0.685, 0.133, -0.1, 0, -s * 0.24)
    } else if (fox) {
      f.add(point, ink, 0.39 * s, 0.502, -0.092, 0.457, 0.63, 0.375, -0.25, 0, -0.32 * s)
      f.add(point, fur, 0.363 * s, 0.453, -0.047, 0.439, 0.54, 0.36, -0.19, 0, -0.32 * s)
      f.add(point, 0xffb077, 0.374 * s, 0.46, 0.037, 0.269, 0.38, 0.25, -0.19, 0, -0.32 * s)
    } else {
      f.add(point, gold, 0.354 * s, 0.554, -0.144, 0.233, 0.585, 0.203, -0.55, 0, -0.28 * s)
      f.add('gem', dark, 0.471 * s, 0.22, -0.242, 0.33, 0.49, 0.49, -0.52, 0, -0.4 * s)
      f.add('gem', accent, s * 0.52, 0.22, -0.265, 0.122, 0.35, 0.323, -0.52, 0, -0.4 * s)
    }
    f.add(round, tip, s * 0.311, -0.041, 0.222, 0.46, 0.294, 0.36, 0, 0, 0.25 * s)
    f.add(point, tip, s * 0.475, -0.048, 0.161, 0.228, 0.312, 0.213, 0, 0, -1.17 * s)
    f.add(round, 0xfffbee, s * 0.223, 0.13, 0.366, 0.225, 0.292, 0.123, 0, 0.3 * s, -0.13 * s)
    f.add(round, ink, s * 0.216, 0.137, 0.411, 0.181, 0.273, 0.112, 0, 0.3 * s, -0.13 * s)
    f.add(round, bunny ? 0x9644db : 0x079da5, s * 0.21, 0.127, 0.438, 0.143, 0.201, 0.091, 0, 0.3 * s)
    f.add(round, ink, s * 0.207, 0.151, 0.463, 0.083, 0.16, 0.059)
    f.add(round, 0xffffff, s * 0.206 - 0.024, 0.203, 0.495, 0.056, 0.064, 0.03)
    f.add(soft, dark, s * 0.222, 0.285, 0.369, 0.263, 0.057, 0.064, 0, 0.32 * s, 0.34 * s)
    f.add('box', brown, s * 0.055, -0.065, 0.517, 0.112, 0.016, 0.018, 0, 0, 0.16 * s)
  }
  for (let i = -1; i <= 1; i++)
    f.add(point, i === 0 ? tip : fur, i * 0.115, 0.459, 0.135, 0.222, 0.336, 0.288, -0.35, 0, -0.76)
  f.mesh(face)
  const limbs = []
  for (const s of [-1, 1]) {
    const arm = group(body, 0.341 * s, 0.897, 0),
      leg = group(body, 0.151 * s, 0.51, 0)
    arm.rotation.z = 0.16 * s
    new Sculpt()
      .add(soft, coat, 0, -0.105, 0, 0.224, 0.33, 0.25)
      .add(soft, gold, 0, -0.235, 0, 0.239, 0.084, 0.251)
      .add(soft, brown, 0, -0.345, 0.041, 0.214, 0.23, 0.242)
      .add(soft, fur, 0, -0.41, 0.1, 0.203, 0.148, 0.17)
      .mesh(arm)
    new Sculpt()
      .add(soft, night, 0, -0.151, 0, 0.214, 0.29, 0.23)
      .add(soft, brown, 0, -0.336, 0.047, 0.255, 0.277, 0.341)
      .add(soft, 0xc25b2c, 0, -0.38, 0.117, 0.277, 0.177, 0.34)
      .add('box', ink, 0, -0.471, 0.059, 0.28, 0.08, 0.421)
      .add('box', gold, 0, -0.281, 0.211, 0.192, 0.065, 0.037)
      .mesh(leg)
    limbs.push(arm, leg)
  }
  let a = new Sculpt()
  if (bunny) a.add(round, 0xffffff, 0, 0.037, -0.18, 0.346)
  else if (fox)
    a.add(round, dark, 0, 0.064, -0.222, 0.34, 0.36, 0.67, 0.27)
      .add(round, fur, 0, 0.223, -0.54, 0.445, 0.468, 0.721, 0.47)
      .add(point, white, 0, 0.405, -0.839, 0.407, 0.563, 0.463, -1.05)
  else
    for (let i = 0; i < 5; i++)
      a.add(round, fur, 0, i * i * 0.014, -0.21 - i * 0.175, 0.31 - i * 0.035, 0.32 - i * 0.023, 0.324).add(
        point,
        gold,
        0,
        0.192 + i * i * 0.013,
        -0.185 - i * 0.175,
        0.145,
        0.229,
        0.163,
        -0.28,
      )
  a.mesh(tail)
  new Sculpt()
    .add(soft, accent, 0.153, 0, -0.27, 0.222, 0.071, 0.648, -0.05, -0.32)
    .add(soft, accent, 0.264, -0.042, -0.764, 0.204, 0.052, 0.499, -0.23, -0.12)
    .add('box', gold, 0.284, -0.076, -0.91, 0.205, 0.061, 0.038, -0.23, -0.12)
    .mesh(scarf)
  root.animate = (t, speed, air = false) => {
    const run = Math.min(1, speed / 6),
      step = Math.sin(t * 15) * run
    body.position.y = 0.034 + Math.sin(3 * t) * 0.022 + Math.abs(step) * 0.071
    body.rotation.x = run * 0.145
    face.rotation.x = -0.1 * run + 0.031 * Math.sin(2.25 * t)
    face.rotation.y = Math.cos(2 * t) * 0.082 * (1 - run)
    tail.rotation.y = 0.36 * Math.sin(t * 5.1)
    tail.rotation.x = 0.12 * Math.sin(6 * t) - 0.16 * run
    scarf.rotation.y = 0.34 * Math.cos(t * 7)
    scarf.rotation.x = 0.17 * Math.sin(t * 11) - 0.17 + run * 0.2
    for (let j = 0; j < 4; j++)
      limbs[j].rotation.x = (j < 2 ? 1 : -1) * (j % 2 ? 1 : -1) * (air ? 0.77 : step * 0.88)
  }
  return root
}
export function boss(kind) {
  const g = group(),
    jaw = group(g, 0, -0.97, 0),
    a = new Sculpt(),
    b = new Sculpt(),
    glow = new Sculpt()
  const moon = kind === 'moon',
    sun = kind === 'sun'
  const skin = moon ? 0xafa9ca : sun ? 0xf0611e : 0x4d277d
  a.add(moon ? 'orb' : 'rock', skin, 0, 0, 0, 6.45, 6.67, 5.2)
  if (moon) {
    for (let i = 0; i < 12; i++) {
      const h = i * 2.4,
        r = 1.79 + (i % 3) * 0.35
      a.add(
        'rock',
        i % 2 ? 0x817a9f : 0x736991,
        Math.cos(h) * r,
        Math.sin(h) * r,
        1.69,
        0.47 + (i % 3) * 0.24,
        0.59,
        0.59,
      )
    }
  } else {
    for (let i = 0; i < 16; i++) {
      const r = (i * Math.PI) / 8
      a.add(
        'cone',
        i % 2 ? skin : sun ? 0xffd12a : 0xba59ff,
        -Math.sin(r) * 3.6,
        Math.cos(r) * 3.6,
        0,
        0.95,
        i % 2 ? 2.3 : 3.55,
        0.99,
        -0.28,
        0,
        r,
      )
    }
  }
  a.add('orb', 0x260f23, 0, -0.992, 2.252, 4.8, 2.106, 0.92)
  b.add('orb', 0x450e2b, 0, -0.39, 2.409, 4.1, 1.239, 0.498)
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.39,
      y = x * x * 0.11
    a.add(
      'fang',
      white,
      x,
      -0.74 + y,
      2.698 - y * 0.3,
      0.39,
      i % 2 ? 0.91 : 0.65,
      0.39,
      0,
      0,
      Math.PI + x * 0.11,
    )
    b.add(
      'fang',
      0xffd6a4,
      x,
      -0.52 + y,
      2.718 - y * 0.35,
      0.402,
      i % 2 ? 0.58 : 0.81,
      0.353,
      0,
      0,
      -x * 0.11,
    )
  }
  for (const s of [-1, 1]) {
    const c = moon ? 0xff0a20 : sun ? 0xffe723 : 0x47ffff
    a.add('orb', 0x180d26, 1.156 * s, 0.844, 2.277, 1.819, 1.008, 0.62, 0, 0.164 * s, 0.5 * s)
    glow
      .add('orb', c, 1.165 * s, 0.768, 2.545, 1.231, 0.649, 0.313, 0, 0.167 * s, 0.5 * s)
      .add('orb', 0xffffde, 1.18 * s, 0.764, 2.713, 0.153, 0.535, 0.082, 0, 0, 0.11 * s)
    a.add('rock', skin, 1.095 * s, 1.553, 2.319, 2.522, 0.685, 0.759, 0, 0.21 * s, 0.506 * s)
  }
  if (sun) {
    // An orbiting corona and a crown of molten obsidian.
    glow.add('ring', 0xffcf2f, 0, 0, -1, 9.6, 9.6, 8)
    for (let i = -2; i <= 2; i++) {
      const h = 2.61 - Math.abs(i) * 0.31
      a.add('gem', 0x361c40, i * 0.79, h, 1.18, 0.99, 2.82, 1.35, 0, 0, -0.2 * i)
      glow.add('gem', 0xffcf22, i * 0.79, h + 0.22, 1.92, 0.4, 1.03, 0.29, 0, 0, -0.2 * i)
    }
  } else if (!moon) {
    for (const side of [-1, 1]) {
      a.add('cone', 0x241637, side * 2.35, 2.54, -0.44, 1.76, 4.36, 1.67, -0.55, 0, -side * 0.53)
      glow.add('ring', 0x2cffff, side * 2.7, 3.22, -0.84, 1.45, 1.36, 1.45, 1.3, 0, -side * 0.51)
    }
  }
  a.mesh(g)
  glow.mesh(g, true)
  b.mesh(jaw)
  const tentacles = []
  const coils = []
  if (kind === 'wyrm')
    for (let n = 0; n < 16; n++) {
      const k = 1 - n * 0.049
      const coil = new Sculpt()
        .add('rock', n % 2 ? 0x382269 : 0x241747, 0, 0, 0, 4.5 * k, 4.5 * k, 3.8 * k)
        .add('cone', 0x9957cb, 0, 2.27 * k, 0, 1.094 * k, 2.39 * k, 1.57 * k, -0.64)
        .mesh(g)
      coils.push(coil)
    }
  if (sun)
    for (let j = 0; j < 5; j++) {
      const t = group(g)
      const s = new Sculpt()
      for (let k = 0; k < 11; k++)
        s.add(
          'rock',
          k % 2 ? skin : sun ? 0xffb32c : 0x37186b,
          2.1 + k * 0.57,
          -k * 0.17,
          -k * 0.11,
          1.43 - 0.088 * k,
        )
      s.mesh(t)
      tentacles.push(t)
    }
  g.animate = (t) => {
    coils.forEach((o, i) =>
      o.position.set(
        Math.sin(i * 0.46 - t * 2) * i * 0.66,
        Math.sin(i * 0.6 - t * 2.5) * 2.9,
        -2.25 - i * 1.316,
      ),
    )
    jaw.position.y = -0.933 + 0.22 * Math.sin(t * 8)
    g.rotation.z = 0.125 * Math.sin(t * 2.5)
    tentacles.forEach((o, i) => (o.rotation.z = i * 1.257 + t * 0.36 + 0.23 * Math.sin(t * 3 + i)))
  }
  return g
}
export const darkStyle = (s) => ['dusk', 'moon', 'neon', 'violet', 'ember'].includes(s)
export function terrain(t, i, parent) {
  const g = group(parent, t.x, t.y, t.z)
  const { width: w, depth: d, skin, kind } = t,
    p = themes[skin]
  const rand = rng(369 + i * 71)
  const voxel = ['pixel', 'voxel', 'brick'].includes(skin),
    clay = skin === 'clay',
    neon = skin === 'neon',
    ruins = skin === 'ruins'
  const tile = voxel || neon ? 'box' : 'soft',
    rock = voxel ? 'box' : clay ? 'orb' : 'rock'
  let a = new Sculpt(),
    l = new Sculpt()
  a.add(tile, p[3], 0, -1.14, 0, w - 0.24, 1.5, d - 0.32)
  a.add(tile, p[2], 0, -0.465, 0, w - 0.015, 0.62, d - 0.015)
  a.add(tile, kind === 'break' ? 0xfc7b55 : p[1], 0, -0.166, 0, w, 0.33, d)
  const bottom = rand() * 1.4
  if (!neon) {
    a.add(voxel ? 'box' : 'isle', p[4], 0, -1.86, 0, w - 0.6, 1.67 + bottom, d - 0.67)
    for (let j = 0; j < 13; j++) {
      const x = (rand() - 0.5) * (w - 0.96),
        z = (rand() - 0.5) * (d - 0.94),
        h = rand() * 2.45 + 0.62
      a.add(
        rock,
        j % 2 ? p[3] : p[4],
        x,
        -2.17,
        z,
        0.88 + rand() * 0.79,
        h * 1.5,
        1.01,
        0,
        voxel ? 0 : rand() * 0.72,
      )
    }
  }
  for (let s of [-1, 1]) {
    for (let j = 0; j < Math.floor(w / 0.5); j++) {
      let x = -w / 2 + 0.25 + j * 0.5,
        h = 0.12 + 0.36 * rand()
      if (!neon) a.add(tile, rand() > 0.38 ? p[2] : p[1], x, -0.214, s * (d * 0.5 - 0.052), 0.51, h, 0.191)
      if (!voxel && !neon && rand() < 0.4) {
        const len = rand() * 1.57 + 0.26
        a.add('box', p[2], x, -0.46 - len * 0.5, s * d * 0.5, 0.072, len, 0.082)
        for (let k = 0; k < 4; k++)
          a.add(
            'low',
            k % 2 ? p[2] : p[1],
            x + (k % 2 ? 0.085 : -0.085),
            -0.49 - (k * len) / 4,
            s * (d * 0.5 + 0.05),
            0.231,
            0.27,
            0.143,
          )
      }
    }
    if (neon) {
      l.add('box', p[5], 0, 0.012, s * (d / 2 - 0.04), w, 0.042, 0.082).add(
        'box',
        0xff458e,
        s * (w / 2 - 0.04),
        0.02,
        0,
        0.088,
        0.04,
        d,
      )
      for (let j = 1; j < d; j++) l.add('box', 0x1f94cc, 0, 0.01, j - d / 2, w, 0.01, 0.021)
      for (let j = 1; j < w; j++) l.add('box', 0x1f94cc, j - w / 2, 0.01, 0, 0.021, 0.01, d)
      l.add('box', p[5], 0, -0.75, s * (d / 2), w, 0.094, 0.075)
    }
  }
  if (voxel) {
    for (let j = 0; j < Math.floor(w * 2) * d; j++) {
      const x = rand() * (w - 0.3) - w / 2 + 0.15,
        z = rand() * (d - 0.3) - d / 2 + 0.15
      a.add('box', j % 3 ? p[1] : p[2], x, 0.005, z, 0.237, 0.015, 0.218)
    }
    if (skin === 'brick')
      for (let x = -w / 2 + 0.4; x < w / 2; x += 0.621)
        for (let z = -d / 2 + 0.4; z < d / 2; z += 0.63)
          a.add('cylinder', p[1], x, 0.038, z, 0.32, 0.093, 0.32)
  }
  if (!neon) {
    const grass = skin === 'meadow' ? 0x55ac2e : p[2]
    for (let j = 0; j < w * 4; j++) {
      const x = (rand() - 0.5) * (w - 0.35),
        z = (rand() - 0.5) * (d - 0.45)
      a.add(
        voxel ? 'box' : 'low',
        j % 3 ? grass : p[1],
        x,
        0.006,
        z,
        0.1 + rand() * 0.28,
        0.021,
        0.105,
        0,
        rand() * 2,
      )
    }
    for (let j = 0; j < Math.round(w * 4); j++) {
      const x = (rand() - 0.5) * (w - 0.4),
        z = (j % 4 ? -1 : 1) * (d * 0.5 - 0.12 - rand() * 0.44)
      if (kind === 'exit' && Math.abs(x) < 1.5) continue
      const h = 0.14 + rand() * 0.34
      a.add(
        voxel ? 'box' : clay ? 'orb' : 'fang',
        j % 3 ? p[2] : p[1],
        x,
        0.44 * h,
        z,
        0.13,
        h,
        0.126,
        0,
        0,
        voxel ? 0 : rand() - 0.5,
      )
      if (j % 3 === 1) {
        a.add(rock, j % 2 ? white : p[5], x, h, z, 0.201)
        if (!voxel) a.add('low', gold, x, h + 0.046, z + 0.076, 0.102)
      }
    }
  }
  if ((i % 3 === 0 || i === 1) && kind !== 'exit' && !neon && kind !== 'saw') {
    const x = -w * 0.5 + 0.7,
      z = -d * 0.5 + 0.316
    if (ruins || darkStyle(skin)) {
      for (let k = 0; k < 2; k++) {
        const h = 2 + k * rand() * 2
        a.add('cylinder', k ? p[3] : white, x + k * 0.774, h / 2, z, 0.441, h, 0.474)
        a.add('box', gold, x + k * 0.774, h, z, 0.59, 0.17, 0.62)
        l.add('gem', p[5], x + k * 0.774, h + 0.467, z, 0.367, 0.582, 0.367)
      }
    } else {
      a.add(voxel ? 'box' : 'cylinder', brown, x, 0.87, z, 0.335, 1.86, 0.36, 0, 0, 0.115)
      const shades = clay
        ? [0xef558d, 0xff9aac, 0xffd4de]
        : skin === 'voxel'
          ? [0x1b9793, 0x54dd96, 0xbefe76]
          : [0x51a13a, 0x8fcb2d, 0xc1e645]
      for (let j = 0; j < 6; j++)
        a.add(
          rock,
          shades[j % 3],
          x + (rand() - 0.5) * 1.77,
          1.48 + 0.36 * (j % 3) + rand() * 0.65,
          z + rand() - 0.7,
          1.7 - (j % 2) * 0.28,
          1.548,
          1.5,
          0,
          voxel ? 0 : rand(),
        )
    }
  }
  if (kind === 'save') {
    const x = w * 0.5 - 0.83,
      z = -d * 0.5 + 0.38
    a.add('cylinder', 0x734137, x, 1, z, 0.091, 2, 0.09).add('gem', gold, x, 2.057, z, 0.203, 0.31, 0.203)
    a.add('box', 0x0ababd, x + 0.431, 1.605, z, 0.85, 0.526, 0.055, 0, 0, -0.06)
    a.add('box', gold, x + 0.322, 1.607, z, 0.215, 0.215, 0.07, 0, 0, 0.785)
  }
  if (kind === 'break')
    for (let j = -1; j <= 1; j++)
      a.add('box', 0x5b2e3b, j * 0.4, 0.025, j * 0.78, 0.129, 0.052, 1.161, 0, j % 2 ? 0.38 : -0.41)
  if (kind === 'lift' || kind === 'drift')
    for (const s of [-1, 1])
      l.add('box', 0xfffb98, -0.27, 0.034, 0.28 * s, 0.213, 0.061, 0.87, 0, -s * 0.88)
  if (kind === 'spike') {
    a.add('box', 0x722744, 0, 0.064, 0, 0.82, 0.129, 2.24)
    for (let n = -2; n <= 2; n++)
      a.add('fang', 0xff264f, 0, 0.46, n * 0.429, 0.46, 0.88, 0.462).add(
        'fang',
        0xffb692,
        0,
        0.765,
        n * 0.429,
        0.155,
        0.285,
        0.155,
      )
  }
  if (kind === 'saw') {
    const s = new Sculpt().add('cylinder', 0xff4264, 0, 0, 0, 1.02, 0.219, 1.02, Math.PI / 2)
    for (let j = 0; j < 10; j++)
      s.add(
        'fang',
        white,
        -Math.sin(j * 0.628) * 0.565,
        Math.cos(j * 0.628) * 0.565,
        0,
        0.277,
        0.32,
        0.222,
        0,
        0,
        j * 0.628,
      )
    t.saw = s.mesh(g)
  }
  if (kind === 'exit') {
    for (const s of [-1, 1])
      a.add('soft', p[3], 0, 1.33, s * 1.49, 0.577, 2.744, 0.503).add(
        'box',
        gold,
        0,
        2.49,
        s * 1.49,
        0.66,
        0.235,
        0.66,
      )
    l.add('ring', 0x6dffff, 0, 1.542, 0, 3.03, 3.15, 3.03, 0, Math.PI / 2).add(
      'ring',
      gold,
      0.017,
      1.54,
      0,
      3.46,
      3.55,
      3.46,
      0,
      Math.PI / 2,
    )
    t.portal = new Sculpt().add('gem', 0x95ffff, 0, 0, 0, 0.959, 1.845, 0.959).mesh(g, true)
  }
  a.mesh(g)
  if (l.p.length) l.mesh(g, true)
  return g
}
export function landscape(w, root) {
  const rand = rng(w.index * 32 + 723)
  for (let k = 0; k < 5; k++) {
    const a = new Sculpt()
    for (let j = 0; j < 3; j++) {
      const x = rand() * (w.exit.x + 70) - 28,
        z = (rand() * 23 + 30) * (k % 4 === 0 ? 1 : -1),
        y = rand() * 10 - 15,
        wid = 1.8 + rand() * 2.4
      const p = themes[w.zones[0][2]]
      a.add('isle', p[4], x, y - 4, z, wid, 7, wid).add(
        'isle',
        p[2],
        x,
        y - 0.29,
        z,
        wid + 0.15,
        0.65,
        wid + 0.15,
      )
      for (let i = 0; i < 3; i++)
        a.add(
          'low',
          p[3],
          x + rand() * 3 - 1.5,
          y - 5,
          z + rand() * 2 - 1,
          wid * 0.7,
          rand() * 9 + 4,
          wid * 0.77,
          0,
          rand() * 3,
        )
      if (j % 2) {
        for (let b = 0; b < 3; b++) {
          const h = 4 + rand() * 7
          a.add('cylinder', 0xd2c2b0, x + b - 1, h * 0.49 + y, z, 1.12, h, 1.18)
            .add('cone', p[3], x + b - 1, y + h + 1.38, z, 1.46, 3.92, 1.46)
            .add('cylinder', gold, x + b - 1, y + h - 0.49, z, 1.46, 0.32, 1.46)
        }
      } else {
        for (let i = 0; i < 4; i++)
          a.add(
            'rock',
            p[1],
            x + rand() * 4 - 1.85,
            y + 0.44,
            z + rand() * 3 - 1.5,
            2.2,
            rand() * 2 + 2,
            2.5,
          )
        a.add('box', 0x8ee7ff, x, y - 7, z + wid / 2, 0.58, 14, 0.13)
      }
    }
    const m = a.mesh(root)
    m.castShadow = false
  }
}
