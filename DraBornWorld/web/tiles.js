import * as T from './three.module.min.js'
import { colors, rand, key, R, H, clamp } from './world.js'
const W = 32,
  N = 8
let atlas
const transparent = (id) => id === 9 || id === 22
const uvTile = (b, side) =>
  b === 1 && side !== 2 ? (side === 3 ? 2 : 32) : b === 4 && (side === 2 || side === 3) ? 33 : b
export function textures() {
  if (atlas) return atlas
  const c = document.createElement('canvas')
  c.width = c.height = W * N
  const g = c.getContext('2d')
  for (let id = 1; id <= 38; id++) {
    g.save()
    g.translate((id % N) * W, Math.floor(id / N) * W)
    let base = colors[id] || ['885339', 'b48046', '87b737', 'ffbf25', 'f1f2ee', 'fa7052', '67bc46'][id - 32]
    const rect = (x, y, w, h, color) => {
      g.fillStyle = color
      g.fillRect(x, y, w, h)
    }
    const speck = (x, y, v, width = 1, height = 1) =>
      rect(x, y, width, height, v > 0 ? 'rgba(255,250,204,' + v + ')' : 'rgba(15,8,32,' + -v + ')')
    if (id < 34) rect(0, 0, 32, 32, '#' + base)
    for (let y = 0; y < 32 && id < 34; y++)
      for (let x = 0; x < 32; x++) {
        const v = rand(x, y, id),
          cluster = rand(x >> 2, y >> 2, id),
          small = rand(x >> 1, y >> 1, id)
        let f = (v - 0.5) * 0.09 + (cluster - 0.5) * 0.13 + (small - 0.5) * 0.13
        if ([5, 25, 26].includes(id)) f *= 2.5
        if (id === 4 || id === 31 || id === 15) f += (rand(x >> 1, 1, id) - 0.5) * 0.37
        if (id === 1) f += (rand(x >> 1, y >> 2) - 0.5) * 0.12
        if (id === 7 || id === 6) f *= 0.55
        if (id === 32 && y < 6 + rand(x >> 1, 5) * 5) {
          rect(x, y, 1, 1, '#7db346')
          f += 0.13 - y * 0.026
        }
        speck(x, y, f)
        if (id === 26 && small > 0.92) rect(x, y, 1, 1, v > 0.46 ? '#fff2ce' : '#e5994c')
      }
    if (id === 33)
      for (let i = 2; i < 16; i += 4)
        ((g.strokeStyle = '#925e32'), g.strokeRect(i + 0.5, i + 0.5, 31 - 2 * i, 31 - 2 * i))
    if ([11, 12, 16, 17, 20, 29].includes(id)) {
      let s = id === 11 ? 6 : 8
      for (let y = 0; y < 32; y += s) {
        speck(0, y, 12 / 100, 32, 1)
        speck(0, Math.min(y + s - 1, 31), -0.42, 32, 1)
        for (let x = ((y / s) % 2) * 8; x < 32; x += 16) {
          speck(x, y, -0.33, 1, s)
          speck(x + 1, y, 0.11, 1, s - 1)
        }
      }
    }
    if ([10, 13, 14, 18, 19, 21, 23, 28, 30].includes(id)) {
      const col = {
        10: '#95fff4',
        13: '#fff0a7',
        14: '#8250bc',
        18: '#7f8192',
        19: '#7d4536',
        21: '#455e42',
        23: '#ffdc77',
        28: '#efe0ff',
        30: '#ffe9f3',
      }[id]
      for (let j = 0; j < 18; j++) {
        let x = 2 + Math.floor(rand(j, id) * 25),
          y = 2 + Math.floor(rand(id, j) * 25)
        rect(x, y, 4, 3, col)
        speck(x, y + 3, -0.27, 4)
        speck(x + 1, y, 0.4, 2)
      }
    }
    if (id === 13 || id === 22 || id === 28) {
      if (id === 22) {
        g.clearRect(0, 0, 32, 32)
        rect(1, 1, 30, 30, '#77d6f836')
      }
      for (let i of [0, 30])
        for (let horiz of [true, false])
          rect(
            horiz ? i : 0,
            horiz ? 0 : i,
            horiz ? 2 : 32,
            horiz ? 32 : 2,
            id === 13 ? '#884623' : id === 22 ? '#d4fafbc9' : '#6646ae',
          )
      if (id === 13) {
        rect(4, 4, 24, 24, '#ffe485')
        rect(7, 7, 18, 18, '#fffad1')
      }
      if (id === 22) for (let i = 0; i < 12; i++) rect(i + 6, 20 - i, 2, 2, '#f5fbff88')
    }
    if (id >= 34) {
      for (let j = 0; j < 11; j++) {
        let x = Math.floor(rand(j, id) * 26) + 3,
          height = 5 + Math.floor(rand(id, j) * 10),
          s = rand(j, j) > 0.5 ? 1 : -1
        for (let y = 0; y < height; y++)
          rect(x + s * Math.floor(y / 4), 31 - y, 2, 1, y < 5 ? '#527e2a' : j % 2 ? '#a8c842' : '#8db932')
      }
      if (id > 34)
        for (let j = 0; j < 3; j++) {
          let x = 4 + j * 10,
            y = j % 2 ? 4 : 10
          rect(x, y + 3, 2, 29 - y, '#569229')
          rect(x - 3, y, 8, 4, '#' + base)
          rect(x - 1, y - 2, 4, 8, '#' + base)
          rect(x, y + 1, 2, 2, '#ffba24')
        }
    } else if (id !== 22) {
      speck(0, 0, 0.095, 32, 1)
      speck(0, 0, 0.075, 1, 32)
      speck(0, 31, -0.11, 32, 1)
      speck(31, 0, -0.08, 1, 32)
    }
    g.restore()
  }
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  tex.magFilter = T.NearestFilter
  tex.minFilter = T.NearestMipmapLinearFilter
  tex.anisotropy = 2
  return (atlas = tex)
}
const cache = {}
export function icon(b) {
  if (cache[b]) return cache[b]
  const c = document.createElement('canvas')
  c.width = 68
  c.height = 76
  const g = c.getContext('2d')
  g.imageSmoothingEnabled = false
  function face(s, t, d) {
    const tile = uvTile(b, s)
    g.setTransform(...t)
    g.drawImage(textures().image, (tile % 8) * 32, Math.floor(tile / 8) * 32, 32, 32, 0, 0, 32, 32)
    if (d) {
      g.fillStyle = 'rgba(12,10,35,' + d + ')'
      g.fillRect(0, 0, 32, 32)
    }
  }
  face(2, [1, 0.5, -1, 0.5, 34, 3], 0)
  face(4, [1, 0.5, 0, 1.17, 2, 19], 0.15)
  face(0, [1, -0.5, 0, 1.17, 34, 35], 0.38)
  return (cache[b] = c.toDataURL())
}
// Corners counterclockwise as seen from the exposed side. Bottom, right, top, left.
const dirs = [
  [[1, 0, 0], [1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1], 0.81],
  [[-1, 0, 0], [0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0], 0.63],
  [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0], 1.13],
  [[0, -1, 0], [0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1], 0.49],
  [[0, 0, 1], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1], 0.91],
  [[0, 0, -1], [1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0], 0.68],
]
const crossed = [
  [[0, 0, 0], [0, 0, 0], [1, 0, 1], [1, 1, 1], [0, 1, 0], 1],
  [[0, 0, 0], [1, 0, 0], [0, 0, 1], [0, 1, 1], [1, 1, 0], 1],
]
function geo() {
  return { xyz: [], idx: [], col: [], uv: [] }
}
function face(data, d, x, y, z, tile, shade, w) {
  const n = data.xyz.length / 3,
    u = ((tile % 8) + 0.021) / 8,
    v = 1 - ((tile >> 3) + 0.979) / 8
  const s = 0.958 / 8
  data.idx.push(n, n + 1, n + 2, n, n + 2, n + 3)
  data.uv.push(u, v, u + s, v, u + s, v + s, u, v + s)
  const [dx, dy, dz] = d[0]
  for (let j = 1; j <= 4; j++) {
    const [a, b, c] = d[j]
    let ao = 1
    if (tile < 34 && tile !== 9 && tile !== 22 && tile !== 13 && tile !== 10) {
      const xx = x + dx,
        yy = y + dy,
        zz = z + dz
      const ox = dx ? 0 : a * 2 - 1,
        oy = dy ? 0 : b * 2 - 1,
        oz = dz ? 0 : c * 2 - 1
      const side1 = !!w.get(xx + (dx ? 0 : ox), yy + (dx ? oy : 0), zz)
      const side2 = !!w.get(xx, yy + (dz ? oy : 0), zz + (dz ? 0 : oz))
      const corner = !!w.get(xx + ox, yy + oy, zz + oz)
      ao -= side1 && side2 ? 0.49 : 0.16 * (Number(side1) + Number(side2) + Number(corner))
    }
    data.xyz.push(x + a, y + b - (tile === 9 && b && !w.get(x, y + 1, z) ? 0.12 : 0), z + c)
    const light = shade * ao
    data.col.push(light, light * (0.96 + ao * 0.04), light * (1.13 - 0.13 * ao))
  }
}
function make(data, mat) {
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(data.xyz, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(data.col, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(data.uv, 2))
  geo.setIndex(data.idx)
  geo.computeBoundingSphere()
  return new T.Mesh(geo, mat)
}
export class Landscape {
  constructor(w, scene) {
    this.scene = scene
    this.w = w
    this.meshes = new Map()
    this.dirty = new Set()
    const props = { map: textures(), vertexColors: true, alphaTest: 0.43, side: T.DoubleSide }
    this.land = new T.MeshBasicMaterial(props)
    this.water = new T.MeshBasicMaterial({
      ...props,
      transparent: true,
      opacity: 0.76,
      depthWrite: false,
      alphaTest: 0,
    })
    this.lit = new T.MeshBasicMaterial(props)
    w.changed = (x, z) => {
      for (let i = Math.floor((x - 1) / 16); i <= Math.floor((x + 1) / 16); i++)
        for (let j = Math.floor((z - 1) / 16); j <= Math.floor((z + 1) / 16); j++)
          if (i >= -4 && i <= 3 && j >= -4 && j <= 3) this.dirty.add(i + ',' + j)
    }
  }
  build(k) {
    const [cx, cz] = k.split(',').map(Number)
    const old = this.meshes.get(k)
    if (old)
      for (let mesh of old) {
        this.scene.remove(mesh)
        mesh.geometry.dispose()
      }
    const w = this.w,
      a = geo(),
      b = geo(),
      l = geo()
    for (let x = cx * 16; x < cx * 16 + 16; x++)
      for (let z = cz * 16; z < cz * 16 + 16; z++) {
        let shade = 1
        for (let y = H - 1; y > 0; y--) {
          const id = w.get(x, y, z)
          if (!id) continue
          const trans = transparent(id),
            glow = id === 13 || id === 10 || id === 28
          const tone = 0.93 + rand(x, z, y) * 0.14
          for (let i = 0; i < 6; i++) {
            const d = dirs[i],
              [dx, dy, dz] = d[0],
              other = w.get(x + dx, y + dy, z + dz)
            if (other && (!transparent(other) || other === id)) continue
            if (i === 2 && (id === 1 || id === 7)) {
              for (let q = 1; q <= 5; q++)
                if (w.get(x + q, y + q + 1, z + Math.floor(q * 0.5))) {
                  shade = 0.58
                  break
                }
            }
            face(trans ? b : glow ? l : a, d, x, y, z, uvTile(id, i), glow ? 1.25 : tone * d[5] * shade, w)
            if (i === 2 && id === 1 && !other && shade > 0.7) {
              let f = rand(x, z, 21)
              if (f < 0.26)
                for (let side of crossed)
                  face(a, side, x, y + 1, z, f < 0.045 ? 35 + (Math.abs(x * 3 + z) % 3) : 34, 1, w)
            }
          }
          if (!trans) shade = 0.79
        }
      }
    const meshes = [make(a, this.land)]
    if (b.idx.length) meshes.push(make(b, this.water))
    if (l.idx.length) meshes.push(make(l, this.lit))
    this.meshes.set(k, meshes)
    this.scene.add(...meshes)
  }
  update(pos, range, limit = 2) {
    const q = []
    for (let x = -4; x < 4; x++)
      for (let z = -4; z < 4; z++) {
        let k = x + ',' + z,
          d = Math.hypot(pos.x - x * 16 - 8, pos.z - z * 16 - 8)
        const m = this.meshes.get(k)
        if (m) for (let o of m) o.visible = d < range + 14
        if (d < range + 14 && (!m || this.dirty.has(k))) q.push([k, d - (m ? 200 : 0)])
      }
    for (const [k] of q.sort((a, b) => a[1] - b[1]).slice(0, limit)) {
      this.build(k)
      this.dirty.delete(k)
    }
  }
}
