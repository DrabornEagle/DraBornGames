import * as T from 'three'
import { N, H, hash, colors, clamp } from './world.js'
const sides = [
  [1, 0, 0, 0, 0, -1, 0, 1, 0],
  [-1, 0, 0, 0, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 0, 0, 0, -1],
  [0, -1, 0, 1, 0, 0, 0, 0, 1],
  [0, 0, 1, 1, 0, 0, 0, 1, 0],
  [0, 0, -1, -1, 0, 0, 0, 1, 0],
]
const corners = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
]
function atlas() {
  const c = document.createElement('canvas')
  c.width = c.height = 1024
  const g = c.getContext('2d')
  const draw = (x, y, w, h, color) => {
    g.fillStyle = color
    g.fillRect(x, y, w, h)
  }
  for (let b = 0; b < 32; b++) {
    g.save()
    g.translate((b % 8) * 128, Math.floor(b / 8) * 128)
    const base = b === 25 || b === 26 ? 2 : b === 27 ? 5 : b === 28 ? 3 : b
    draw(0, 0, 128, 128, '#' + (colors[base] || 'ffffff'))
    if (b === 25 || b === 26)
      for (let x = 0; x < 16; x++) {
        let h = Math.floor(hash(x, b) * 3 + 2) * 8
        draw(x * 8, 0, 8, h + 6, '#42270470')
        draw(x * 8, 0, 8, h, b === 25 ? '#81bd47' : '#eafaff')
      }
    if (b === 5 || b === 11 || b === 24)
      for (let i = 0; i < 16; i++) {
        const a = hash(i, b)
        draw(
          b === 11 ? 0 : i * 8,
          b === 11 ? i * 8 : 0,
          b === 11 ? 128 : 6,
          b === 11 ? 6 : 128,
          a < 0.4 ? '#14061630' : '#ffd59922',
        )
        if (b === 11 && i % 4 === 0) draw(0, i * 8, 128, 4, '#522912')
      }
    if (b === 27)
      for (let i = 0; i < 8; i++)
        draw(i * 8, i * 8, 128 - i * 16, 128 - i * 16, i === 0 ? '#583523' : i % 2 ? '#d29055' : '#ba7543')
    if ([3, 12, 19, 10, 13, 16, 28].includes(b))
      for (let j = 0; j < 4; j++)
        for (let i = -1; i < 3; i++) {
          const x = i * 64 + (j % 2) * 32,
            y = j * 32
          draw(x, y, 64, 4, '#10153050')
          draw(x, y, 4, 32, '#15193244')
          draw(x + 4, y + 4, 60, 3, '#fffbdb3a')
          draw(x + 4, y + 7, 60, 25, hash(i, j) > 0.5 ? '#13143416' : '#fffed50c')
        }
    if (b === 20 || b === 15)
      for (let i = 0; i < 10; i++) {
        const x = 8 + Math.floor(hash(i, b) * 13) * 8,
          y = 8 + Math.floor(hash(b, i) * 13) * 8
        draw(x - 4, y - 4, 24, 24, '#310f4266')
        draw(x, y, 16, 16, b === 20 ? '#ffd582' : '#c0ffff')
      }
    if (b === 23) {
      draw(0, 0, 128, 128, '#67391c')
      draw(8, 8, 112, 112, '#ff9d22')
      draw(14, 14, 100, 100, '#ffe282')
      draw(27, 27, 74, 74, '#fff7bb')
      draw(60, 0, 8, 128, '#cb6924')
      draw(0, 60, 128, 8, '#cb6924')
    }
    if (b === 14 || b === 15) {
      draw(0, 0, 128, 6, '#fff9bfaa')
      draw(0, 0, 6, 128, '#fffbcf77')
      draw(122, 6, 6, 122, '#28306955')
    }
    for (let i = 0; i < 240; i++) {
      let a = hash(i, b, 13),
        w = a < 0.7 ? 8 : 16
      g.globalAlpha = (0.019 + 0.118 * hash(i, b, 3)) * ([6, 9, 17, 1, 21].includes(b) ? 1.52 : 0.75)
      draw(
        Math.floor(hash(i, b, 1) * 16) * 8,
        Math.floor(hash(i, b, 2) * 16) * 8,
        w,
        b === 4 ? 3 : w,
        hash(i, b, 5) > 0.5 ? '#fffed8' : '#18132d',
      )
    }
    g.restore()
  }
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  tex.magFilter = T.NearestFilter
  tex.minFilter = T.NearestMipmapLinearFilter
  tex.anisotropy = 4
  return tex
}
function batch() {
  return {
    p: [],
    uv: [],
    c: [],
    idx: [],
    quad() {
      const n = this.p.length / 3
      this.idx.push(n, n + 1, n + 2, n, n + 2, n + 3)
    },
    mesh(mat) {
      if (!this.p.length) return
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(this.p, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
      geo.setAttribute('color', new T.Float32BufferAttribute(this.c, 3))
      geo.setIndex(this.idx)
      geo.computeBoundingSphere()
      return new T.Mesh(geo, mat)
    },
  }
}
function uv(buf, tile, u, v) {
  buf.uv.push(((tile % 8) + (u > 0 ? 0.982 : 0.018)) / 8, 1 - ((tile >> 3) + (v > 0 ? 0.018 : 0.982)) / 8)
}
export class Terrain {
  constructor(scene, world) {
    this.scene = scene
    this.w = world
    this.chunks = new Map()
    this.texture = atlas()
    this.land = new T.MeshBasicMaterial({ map: this.texture, vertexColors: true })
    this.lake = new T.MeshBasicMaterial({
      map: this.texture,
      vertexColors: true,
      transparent: true,
      opacity: 0.79,
      side: T.DoubleSide,
    })
    this.clock = { value: 0 }
    this.lake.onBeforeCompile = (s) => {
      s.uniforms.uClock = this.clock
      s.vertexShader =
        'uniform float uClock;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\ntransformed.y+=0.045*sin(position.x*1.4+uClock)+0.05*sin(position.z*2.7+uClock*1.8);',
        )
    }
    this.foliage = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
    this.foliage.onBeforeCompile = (s) => {
      s.uniforms.uClock = this.clock
      s.vertexShader =
        'uniform float uClock;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\ntransformed.x+=0.055*uv.y*sin(position.x+position.z+uClock*1.65);',
        )
    }
  }
  build(index) {
    const grp = this.chunks.get(index) || new T.Group()
    for (const m of grp.children) m.geometry.dispose()
    grp.clear()
    const x0 = (index % 10) * 16,
      z0 = Math.floor(index / 10) * 16,
      w = this.w
    const land = batch(),
      lake = batch(),
      plants = batch()
    const heights = new Uint8Array(22 * 22)
    for (let a = 0; a < 22; a++)
      for (let b = 0; b < 22; b++) heights[a + 22 * b] = w.floor(x0 + a - 3, z0 + b - 3)
    for (let z = z0; z < z0 + 16; z++)
      for (let x = x0; x < x0 + 16; x++) {
        const key = x - x0 + 3 + (z - z0 + 3) * 22,
          top = heights[key]
        const variety = 0.88 + hash(x, z, 65) * 0.21
        for (let y = 1; y < Math.max(19, top); y++) {
          const b = w.get(x, y, z)
          if (!b) continue
          if (y === 1 && y !== top - 1) continue
          let water = b === 4,
            buf = water ? lake : land
          const shade =
            top > y + 1
              ? 0.52
              : heights[key - 1] > y + 2 || heights[key - 24] > y + 3 || heights[key - 47] > y + 4
                ? 0.72
                : 1
          for (let f = 0; f < 6; f++) {
            const [dx, dy, dz, ux, uy, uz, vx, vy, vz] = sides[f]
            const X = x + dx,
              Y = y + dy,
              Z = z + dz
            const nb = w.get(X, Y, Z)
            if ((nb && (nb !== 4 || water)) || (water && f !== 2)) continue
            let tile = b
            if (b === 1 || b === 7) tile = f === 2 ? b : f === 3 ? 2 : b === 1 ? 25 : 26
            if (b === 5 && dy) tile = 27
            const glow = b === 15 || b === 23
            const brightness = glow
              ? 1.08
              : [0.69, 0.88, 1.12, 0.44, 0.94, 0.64][f] * shade * variety * (y < 15 ? 0.61 : 1)
            buf.quad()
            for (const [a, c] of corners) {
              const i = ux * a,
                j = uy * a,
                k = uz * a,
                l = vx * c,
                m = vy * c,
                n = vz * c
              const ao =
                glow || water
                  ? 0
                  : +w.solid(X + i, Y + j, Z + k) +
                    +w.solid(X + l, Y + m, Z + n) +
                    +w.solid(X + i + l, Y + j + m, Z + k + n)
              const light = brightness * (1 - 0.155 * ao)
              buf.p.push(
                x + 0.5 + (dx + i + l) * 0.5,
                y + 0.5 + (dy + j + m) * 0.5 - (water ? 0.13 : 0),
                z + 0.5 + (dz + k + n) * 0.5,
              )
              uv(buf, tile, a, c)
              buf.c.push(light * (f === 2 ? 1.04 : 0.94), light, light * (shade < 1 ? 1.24 : 0.98))
            }
          }
          if ((b === 1 || b === 21) && y === top - 1 && hash(x, z, 8) > 0.44) {
            const r = hash(x, z, 4),
              h = 0.21 + r * 0.36
            const flower = r > 0.78
            let X = x + 0.2 + hash(z, x, 4) * 0.6,
              Z = z + 0.2 + hash(x, z, 2) * 0.6
            for (const [a, c] of [
              [1, 0],
              [0, 1],
            ]) {
              const blade = (height, width, col, offset) => {
                plants.quad()
                for (const [i, j] of corners) {
                  let side = i * width + j * 0.045
                  plants.p.push(X + side * a, y + 1 + offset + (j > 0 ? height : 0), Z + side * c)
                  plants.uv.push(i, j > 0 ? 1 : 0)
                  plants.c.push(...col.map((q) => q * (j > 0 ? 1 : 0.55) * shade))
                }
              }
              blade(h, flower ? 0.025 : 0.055, [0.28, 0.63, 0.055], 0)
              if (flower)
                blade(
                  0.15,
                  0.1,
                  r < 0.89 ? [1.3, 0.67, 0.025] : r < 0.95 ? [1.3, 0.28, 0.3] : [1.2, 1.2, 1.2],
                  h - 0.08,
                )
              else {
                X += 0.12
                blade(h * 0.65, 0.045, [0.49, 0.8, 0.12], 0)
              }
            }
          }
        }
      }
    for (const m of [land.mesh(this.land), lake.mesh(this.lake), plants.mesh(this.foliage)]) if (m) grp.add(m)
    if (!grp.parent) this.scene.add(grp)
    this.chunks.set(index, grp)
  }
  update(x, z, time, range, start = false) {
    this.clock.value = time
    const list = []
    for (let i = 0; i < 100; i++) {
      let near = Math.hypot((i % 10) * 16 + 8 - x, Math.floor(i / 10) * 16 + 8 - z)
      const g = this.chunks.get(i)
      if (g) g.visible = near <= range + 13
      if (near <= range + 13 && (!g || this.w.dirty.has(i))) list.push([i, g ? -1 : near])
    }
    list.sort((a, b) => a[1] - b[1])
    for (let [i] of list.slice(0, start ? 16 : 2)) {
      this.build(i)
      this.w.dirty.delete(i)
    }
  }
  dispose() {
    this.texture.dispose()
    this.lake.dispose()
    this.land.dispose()
    this.foliage.dispose()
  }
}
