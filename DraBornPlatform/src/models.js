import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { heroes } from './levels.js'

export const group = (parent, x = 0, y = 0, z = 0) => {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
const cube = new T.BoxGeometry()
const soft = new RoundedBoxGeometry(1, 1, 1, 1, 0.07)
const tmp = new T.Object3D()
export function blocks(parent, rounded = false, lit = true) {
  const items = []
  function box(x, y, z, w, h, d, c, rz = 0, ry = 0, rx = 0) {
    if (import.meta.env?.DEV && (![x, y, z, w, h, d].every(Number.isFinite) || c == null))
      throw Error('Blok ölçüsü geçersiz')
    tmp.position.set(x, y, z)
    tmp.scale.set(w, h, d)
    tmp.rotation.set(rx, ry, rz)
    tmp.updateMatrix()
    items.push([tmp.matrix.clone(), new T.Color(c)])
  }
  box.bake = (shadow = true) => {
    const mesh = new T.InstancedMesh(
      rounded ? soft : cube,
      lit ? new T.MeshStandardMaterial({ roughness: 0.82 }) : new T.MeshBasicMaterial(),
      items.length
    )
    items.forEach(([matrix, col], i) => {
      mesh.setMatrixAt(i, matrix)
      mesh.setColorAt(i, col)
    })
    mesh.receiveShadow = lit
    mesh.castShadow = shadow
    parent.add(mesh)
    return mesh
  }
  return box
}
export function release(scene) {
  const geometries = new Set(),
    materials = new Set(),
    textures = new Set()
  scene.traverse((o) => {
    if (o.isInstancedMesh) o.dispose()
    if (o.shadow) o.shadow.dispose()
    if (o.geometry && o.geometry !== cube && o.geometry !== soft) geometries.add(o.geometry)
    if (o.material)
      for (const m of [].concat(o.material)) {
        materials.add(m)
        if (m.map) textures.add(m.map)
      }
  })
  for (const item of [...geometries, ...materials, ...textures]) item.dispose()
}
export function hero(parent, index = 0) {
  const h = heroes[index],
    root = group(parent),
    body = group(root),
    head = group(body, 0, 1.42, 0),
    arms = [],
    legs = []
  const coat = h.coat,
    hood = h.hood,
    band = h.scarf,
    gold = 0xffbe28,
    coal = 0x201832,
    leather = 0x713725,
    white = 0xfff0d4,
    hair = index === 1 ? 0xe2ccff : 0x542a24,
    skin = index === 3 ? 0xb86440 : 0xffb379
  const b = blocks(body, true),
    f = blocks(head, true)
  // Jacket, straps, belt and the little rolled pack.
  b(0, 0.81, 0, 0.64, 0.63, 0.43, coat)
  b(0, 0.65, 0.015, 0.66, 0.12, 0.47, leather)
  b(0, 0.66, 0.26, 0.18, 0.14, 0.05, gold)
  b(0, 0.66, 0.29, 0.096, 0.067, 0.02, leather)
  b(0.02, 0.88, 0.226, 0.11, 0.64, 0.04, leather, 0.76)
  b(-0.19, 0.99, 0.248, 0.1, 0.11, 0.04, gold, 0.76)
  b(0, 0.86, -0.27, 0.46, 0.43, 0.21, leather)
  b(0, 0.91, -0.391, 0.47, 0.16, 0.054, 0xae5c2e)
  b(0, 0.86, -0.428, 0.1, 0.11, 0.025, gold)
  b(0, 1.1, 0, 0.74, 0.17, 0.53, band)
  b(0.21, 1.04, -0.29, 0.22, 0.18, 0.14, band)
  const scarf = group(body, 0.21, 1.06, -0.29)
  const tail = blocks(scarf, true)
  tail(0, 0, -0.23, 0.19, 0.081, 0.47, band)
  tail(-0.09, 0.025, -0.58, 0.185, 0.077, 0.32, band, -0.1, 0.39, 0.18)
  tail(-0.16, 0.066, -0.73, 0.18, 0.075, 0.055, gold, 0, 0.39)
  tail.bake()
  f(0, 0.13, 0, 0.91, 0.86, 0.82, hood)
  f(0, 0.025, 0.29, 0.75, 0.61, 0.41, hair)
  f(0, -0.037, 0.414, 0.68, 0.47, 0.24, index === 2 ? coal : skin)
  if (index !== 2) {
    f(0, 0.19, 0.509, 0.7, 0.12, 0.075, hair)
    f(-0.2, 0.114, 0.541, 0.23, 0.16, 0.079, hair, -0.25)
    f(-0.06, 0.165, 0.53, 0.15, 0.121, 0.08, hair)
    f(0.023, -0.143, 0.542, 0.115, 0.049, 0.02, 0x782d30)
  }
  for (const dir of [-1, 1]) {
    const x = dir * 0.151
    f(
      x,
      -0.006,
      0.541,
      0.073,
      index === 2 ? 0.065 : 0.105,
      0.027,
      index === 2 ? 0x44fcff : coal,
      index === 2 ? dir * 0.2 : 0
    )
    if (index !== 2) {
      f(x + 0.009, 0.022, 0.557, 0.029, 0.031, 0.012, 0xffffff)
      f(dir * 0.236, -0.083, 0.54, 0.093, 0.052, 0.015, 0xfc8267)
    }
    f(dir * 0.385, 0.033, 0.351, 0.119, 0.65, 0.23, hood)
    if (!index) {
      f(dir * 0.298, 0.565, 0, 0.222, 0.32, 0.31, hood, -dir * 0.16)
      f(dir * 0.337, 0.72, 0, 0.15, 0.128, 0.26, coal, -dir * 0.16)
      f(dir * 0.298, 0.585, 0.164, 0.125, 0.18, 0.034, white, -dir * 0.16)
      f(dir * 0.253, 0.369, 0.422, 0.111, 0.104, 0.047, coal)
      f(dir * 0.393, -0.175, 0.42, 0.128, 0.21, 0.156, white)
    }
    if (index === 1) {
      f(dir * 0.37, -0.136, 0.494, 0.127, 0.59, 0.132, hair)
      f(dir * 0.37, -0.31, 0.496, 0.131, 0.065, 0.14, gold)
    }
    if (index === 2) {
      f(dir * 0.492, 0.174, 0, 0.17, 0.28, 0.37, 0x46619a)
      f(dir * 0.608, 0.384, 0.017, 0.145, 0.51, 0.214, gold, -dir * 0.52)
      f(dir * 0.167, -0.161, 0.522, 0.29, 0.156, 0.053, hood, dir * 0.16)
    }
    if (index === 3) {
      f(dir * 0.265, 0.556, 0.01, 0.107, 0.38, 0.12, leather, -dir * 0.3)
      f(dir * 0.4, 0.617, 0.01, 0.24, 0.082, 0.127, leather, dir * 0.22)
      f(dir * 0.474, 0.705, 0.01, 0.144, 0.129, 0.155, 0x9ce644)
      f(dir * 0.355, 0.036, 0.452, 0.1, 0.12, 0.09, 0xa7dc35)
    }
    const arm = group(body, dir * 0.419, 1, 0),
      leg = group(body, dir * 0.178, 0.55, 0)
    const a = blocks(arm, true),
      l = blocks(leg, true)
    a(0, -0.085, 0, 0.245, 0.32, 0.34, coat)
    a(0, -0.062, 0, 0.266, 0.188, 0.36, index === 2 ? hood : coat)
    a(0, -0.248, 0, 0.25, 0.091, 0.352, index === 2 ? gold : white)
    a(0, -0.351, 0.012, 0.209, 0.16, 0.289, skin)
    a(0, -0.46, 0.044, 0.24, 0.201, 0.312, leather)
    a(0, -0.393, 0.044, 0.255, 0.063, 0.325, 0xb36232)
    a(-dir * 0.083, -0.447, 0.19, 0.127, 0.12, 0.1, leather)
    a.bake()
    arms.push(arm)
    l(0, -0.14, 0, 0.274, 0.36, 0.344, 0x263566)
    l(0, -0.38, 0, 0.306, 0.275, 0.35, leather)
    l(0, -0.244, 0, 0.325, 0.081, 0.37, 0xa0512a)
    l(0, -0.429, 0.071, 0.33, 0.186, 0.471, 0x874225)
    l(0, -0.506, 0.066, 0.35, 0.09, 0.486, 0x48263a)
    l(0, -0.45, -0.171, 0.229, 0.078, 0.06, gold)
    l.bake()
    legs.push(leg)
  }
  if (index === 0) {
    f(0, 0.302, 0.47, 0.373, 0.16, 0.191, white)
    f(0, 0.346, 0.581, 0.138, 0.097, 0.076, coal)
    f(0, 0.02, -0.41, 0.33, 0.068, 0.016, 0xe95614)
    f(0.071, 0.061, -0.414, 0.18, 0.078, 0.015, 0xff9832)
  } else if (index === 1) {
    f(0, 0.412, 0, 1.26, 0.12, 1.16, 0x562a9c, 0.08)
    f(0, 0.56, 0, 0.81, 0.26, 0.8, 0x482097)
    f(-0.059, 0.764, 0, 0.52, 0.29, 0.54, 0x6a35bc, 0.24)
    f(-0.197, 0.928, 0, 0.316, 0.203, 0.316, 0x5a2fb0, 0.56)
    f(-0.352, 0.979, 0, 0.174, 0.17, 0.17, gold, 0.6)
    f(0, 0.526, 0, 0.858, 0.09, 0.826, band)
    f(0, 0.529, 0.451, 0.174, 0.174, 0.095, gold, 0.78)
  } else if (index === 2) {
    f(0, 0.558, -0.081, 0.15, 0.532, 0.71, band)
    f(0, 0.22, 0.456, 0.11, 0.591, 0.143, gold)
    f(0, 0.194, 0.499, 0.84, 0.13, 0.128, hood)
    f(0, 0.229, 0.573, 0.157, 0.157, 0.105, 0x18d7ff, 0.78)
  } else {
    f(0, 0.186, 0.476, 0.82, 0.16, 0.126, 0x2c953b)
    f(0, 0.27, 0.559, 0.22, 0.219, 0.075, gold, 0.79)
    f(0, 0.27, 0.606, 0.128, 0.128, 0.057, 0x51c728, 0.79)
  }
  b.bake()
  f.bake()
  function pose(t, move = 0, air = 0) {
    const stride = Math.sin(t * 13) * move
    const p = stride * (1 - air)
    head.rotation.y = Math.sin(t * 2) * 0.08 * (1 - move)
    head.rotation.x = Math.sin(t * 3.6) * 0.045 - 0.085 * air
    body.position.y = Math.abs(p) * 0.065 + Math.sin(t * 3) * 0.018 + 0.015
    body.rotation.x = move * 0.118
    body.rotation.z = p * 0.034
    arms.forEach((a, j) => {
      const d = j ? 1 : -1
      a.rotation.x = (1.13 * air + p * 0.91) * d + Math.sin(t * 2.8) * 0.048
      a.rotation.z = d * (0.11 + Math.abs(p) * 0.12 + air * 0.57)
      legs[j].rotation.x = (-0.82 * air - p * 0.81) * d
    })
    scarf.rotation.x = -0.95 + move * 0.95 + 0.16 * Math.sin(t * 8)
    scarf.rotation.y = 0.34 * Math.sin(t * 4.2)
  }
  return { root, pose, legs, arms }
}
export function lighting(scene) {
  const hemi = new T.HemisphereLight(0xfffffa, 0xccdcff, 1.97)
  const sun = new T.DirectionalLight(0xffebcb, 2.25)
  sun.position.set(-6, 11, 5)
  scene.add(hemi, sun, sun.target)
  const rim = new T.DirectionalLight(0xfff0cb, 1.12)
  rim.position.set(5, 4, -5)
  scene.add(rim)
  return { hemi, sun, rim }
}
export function preview(el, index) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true })
  el.append(renderer.domElement)
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.1, 20),
    model = hero(scene, index)
  lighting(scene)
  camera.position.set(0, 1.38, 5.38)
  camera.lookAt(0, 1.18, 0)
  const platform = blocks(scene, true)
  platform(0, -0.11, 0, 1.93, 0.22, 1.33, 0x2a60ac)
  platform(0, -0.04, 0, 1.88, 0.112, 1.28, 0x70e7ff)
  platform.bake()
  const observer = new ResizeObserver(() => {
    const w = el.clientWidth,
      h = el.clientHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(w, h, false)
  })
  observer.observe(el)
  renderer.setAnimationLoop((ms) => {
    const t = ms / 1000
    model.root.rotation.y = 0.49 * Math.sin(t * 1.4)
    model.pose(t, 0.13)
    renderer.render(scene, camera)
  })
  return () => {
    observer.disconnect()
    renderer.setAnimationLoop(null)
    release(scene)
    renderer.dispose()
    renderer.forceContextLoss()
  }
}

export function glow(parent, color, x, y, z, radius, opacity) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 96
  const ctx = canvas.getContext('2d')
  const ramp = ctx.createRadialGradient(48, 48, 0, 48, 48, 48)
  ramp.addColorStop(0, '#fff')
  ramp.addColorStop(0.4, 'rgba(255,255,255,.48)')
  ramp.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = ramp
  ctx.fillRect(0, 0, 96, 96)
  const sprite = new T.Sprite(
    new T.SpriteMaterial({
      map: new T.CanvasTexture(canvas),
      color,
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity
    })
  )
  sprite.scale.set(radius, radius, 1)
  sprite.position.set(x, y, z)
  parent.add(sprite)
  return sprite
}
