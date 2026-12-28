import * as T from './three.module.min.js'
import { giant } from './rules.js'
const cube = new T.BoxGeometry(),
  white = 0xfff4d2
// Merge coloured voxels per moving body part to keep draw calls low on mobile.
function sculpt(fn) {
  const position = [],
    color = [],
    index = []
  function box(x, y, z, w, h, d, c) {
    let col = new T.Color(c),
      base = position.length / 3,
      attr = cube.attributes.position
    for (let i = 0; i < attr.count; i++) {
      const v = [0.78, 0.68, 1.14, 0.46, 0.96, 0.6][i >> 2]
      position.push(x + w * attr.getX(i), y + h * attr.getY(i), z + d * attr.getZ(i))
      color.push(col.r * v, col.g * v, col.b * v)
    }
    for (let n of cube.index.array) index.push(n + base)
  }
  fn(box)
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(position, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(color, 3))
  geo.setIndex(index)
  return new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true }))
}
export function actor(type, color = 0x2977aa) {
  const g = new T.Group(),
    legs = [],
    arms = []
  const dead = type === 'husk',
    spider = type === 'spider',
    ice = type === 'frost',
    moon = type === 'moon',
    big = giant(type),
    boss = big || moon
  const dark = 0x251f38,
    gold = 0xffb943,
    skin = dead ? 0x719871 : 0xffbb84,
    hair = dead ? 0x35444c : 0x472632
  const add = (m) => {
    g.add(m)
    return m
  }
  let main = add(
    sculpt((b) => {
      if (boss) {
        const base = ice ? 0x3962a1 : moon ? 0x443878 : 0x352348,
          gem = ice ? 0x53efff : moon ? 0xffde72 : 0xff5a36
        b(0, 1.5, 0, 1.1, 1.1, 0.72, base)
        b(0, 1.67, 0.39, 0.7, 0.7, 0.18, dark)
        b(0, 1.67, 0.51, 0.46, 0.46, 0.16, gem)
        b(0, 1.67, 0.6, 0.21, 0.21, 0.1, white)
        b(0, 2.34, 0, 1, 0.68, 0.77, dark)
        b(0, 2.55, 0, 1.14, 0.28, 0.88, base)
        for (let s of [-1, 1]) {
          b(0.26 * s, 2.34, 0.406, 0.31, 0.09, 0.07, gem)
          b(0.56 * s, 2.64, 0, 0.22, 0.53, 0.29, gem)
          b(0.74 * s, 2.92, 0, 0.19, 0.45, 0.22, gem)
          b(0.83 * s, 3.19, 0, 0.15, 0.23, 0.17, white)
          b(0.81 * s, 1.98, 0, 0.47, 0.51, 0.84, base)
          b(0.88 * s, 2.21, 0, 0.52, 0.12, 0.87, gem)
          b(0.44 * s, 1.2, 0, 0.3, 0.46, 0.75, base)
          b(0.27 * s, 0.85, 0, 0.3, 0.29, 0.45, base)
          if (big)
            for (let j = 0; j < 4; j++)
              b(
                (1.27 + j * 0.25) * s,
                2.3 + j * 0.17,
                -0.38,
                0.25,
                1.36 - j * 0.21,
                0.36,
                j % 2 ? base : gem,
              )
        }
        for (let j = 0; j < 4; j++)
          b(0, 0.65 - j * 0.17, 0, 0.47 - j * 0.09, 0.12, 0.45 - j * 0.088, j === 2 ? gem : dark)
      } else if (spider) {
        b(0, 0.43, -0.25, 0.87, 0.63, 0.82, 0x472a54)
        b(0, 0.66, -0.27, 0.46, 0.24, 0.47, 0xbd4155)
        b(0, 0.38, 0.34, 0.68, 0.47, 0.52, dark)
        for (let s of [-1, 1]) {
          b(0.15 * s, 0.42, 0.63, 0.13, 0.13, 0.09, 0xff483b)
          b(0.27 * s, 0.48, 0.61, 0.07, 0.07, 0.07, 0xff8b42)
          b(0.17 * s, 0.16, 0.53, 0.09, 0.19, 0.12, white)
        }
      } else {
        b(0, 0.94, 0, 0.55, 0.69, 0.34, dead ? 0x405061 : color)
        b(0, 0.72, 0, 0.59, 0.13, 0.38, 0x542b24)
        b(0, 0.72, 0.215, 0.14, 0.11, 0.048, gold)
        b(0, 1.53, 0, 0.59, 0.57, 0.54, skin)
        b(0, 1.82, 0, 0.65, 0.16, 0.6, hair)
        b(0, 1.58, -0.21, 0.64, 0.39, 0.21, hair)
        b(-0.195, 1.72, 0.252, 0.2, 0.18, 0.09, hair)
        b(0.21, 1.75, 0.25, 0.16, 0.12, 0.09, hair)
        for (let s of [-1, 1]) {
          b(0.126 * s, 1.53, 0.278, 0.084, 0.099, 0.03, dead ? 0xffce58 : dark)
          b(0.126 * s, 1.615, 0.28, 0.133, 0.032, 0.04, hair)
          b(0.307 * s, 1.63, 0, 0.065, 0.24, 0.44, hair)
        }
        if (!dead) {
          b(0, 1.26, 0, 0.65, 0.132, 0.47, 0xff873a)
          b(-0.18, 1.1, 0.2, 0.13, 0.29, 0.07, 0xf48532)
          b(0, 1, -0.23, 0.47, 0.47, 0.18, 0x915133)
          if (type === 'npc') {
            b(0, 1.89, 0, 0.84, 0.09, 0.71, color)
            b(0, 2, 0, 0.58, 0.19, 0.56, color)
            b(0, 1.96, 0, 0.6, 0.06, 0.58, gold)
            b(0.13, 2.12, 0, 0.09, 0.21, 0.1, white)
          }
        } else b(0, 1.38, 0.27, 0.24, 0.06, 0.045, dark)
      }
    }),
  )
  for (let s of [-1, 1]) {
    if (spider) {
      let leg = add(
        sculpt((b) => {
          for (let i = 0; i < 4; i++) {
            b(0.57 * s, 0.43, i * 0.27 - 0.38, 0.55, 0.12, 0.12, 0x3e2546)
            b(0.83 * s, 0.24, i * 0.31 - 0.44, 0.12, 0.48, 0.14, dark)
          }
        }),
      )
      legs.push(leg)
    } else if (boss) {
      const m = add(
        sculpt((b) => {
          b(0, -0.35, 0, 0.35, 0.62, 0.44, dark)
          b(0, -0.78, 0, 0.48, 0.41, 0.51, ice ? 0x6acbf2 : moon ? 0x7965bd : 0x85559c)
          for (let i = -1; i < 2; i++) b(i * 0.15, -1.05, 0.08, 0.1, 0.3, 0.19, white)
        }),
      )
      m.position.set(s * 0.85, 1.88, 0)
      arms.push(m)
    } else {
      let leg = add(
        sculpt((b) => {
          b(0, -0.27, 0, 0.235, 0.54, 0.27, 0x293351)
          b(0, -0.49, 0.03, 0.255, 0.22, 0.34, 0x58392d)
        }),
      )
      leg.position.set(s * 0.14, 0.6, 0)
      legs.push(leg)
      let arm = add(
        sculpt((b) => {
          b(0, -0.13, 0, 0.19, 0.35, 0.32, dead ? 0x405061 : color)
          b(0, -0.43, 0, 0.18, 0.29, 0.23, skin)
          b(0, -0.33, 0, 0.2, 0.1, 0.25, 0x693e34)
        }),
      )
      arm.position.set(s * 0.375, 1.205, 0)
      arms.push(arm)
    }
  }
  if (boss) g.scale.setScalar(big ? 2.6 : 1.34)
  g.animate = (t, walk, flash = 0, wind = 0) => {
    let f = Math.sin(walk * 2.7) * 0.64
    legs.forEach((m, i) => (m.rotation.x = (i ? f : -f) * (spider ? 0.37 : 1)))
    arms.forEach(
      (m, i) =>
        (m.rotation.x = boss
          ? wind
            ? 1.8
            : 0.2 + 0.21 * Math.sin(t * 2 + i)
          : dead
            ? -1.4 + (i ? f : -f) * 0.2
            : i
              ? -f
              : f),
    )
    if (boss) g.position.y += 0.38 * Math.sin(t * 2) + 0.64
    main.material.color.set(flash > 0 ? 0xff635d : 0xffffff)
  }
  return g
}
export function weapon(sword) {
  const m = sculpt((b) => {
    b(0, 0, 0, 0.098, 0.62, 0.095, 0x724837)
    if (sword) {
      b(0, 0.18, 0, 0.42, 0.09, 0.14, 0xffbc49)
      b(0, 0.2, 0.065, 0.16, 0.14, 0.07, 0x3e9493)
      b(0, 0.55, 0, 0.16, 0.65, 0.085, 0x18cddd)
      b(-0.048, 0.56, 0.04, 0.036, 0.65, 0.02, 0xc5fff6)
      b(0, 0.93, 0, 0.08, 0.1, 0.08, 0x53ffff)
    } else {
      b(0, 0.24, 0, 0.54, 0.13, 0.138, 0x8396ad)
      b(0, 0.31, 0, 0.3, 0.082, 0.126, 0xc1d4dd)
      for (let s of [-1, 1]) {
        b(s * 0.29, 0.17, 0, 0.11, 0.13, 0.132, 0xa4bec8)
        b(s * 0.35, 0.09, 0, 0.068, 0.119, 0.103, 0xe0efed)
      }
      b(0, 0.24, 0.072, 0.1, 0.14, 0.03, 0xf3a34c)
    }
    b(0, -0.22, 0.02, 0.25, 0.26, 0.24, 0xac6442)
    b(0, -0.35, 0.12, 0.27, 0.12, 0.31, 0x503536)
    b(0, -0.46, 0.26, 0.3, 0.24, 0.46, 0x266990)
  })
  m.material.depthTest = false
  m.material.depthWrite = false
  m.material.fog = false
  m.renderOrder = 999
  return m
}
export function tag(str, tint = '#ffffff') {
  const canvas = document.createElement('canvas')
  canvas.width = 384
  canvas.height = 80
  const c = canvas.getContext('2d')
  c.font = '900 35px Nunito, sans-serif'
  c.textAlign = 'center'
  const w = Math.min(380, c.measureText(str).width + 44)
  c.fillStyle = 'rgba(10,20,36,.83)'
  c.beginPath()
  c.roundRect(192 - w / 2, 9, w, 60, 11)
  c.fill()
  c.fillStyle = tint
  c.fillText(str, 192, 50, 344)
  const t = new T.CanvasTexture(canvas)
  t.colorSpace = T.SRGBColorSpace
  const m = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false }))
  m.scale.set(2.8, 0.6, 1)
  return m
}
export function dispose(obj) {
  obj.traverse((m) => {
    m.geometry?.dispose()
    if (m.isSprite) m.material.map?.dispose()
    m.material?.dispose()
  })
  obj.removeFromParent()
}
