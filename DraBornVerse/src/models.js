import * as T from 'three'
import { classes } from './content.js'
import { hash } from './world.js'
const gold = 0xffc057,
  dark = 0x17162c,
  white = 0xffead4
const cube = new T.BoxGeometry(1, 1, 1).toNonIndexed()
// Bake a rigid part, including bevel highlights, into one draw call.
export function part(parent, list, x = 0, y = 0, z = 0) {
  const pos = [],
    col = [],
    norm = []
  const p = cube.attributes.position,
    n = cube.attributes.normal
  const pt = new T.Vector3(),
    nn = new T.Vector3(),
    q = new T.Euler(),
    c = new T.Color()
  for (let [a, b, d, w, h, l, color, rz = 0, rx = 0, ry = 0] of list) {
    c.set(color)
    q.set(rx, ry, rz)
    for (let i = 0; i < p.count; i++) {
      pt.fromBufferAttribute(p, i).multiply({ x: w, y: h, z: l }).applyEuler(q)
      nn.fromBufferAttribute(n, i).applyEuler(q)
      pos.push(pt.x + a, pt.y + b, pt.z + d)
      norm.push(nn.x, nn.y, nn.z)
      const s = nn.y > 0.6 ? 1.15 : nn.y < -0.4 ? 0.68 : 1
      col.push(c.r * s, c.g * s, c.b * s)
    }
  }
  const g = new T.BufferGeometry()
  for (let [key, arr] of [
    ['position', pos],
    ['normal', norm],
    ['color', col],
  ])
    g.setAttribute(key, new T.Float32BufferAttribute(arr, 3))
  let mesh = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true }))
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}
export function clear(node) {
  node.traverse((m) => {
    m.geometry?.dispose()
    if (m.material) {
      m.material.map?.dispose()
      m.material.dispose()
    }
  })
  node.removeFromParent()
}
export function hero(type = 0, zombie = false) {
  const g = new T.Group()
  const { cloth, steel, hair, skin, gem } = zombie
    ? { cloth: 0x6e384e, steel: 0x313844, hair: 0x263444, skin: 0x71a576, gem: 0xfe383e }
    : classes[type] || classes[0]
  const armor = type === 1 ? 0xc79348 : type === 2 ? 0xb8b0dc : gold
  const legs = [],
    arms = []
  let body = [
    [0, 1.01, 0, 0.55, 0.66, 0.36, steel],
    [0, 1.27, 0, 0.59, 0.13, 0.42, cloth],
    [0, 0.8, 0, 0.58, 0.11, 0.39, 0x543135],
    [0, 0.81, 0.21, 0.15, 0.1, 0.05, armor],
    [0, 1.1, 0.212, 0.145, 0.145, 0.05, gem, 0.785],
    [0, 1.1, 0.189, 0.205, 0.205, 0.04, armor, 0.785],
  ]
  let head = [
    [0, 0, 0, 0.57, 0.53, 0.51, skin],
    [0, 0.235, -0.025, 0.635, 0.19, 0.59, hair],
    [0, 0.03, -0.206, 0.62, 0.45, 0.17, hair],
    [0, -0.013, 0.267, 0.075, 0.091, 0.06, skin],
    [0.06, 0.144, 0.264, 0.16, 0.105, 0.076, hair],
  ]
  for (let s of [-1, 1]) {
    head.push(
      [s * 0.132, 0.002, 0.264, 0.129, 0.075, 0.02, zombie ? gem : white],
      [s * 0.108, 0.004, 0.28, 0.061, 0.082, 0.03, zombie ? 0xff340c : dark],
      [s * 0.128, 0.067, 0.28, 0.16, 0.037, 0.037, hair, s * 0.1],
      [s * 0.273, 0.082, 0, 0.095, 0.25, 0.48, hair],
      [s * 0.31, -0.068, 0, 0.055, 0.098, 0.12, armor],
    )
    if (type === 0)
      head.push(
        [s * 0.18, 0.31, -0.03, 0.23, 0.16, 0.49, hair, -s * 0.32, 0.1],
        [s * 0.245, 0.235, 0.18, 0.142, 0.19, 0.25, 0x4d3444, s * 0.28],
      )
    if (type === 1)
      head.push(
        [s * 0.29, 0.01, -0.045, 0.12, 0.564, 0.615, cloth],
        [s * 0.19, 0.29, -0.04, 0.38, 0.165, 0.66, cloth, -s * 0.18],
      )
    if (type === 2)
      head.push(
        [s * 0.268, -0.17, -0.08, 0.145, 0.56, 0.235, hair],
        [s * 0.155, 0.18, 0.291, 0.34, 0.06, 0.047, armor, s * 0.24],
      )
    body.push(
      [s * 0.184, 1.126, 0.185, 0.097, 0.29, 0.06, armor, -s * 0.84],
      [s * 0.18, 0.681, 0, 0.24, 0.256, 0.411, steel],
      [s * 0.18, 0.588, 0, 0.247, 0.046, 0.423, armor],
    )
    legs.push(
      part(
        g,
        [
          [0, -0.31, 0, 0.237, 0.605, 0.28, 0x25263e],
          [0, -0.54, 0.037, 0.26, 0.26, 0.36, 0x382634],
          [0, -0.41, 0, 0.257, 0.06, 0.33, armor],
          [0, -0.36, 0.15, 0.18, 0.14, 0.055, steel],
        ],
        s * 0.145,
        0.674,
        0,
      ),
    )
    arms.push(
      part(
        g,
        [
          [0, -0.237, 0, 0.219, 0.544, 0.255, steel],
          [0, -0.53, 0, 0.21, 0.21, 0.243, skin],
          [0, -0.43, 0, 0.246, 0.12, 0.286, 0x643834],
          [0, -0.36, 0, 0.25, 0.038, 0.29, armor],
          [0, -0.04, 0, 0.31, 0.245, 0.391, steel],
          [0, 0.065, 0, 0.327, 0.075, 0.414, armor],
          [0, 0.106, 0, 0.224, 0.069, 0.304, steel],
        ],
        s * 0.413,
        1.234,
        0,
      ),
    )
  }
  if (zombie)
    head.push([0, -0.157, 0.27, 0.32, 0.082, 0.03, dark], [0.13, -0.124, 0.29, 0.062, 0.07, 0.02, white])
  else if (type === 2) head.push([0, 0.13, 0.29, 0.13, 0.13, 0.045, gem, 0.78])
  else head.push([0, -0.2, 0.19, 0.566, 0.177, 0.208, cloth])
  part(g, body)
  const skull = part(g, head, 0, 1.583, 0)
  const cape = part(
    g,
    [
      [0, -0.46, -0.025, 0.61, 0.94, 0.055, cloth],
      [0, -0.88, -0.067, 0.62, 0.055, 0.05, armor],
      [0, -0.36, -0.065, 0.276, 0.276, 0.033, armor, 0.785],
      [0, -0.36, -0.084, 0.18, 0.18, 0.03, cloth, 0.785],
    ],
    0,
    1.25,
    -0.228,
  )
  g.animate = (t, step, swing = 0) => {
    legs.forEach((l, i) => {
      l.rotation.x = (i ? 1 : -1) * step
      arms[i].rotation.x = zombie ? -1.36 + step * 0.3 : -l.rotation.x * 0.7 + (i ? 0 : -swing * 1.8)
    })
    cape.rotation.x = 0.18 + Math.sin(t * 2.5) * 0.08 + Math.abs(step) * 0.42
    skull.rotation.y = Math.sin(t * 1.6) * 0.11
  }
  return g
}
export function weapon(i) {
  const g = new T.Group(),
    list = [
      [0, 0.06, 0, 0.093, 0.54, 0.095, 0x603334],
      [0, -0.211, 0, 0.134, 0.13, 0.134, gold],
      [0, 0.28, 0, 0.14, 0.074, 0.139, gold],
    ]
  for (let j = 0; j < 5; j++) list.push([0, 0.042 * j - 0.13, 0, 0.099, 0.018, 0.103, 0x301f30])
  const aqua = 0x55edff
  if (i === 0) {
    list.push(
      [0, 0.81, 0, 0.175, 1.02, 0.085, 0x87dcea],
      [0, 0.848, 0.047, 0.07, 0.93, 0.02, 0x1686ba],
      [0, 1.376, 0, 0.105, 0.119, 0.075, 0xd6ffff],
      [0, 1.46, 0, 0.053, 0.08, 0.062, 0xd6ffff],
      [0, 0.345, 0, 0.571, 0.09, 0.145, 0x996127],
      [0, 0.396, 0, 0.59, 0.048, 0.152, gold],
      [0, 0.4, 0, 0.21, 0.21, 0.163, gold, 0.785],
      [0, 0.4, 0.083, 0.126, 0.126, 0.045, 0x29faff, 0.785],
    )
    for (let s of [-1, 1])
      list.push(
        [s * 0.308, 0.426, 0, 0.112, 0.213, 0.125, gold, -s * 0.46],
        [s * 0.092, 0.91, 0, 0.036, 0.825, 0.074, 0xe2ffff],
      )
    for (let j = 0; j < 5; j++) list.push([0, 0.611 + j * 0.115, 0.071, 0.045, 0.045, 0.02, aqua, 0.785])
  } else if (i === 1 || i === 4) {
    list.push(
      [0, 0.64, 0, 0.099, 0.68, 0.1, 0x905131],
      [0, 0.96, 0, 0.17, 0.21, 0.166, gold],
      [0, 0.98, 0, 0.68, 0.117, 0.149, 0x7086a0],
    )
    if (i === 1)
      for (let s of [-1, 1])
        list.push(
          [s * 0.33, 0.886, 0, 0.162, 0.108, 0.117, 0xafc8da, -s * 0.45],
          [s * 0.418, 0.797, 0, 0.118, 0.068, 0.074, 0xe0efff, -s * 0.85],
        )
    else
      list.push(
        [-0.319, 0.953, 0, 0.192, 0.468, 0.164, 0xc24428],
        [-0.47, 0.91, 0, 0.145, 0.57, 0.105, 0xffbe66, -0.12],
        [-0.556, 0.89, 0, 0.06, 0.578, 0.088, 0xfff3bc, -0.12],
      )
  } else if (i === 2) {
    for (let s of [-1, 1])
      list.push(
        [0, s * 0.305, 0, 0.104, 0.355, 0.075, 0x83533f],
        [0.067, s * 0.576, 0, 0.075, 0.32, 0.08, gold, -s * 0.43],
        [0.196, s * 0.793, 0, 0.064, 0.232, 0.055, 0x4d7855, -s * 0.72],
        [0.262, s * 0.435, 0, 0.012, 0.882, 0.012, white],
      )
    list.push([0, 0, -0.277, 0.036, 0.036, 1.12, 0x964f29], [0, 0, -0.85, 0.085, 0.09, 0.202, 0xb1ffb1])
  } else {
    list.push(
      [0, 0.538, 0, 0.079, 1.21, 0.081, 0x58337f],
      [0, 1.06, 0, 0.16, 0.14, 0.15, gold],
      [0, 1.38, 0, 0.265, 0.265, 0.234, 0xfd8eff, 0.785],
      [0, 1.39, 0.13, 0.132, 0.132, 0.04, white, 0.785],
    )
    for (let s of [-1, 1])
      list.push(
        [s * 0.135, 1.164, 0, 0.072, 0.349, 0.072, gold, -s * 0.85],
        [s * 0.24, 1.376, 0, 0.063, 0.28, 0.064, gold, s * 0.18],
      )
  }
  part(g, list)
  return g
}
export function beast(type) {
  if (type === 0) return hero(0, true)
  const g = new T.Group(),
    parts = []
  const red = 0xff2d34,
    purple = 0x802abe
  if (type === 1) {
    const b = [
      [0, 0.49, -0.26, 0.9, 0.65, 0.94, 0x342943],
      [0, 0.41, 0.355, 0.636, 0.49, 0.597, dark],
      [0, 0.832, -0.206, 0.316, 0.032, 0.389, red, 0.0, 0, 0.785],
    ]
    for (let s of [-1, 1]) {
      for (let j = 0; j < 3; j++)
        b.push([s * (0.077 + j * 0.092), 0.495, 0.673, 0.076, j === 0 ? 0.11 : 0.069, 0.045, red])
      b.push([s * 0.115, 0.256, 0.711, 0.083, 0.21, 0.092, white])
      for (let j = 0; j < 4; j++)
        parts.push(
          part(
            g,
            [
              [s * 0.257, 0.095, 0, 0.575, 0.122, 0.131, dark, s * 0.43],
              [s * 0.639, -0.132, 0, 0.115, 0.714, 0.121, 0x4b3356, s * 0.399],
            ],
            s * 0.35,
            0.443,
            j * 0.252 - 0.47,
          ),
        )
    }
    part(g, b)
  } else if (type === 2) {
    let core = []
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8,
        x = Math.cos(a),
        y = Math.sin(a)
      core.push(
        [x * 2.7, y * 2.7, -0.54, 1.83, 1.35, 3.34, dark, a],
        [x * 2.13, y * 2.13, 1.245, 0.65, 1.02, 0.55, purple, a],
        [x * 1.71, y * 1.71, 1.64, 0.77, 0.251, 0.33, 0xf7b4fc, a],
        [x * 3.6, y * 3.6, -0.2, 1.2, 1.26, 1.5, 0x302438, a],
      )
      let arm = []
      for (let j = 0; j < 8; j++)
        arm.push([
          0.83 * j,
          Math.sin(j * 0.8) * 0.9,
          -j * 0.47,
          1.207 - j * 0.085,
          1.102 - j * 0.086,
          1.21 - j * 0.096,
          j % 3 ? dark : 0x582379,
          Math.cos(j * 0.8) * 0.55,
        ])
      if (i % 2 === 0) parts.push(part(g, arm, x * 3, y * 3, -1))
    }
    core.push(
      [0, 0, 0, 4.1, 4.1, 1.1, 0x190f25],
      [0, 0, 0.6, 1.748, 1.748, 0.22, 0xb34eff, 0.785],
      [0, 0, 0.825, 0.69, 2.21, 0.314, 0xffb3ff],
      [0, 0, 1, 0.274, 1.63, 0.2, white],
    )
    part(g, core)
  } else if (type === 3) {
    let face = []
    for (let j = -7; j <= 7; j++) {
      const d = Math.round(Math.sqrt(57 - j * j))
      face.push([0, j, 0, d * 2, 1, 6, 0xdd684c], [0, j, 3, d * 1.86, 1, 0.26, 0xffb882])
      if (j % 2) face.push([(hash(j, 3) - 0.5) * d * 1.39, j, 3.19, 1.4, 1, 0.17, 0xe78666])
    }
    for (let s of [-1, 1])
      face.push(
        [s * 2.66, 1.48, 3.47, 3.51, 1.727, 0.565, dark, s * 0.44],
        [s * 2.43, 1.395, 3.862, 1.93, 1.099, 0.313, red, s * 0.36],
        [s * 2.38, 1.45, 4.05, 0.395, 1.33, 0.11, 0xffd2a8],
        [s * 6.67, 4.3, 0, 1.15, 6.5, 1.65, 0x93203b, -s * 0.28],
        [s * 7.5, 8, 0, 0.72, 2.5, 1.14, 0xff7147],
      )
    for (let j = -5; j <= 5; j++) {
      const y = -3.2 + 0.094 * j * j
      face.push([j, y, 3.42, 1.1, 2.9, 0.5, 0x300f21])
      for (let s of [-1, 1])
        for (let k = 0; k < 3; k++)
          face.push([j, y + s * (1.27 - k * 0.345), 3.738, 0.89 - k * 0.286, 0.4, 0.19, white])
    }
    part(g, face).material.emissive.setHex(0x661510)
  } else {
    const stone = 0xb86b37
    part(g, [
      [0, 3, 0, 3.64, 2.45, 2.4, stone],
      [0, 5, 0, 2.35, 1.89, 2.26, 0xe39654],
      [0, 4.94, 1.14, 2, 0.42, 0.12, dark],
      [0, 4.94, 1.244, 1.5, 0.256, 0.12, 0xff5f1e],
      [0, 3, 1.22, 0.88, 0.88, 0.4, gold, 0.785],
    ])
    for (let s of [-1, 1]) {
      part(g, [
        [s * 1, 1, 0, 1.23, 2, 1.3, stone],
        [s * 0.89, 6.18, 0, 0.37, 1.34, 0.4, gold],
      ])
      parts.push(
        part(
          g,
          [
            [0, -1.4, 0, 1.08, 3.6, 1.25, stone],
            [0, 0, 0, 1.56, 1.5, 1.57, gold],
            [0, -2.71, 0, 1.4, 0.66, 1.42, 0x643626],
          ],
          s * 2.4,
          4,
          0,
        ),
      )
    }
  }
  g.animate = (t, step) =>
    parts.forEach((p, i) => {
      if (type === 1) p.rotation.x = Math.sin(t * 8 + i) * 0.45
      if (type === 2) {
        p.rotation.z = (i * Math.PI) / 4 + Math.sin(t + i) * 0.24
        p.rotation.y = Math.cos(i + t) * 0.46
      }
      if (type === 4) p.rotation.x = -0.44 + Math.sin(t * 3 + i * 3) * 0.7
    })
  return g
}
