// DraBornWorld • Ay Kırığı. Coordinates are in metres, Y is up.
export const R = 64,
  H = 52,
  SEA = 10,
  SIZE = R * 2,
  SPAWN = [0.5, 13, 10.5]
export const names = [
  'Hava',
  'Çayır',
  'Toprak',
  'Kaya',
  'Çam kütüğü',
  'İğne yaprak',
  'Altın kum',
  'Kar',
  'Buz',
  'Su',
  'Gök kristali',
  'Tahta',
  'Tuğla',
  'Fener',
  'Obsidiyen',
  'Kaktüs',
  'Çatı kiremidi',
  'Kum taşı',
  'Bazalt',
  'Bakır',
  'Mermer',
  'Yosunlu taş',
  'Cam',
  'Kehribar',
  'Patika',
  'Kızıl akçaağaç',
  'Çiçekli çalı',
  'Temel',
  'Ay taşı',
  'Lacivert çini',
  'Pembe kuvars',
  'Koyu ahşap',
]
export const colors = [
  '',
  '7db63f',
  '8a573c',
  '818b9b',
  '805038',
  '358146',
  'ebc271',
  'eef9ff',
  '99d9fe',
  '339fc4',
  '2ce6dd',
  'd39050',
  'b25740',
  'ffb943',
  '312746',
  '64a846',
  'b54329',
  'e3aa66',
  '465068',
  'cb704c',
  'ece6db',
  '6e875a',
  'b8ecfa',
  'ee8b29',
  'ba9464',
  'd96231',
  '4e9a4c',
  '373543',
  'a986f2',
  '354d88',
  'f89fad',
  '543339',
]
export const blocks = names.map((_, i) => i).filter((i) => i && i !== 27)
export const npcs = [
  { x: -2.5, z: 6.5, name: 'Mira', title: 'Orman bekçisi', color: 0x34886b },
  { x: 5.5, z: 1.5, name: 'Boran', title: 'Demirci', color: 0xc1652a },
  { x: -6.5, z: -8.5, name: 'Luna', title: 'Ay kâhini', color: 0x7753c8 },
]
export const regions = ['Yaz Vadisi', 'Kırağı Dağları', 'Kehribar Çölü', 'Yağmur Ormanı', 'Kızıl Koruluk']
export const clamp = (v, a, b) => Math.max(a, Math.min(v, b))
export const solid = (b) => !!b && b !== 9
export const key = (x, y, z) => (y * SIZE + z + R) * SIZE + x + R
export const coord = (k) => [
  (k % SIZE) - R,
  Math.floor(k / (SIZE * SIZE)),
  (Math.floor(k / SIZE) % SIZE) - R,
]
export const valid = (x, y, z) => x >= -R && x < R && z >= -R && z < R && y >= 0 && y < H
export const region = (x, z) =>
  z < -23 + Math.sin(x * 0.13) * 6
    ? 1
    : x > 23 + Math.sin(z * 0.21) * 4
      ? 2
      : x < -22 + Math.cos(z * 0.17) * 4
        ? 3
        : z > 28
          ? 4
          : 0
export function rand(x, z, s = 0) {
  let n = (Math.imul(x, 374761393) + Math.imul(z, 668265263) + Math.imul(s, 15485863)) | 0
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}
const smooth = (v) => v * v * (3 - 2 * v)
function noise(x, z, s = 0) {
  let i = Math.floor(x),
    j = Math.floor(z),
    a = smooth(x - i),
    b = smooth(z - j)
  return (
    (rand(i, j, s) * (1 - a) + rand(i + 1, j, s) * a) * (1 - b) +
    (rand(i, j + 1, s) * (1 - a) + rand(i + 1, j + 1, s) * a) * b
  )
}
function terrain(x, z, r) {
  const flat = clamp((Math.max(Math.abs(x), Math.abs(z)) - 12) / 9, 0, 1)
  const peak = clamp((-z - 23) / 20, 0, 1)
  let h =
    13 +
    flat * (noise(x / 19, z / 19, 7) * 9 - 3 + noise(x / 6, z / 6, 5) * 3 - 1.6) +
    peak * (4 + noise(x / 10, z / 12) * 15)
  const river = Math.abs(z + 18 + Math.sin(x / 10) * 3)
  h = Math.min(h, 7 + river * 1.65 + Math.max(0, Math.abs(x) - 36) * 0.46)
  const pond = Math.hypot(x + 21, z - 12)
  h = Math.min(h, 6.9 + pond * 0.87)
  if (Math.abs(x) <= 13 && z >= -12 && z <= 12) h = 13
  if (Math.hypot(x - 36, z - 8) < 9) h = 14
  if (Math.hypot(x + 35, z + 31) < 9) h = 20
  return clamp(Math.floor(h), 5, 35)
}
export class World {
  constructor(edits = {}) {
    this.a = new Uint8Array(SIZE * SIZE * H)
    this.edits = { ...edits }
    this.count = Object.keys(edits).length
    this.ground = new Int16Array(SIZE * SIZE)
    const set = (x, y, z, b) => {
      if (valid(x, y, z)) this.a[key(x, y, z)] = b
    }
    for (let z = -R; z < R; z++)
      for (let x = -R; x < R; x++) {
        const r = region(x, z),
          h = terrain(x, z, r),
          top = h <= SEA + 1 ? 6 : [1, 7, 6, 1, 1][r]
        this.ground[key(x, 0, z)] = h
        for (let y = 0; y < Math.max(h, SEA); y++) {
          const raw = rand(x + y * 152, z, y)
          let b =
            y === 0
              ? 27
              : y >= h
                ? r === 1 && y === SEA - 1
                  ? 8
                  : 9
                : y === h - 1
                  ? top
                  : y >= h - 3
                    ? r === 2
                      ? 17
                      : 2
                    : raw < 0.014
                      ? 10
                      : raw < 0.045
                        ? 19
                        : y < 4
                          ? 18
                          : 3
          if (
            y > 2 &&
            y < h - 3 &&
            Math.abs(5 + Math.sin(x * 0.23) * 2 - y) < 1.8 &&
            noise(x / 7, z / 7, 93) > 0.57
          )
            b = 0
          set(x, y, z, b)
        }
      }
    const tree = (x, z, r, ht) => {
      const y = this.ground[key(x, 0, z)],
        pine = r === 1 || r === 0
      for (let j = 0; j < ht; j++) set(x, y + j, z, 4)
      for (let j = -2; j <= 2; j++) {
        let k = pine ? [2, 2, 1, 1, 0][j + 2] : j === 2 ? 1 : 2
        for (let a = -k; a <= k; a++)
          for (let b = -k; b <= k; b++) {
            if ((!a && !b && j < 0) || Math.abs(a) + Math.abs(b) > k + 1) continue
            if (pine && j >= 0 && r === 1 && Math.abs(a) + Math.abs(b) === k)
              set(x + a, y + ht + j, z + b, 7)
            else set(x + a, y + ht + j, z + b, r === 4 ? 25 : 5)
          }
      }
    }
    for (let z = -R + 2; z < R - 2; z++)
      for (let x = -R + 2; x < R - 2; x++) {
        const y = this.ground[key(x, 0, z)],
          r = region(x, z),
          f = rand(x, z, 50)
        if (
          y < 11 ||
          (Math.abs(x) < 14 && z >= -16 && z <= 13) ||
          Math.hypot(x - 36, z - 8) < 10 ||
          Math.hypot(x + 35, z + 31) < 10 ||
          (Math.abs(x) < 3 && z < -10)
        )
          continue
        if (f < (r === 3 ? 0.066 : 0.027)) {
          if (r === 2) {
            for (let j = 0; j < 3; j++) set(x, y + j, z, 15)
            set(x + 1, y + 1, z, 15)
          } else tree(x, z, r, 4 + Math.floor(rand(x, z) * 3))
        } else if (f > 0.966) set(x, y, z, f > 0.994 ? 10 : r === 2 ? 17 : r === 1 ? 3 : 26)
      }
    // The waystation, paths and bridge are ordinary editable blocks.
    for (let z = -11; z <= 11; z++)
      for (let x = -12; x <= 12; x++)
        if (Math.abs(x) < 1.4 || Math.abs(z - 3) < 1.4 || (Math.abs(x + 6) < 1.4 && z <= 4))
          set(x, 12, z, rand(x, z, 22) < 0.8 ? 24 : 2)
    for (let z = -25; z < -11; z++)
      for (let x = -2; x <= 2; x++) {
        set(x, 12, z, 11)
        if (Math.abs(x) === 2) {
          set(x, 13, z, 31)
          if (z % 4 === 0) {
            set(x, 14, z, 4)
            set(x, 15, z, 13)
          }
        }
      }
    function lodge(x, z, roof) {
      for (let a = -3; a <= 3; a++)
        for (let b = -2; b <= 2; b++) {
          set(x + a, 12, z + b, 11)
          for (let i = 0; i < 4; i++) {
            let tile = 0
            if (Math.abs(a) === 3 && Math.abs(b) === 2) tile = 4
            else if (Math.abs(a) === 3 || Math.abs(b) === 2)
              tile = i === 0 ? 21 : i === 3 ? 31 : Math.abs(a) === 2 || !b ? (i === 2 ? 13 : 22) : 11
            if (b === 2 && a === 0 && i < 3) tile = 0
            set(x + a, 13 + i, z + b, tile)
          }
        }
      for (let j = 0; j <= 3; j++)
        for (let a = -4; a <= 4; a++) {
          for (let b = -3 + j; b <= 3 - j; b++) if (Math.abs(a) === 3) set(x + a, 17 + j, z + b, 11)
          for (let sign of [-1, 1]) set(x + a, 17 + j, z + sign * (3 - j), roof)
        }
      for (let i = 0; i < 5; i++) set(x + 2, 17 + i, z - 1, 12)
      set(x, 16, z + 3, 13)
    }
    lodge(-9, -2, 16)
    lodge(9, -5, 29)
    for (let [x, z] of [
      [-5, 10],
      [12, 7],
      [-12, 5],
      [8, 11],
      [-12, -11],
      [12, -12],
      [-4, -10],
    ])
      tree(x, z, 0, 5 + Math.floor(3 * rand(x, z)))
    for (let [x, z] of [
      [-4, 2],
      [4, 5],
      [-3, -9],
      [3, -10],
      [-10, 5],
      [10, 3],
    ]) {
      for (let j = 0; j < 3; j++) set(x, 13 + j, z, j === 2 ? 13 : 31)
    }
    for (let [x, z] of [
      [-6, 7],
      [6, 7],
      [-8, 6],
      [8, 8],
      [-5, -6],
      [4, -4],
      [4, 1],
      [-7, -7],
      [7, 4],
    ]) {
      set(x, 13, z, 26)
      set(x + 1, 13, z, rand(x, z) > 0.5 ? 26 : 10)
    }
    // Suspended shrine and waterfalls
    for (let [x, y, z, k] of [
      [-17, 30, -35, 5],
      [22, 32, -43, 6],
      [41, 30, 20, 4],
      [-36, 27, 25, 3],
    ]) {
      for (let a = -k; a <= k; a++)
        for (let b = -k; b <= k; b++) {
          let d = Math.hypot(a, b)
          if (d <= k)
            for (let h = 0; h < 1 + (k - d) * 1.35; h++)
              set(x + a, y - h, z + b, !h ? 1 : h < 3 ? 2 : rand(x + a, z + b, h) < 0.14 ? 10 : 3)
        }
      for (let j = y; j >= SEA; j--) {
        if (j < y && this.get(x, j, z + k)) break
        set(x, j, z + k, 9)
      }
      for (let j = 1; j < 5; j++) set(x - 2, y + j, z, 4)
      for (let j = 4; j < 8; j++)
        for (let a = -1; a <= 1; a++)
          for (let b = -1; b <= 1; b++) if (j < 7 || (!a && !b)) set(x - 2 + a, y + j, z + b, 5)
      set(x + 2, y + 1, z, 10)
      set(x + 2, y + 2, z, 10)
    }
    for (let i = 0; i < 96; i++) {
      const a = (i * Math.PI) / 48
      if ((i + 2) % 24 < 3) continue
      for (let d = 7; d <= 8; d++)
        set(
          Math.round(Math.cos(a) * d),
          Math.round(28 + Math.sin(a) * d),
          -39,
          i % 8 === 0 ? 10 : d === 8 ? 18 : 20,
        )
    }
    for (let [x, z] of [
      [36, 8],
      [-35, -31],
    ])
      for (let a of [-5, 5])
        for (let b of [-5, 5])
          for (let j = 0; j < 6; j++) set(x + a, this.ground[key(x, 0, z)] + j, z + b, j === 5 ? 28 : 14)
    for (let k in edits) this.a[k] = edits[k]
  }
  get(x, y, z) {
    return valid(x, y, z) ? this.a[key(x, y, z)] : 0
  }
  change(x, y, z, b) {
    const k = key(x, y, z)
    if (!(k in this.edits)) this.count++
    this.a[k] = this.edits[k] = b
    this.changed?.(x, z)
  }
  floor(x, z) {
    x = Math.floor(x)
    z = Math.floor(z)
    for (let y = H - 1; y >= 0; y--) {
      let b = this.get(x, y, z)
      if (b && ![5, 25, 26, 9].includes(b)) return y + 1
    }
    return 1
  }
  free(x, y, z) {
    for (let a of [x - 0.29, x + 0.29])
      for (let b of [z - 0.29, z + 0.29])
        for (let j = Math.floor(y + 0.001); j <= Math.floor(y + 1.76); j++)
          if (solid(this.get(Math.floor(a), j, Math.floor(b)))) return false
    return true
  }
}
export function cast(w, x, y, z, dx, dy, dz, max = 6, fluid = false) {
  let a = Math.floor(x),
    b = Math.floor(y),
    c = Math.floor(z),
    prev = null
  const sx = dx < 0 ? -1 : 1,
    sy = dy < 0 ? -1 : 1,
    sz = dz < 0 ? -1 : 1
  let tx = dx ? (a + (dx > 0) - x) / dx : Infinity,
    ty = dy ? (b + (dy > 0) - y) / dy : Infinity,
    tz = dz ? (c + (dz > 0) - z) / dz : Infinity
  for (let t = 0; t <= max; ) {
    const id = w.get(a, b, c)
    if (solid(id) || (fluid && id === 9)) return { x: a, y: b, z: c, id, prev, t }
    prev = [a, b, c]
    if (tx < ty && tx < tz) {
      a += sx
      t = tx
      tx += Math.abs(1 / dx)
    } else if (ty < tz) {
      b += sy
      t = ty
      ty += Math.abs(1 / dy)
    } else {
      c += sz
      t = tz
      tz += Math.abs(1 / dz)
    }
  }
  return null
}
