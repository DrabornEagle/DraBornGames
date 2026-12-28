// Coordinates use positive Y up. One 32-bit index is shared by the mesher, saves and wire protocol.
export const N = 160,
  H = 64,
  sea = 18
export const id = (x, y, z) => x + N * (z + N * y)
export const xyz = (i) => [i % N, Math.floor(i / (N * N)), Math.floor(i / N) % N]
export const clamp = (a, b, c) => Math.max(b, Math.min(c, a))
export const dist = (x, z, a, b) => Math.hypot(x - a, z - b)
export function hash(x, z, s = 0) {
  let n = Math.imul(x, 1597334677) ^ Math.imul(z, 3812015801) ^ Math.imul(s, 2654435761)
  n = Math.imul(n ^ (n >>> 15), 2246822519)
  return ((n ^ (n >>> 13)) >>> 0) / 4294967296
}
export function noise(x, z, r = 8, s = 0) {
  x /= r
  z /= r
  const a = Math.floor(x),
    b = Math.floor(z)
  let u = x - a,
    v = z - b
  u = u * u * (3 - 2 * u)
  v = v * v * (3 - 2 * v)
  return (
    (hash(a, b, s) * (1 - u) + hash(a + 1, b, s) * u) * (1 - v) +
    (hash(a, b + 1, s) * (1 - u) + hash(a + 1, b + 1, s) * u) * v
  )
}
export const blocks = [
  'Hava',
  'Çayır',
  'Toprak',
  'Taş',
  'Su',
  'Kütük',
  'Yaprak',
  'Kar',
  'Kum',
  'Ladin',
  'Kumtaşı',
  'Kalas',
  'Tuğla',
  'Safir çatı',
  'Altın',
  'Aether kristali',
  'Kızıl çatı',
  'Kiraz çiçeği',
  'Patika',
  'Bazalt',
  'Demir',
  'Yosun',
  'Buz',
  'Fener',
  'Kaktüs',
]
export const colors = [
  '000000',
  '88bc48',
  '915d3b',
  '788091',
  '39bdda',
  '79422b',
  '47a04c',
  'eefaff',
  'f0c67a',
  '176758',
  'd68f47',
  'c2834b',
  'a3abbb',
  '285287',
  'ffc352',
  '38e4ef',
  'b6483b',
  'f790b1',
  'd3a568',
  '373146',
  'b0785b',
  '3d9366',
  '92dcee',
  'ffb947',
  '659f54',
]
export const biomes = ['Güneş Ovası', 'Kırağı Zirveleri', 'Kehribar Çölü', 'Yağmur Ormanı']
export const caves = [
  [55, 93],
  [115, 54],
  [31, 48],
  [130, 112],
]
export const landmarks = [
  ['Şafak Üssü', 80, 84],
  ['Gök Kalesi', 79, 30],
  ['Kum Sunağı', 126, 126],
  ['Yarık', 26, 35],
]
export const people = [
  ['Lyra', 78, 84, 'İlk ateş', 'Geceye yetecek odunumuz kalmadı. Ormandan üç kütük bulup getir.', 5, 3, 45],
  ['Boran', 86, 77, 'Derin ışık', 'Mağaradaki mavi damarlardan iki kristal çıkar.', 15, 2, 90],
  ['İris', 74, 38, 'Gece nöbeti', 'Surların çevresinde dört yaratık avla.', 'kills', 4, 130],
]
export const baseRadius = 19
export const atBase = (x, z) => dist(x, z, landmarks[0][1], landmarks[0][2]) <= baseRadius
export function climate(x, z) {
  const d = (noise(x, z, 18, 4) - 0.5) * 22
  return x - z > 37 + d || z < 16 + d ? 1 : x + z > 211 + d ? 2 : z - x > 42 + d ? 3 : 0
}
export function ground(x, z) {
  let k = climate(x, z)
  let h = 18 + noise(x, z, 31, 3) * 10 + noise(x, z, 10, 2) * 4 + noise(x, z, 4, 1)
  const edge = Math.max(Math.abs(x - 80), Math.abs(z - 80))
  h += Math.max(0, edge - 54) * (0.21 + noise(x, z, 13) * 0.52)
  if (k === 1) h += Math.min(1, Math.max(0, (x - z - 37) / 20)) * noise(x, z, 17) * 11
  if (k === 2) h -= 2
  let t = clamp((dist(x, z, 80, 84) - 13) / 13, 0, 1)
  h = 22 + (h - 22) * t
  const cr = dist(x, z, 80, 30)
  h += (31 - h) * clamp((23 - cr) / 10, 0, 1)
  const river = Math.min(
    Math.abs(z - 60 - 5 * Math.sin((x - 80) * 0.085)),
    Math.abs(x - 119 - 7 * Math.sin(z * 0.086)) + Math.max(0, 65 - z) * 0.5,
  )
  if (river < 11) h += (14 + river * 0.69 - h) * clamp((11 - river) / 5, 0, 1)
  for (const [a, b] of caves) {
    const d = dist(x, z, a, b)
    if (d < 6) h = Math.min(h, 10 + d * 2.6)
  }
  return Math.floor(h)
}
export class World {
  constructor(edits = []) {
    this.data = new Uint8Array(N * N * H)
    this.heights = new Uint8Array(N * N)
    this.edits = new Map(edits)
    this.dirty = new Set()
    this.generate()
    for (const [i, b] of edits) this.data[i] = b
  }
  get(x, y, z) {
    return x < 0 || x >= N || z < 0 || z >= N || y < 0 || y >= H ? 0 : this.data[id(x, y, z)]
  }
  solid(x, y, z) {
    const b = this.get(Math.floor(x), Math.floor(y), Math.floor(z))
    return b !== 0 && b !== 4
  }
  put(x, y, z, b) {
    if (x >= 0 && x < N && z >= 0 && z < N && y >= 0 && y < H) this.data[id(x, y, z)] = b
  }
  change(i, b) {
    if (i < 0 || i >= this.data.length) return
    this.data[i] = b
    this.edits.set(i, b)
    const [x, , z] = xyz(i)
    for (let a = x - 1; a <= x + 1; a++)
      for (let c = z - 1; c <= z + 1; c++)
        if (a >= 0 && a < N && c >= 0 && c < N) this.dirty.add((a >> 4) + 10 * (c >> 4))
  }
  floor(x, z, y = 63) {
    x = Math.floor(x)
    z = Math.floor(z)
    for (let j = Math.min(63, Math.floor(y)); j >= 0; j--) if (this.solid(x, j, z)) return j + 1
    return 0
  }
  generate() {
    const put = (...args) => this.put(...args)
    const box = (x, y, z, w, h, d, b) => {
      for (let i = x; i < x + w; i++)
        for (let j = y; j < y + h; j++) for (let k = z; k < z + d; k++) put(i, j, k, b)
    }
    for (let z = 0; z < N; z++)
      for (let x = 0; x < N; x++) {
        const h = ground(x, z),
          k = climate(x, z)
        this.heights[x + N * z] = h
        const tunnel = Math.min(
          ...caves.map(
            ([a, b]) =>
              Math.abs(z - b - 4 * Math.sin((x - a) * 0.22)) + 0.15 * Math.max(0, Math.abs(a - x) - 21),
          ),
        )
        const ore = hash(x, z, 55),
          dry = caves.some(([a, b]) => dist(x, z, a, b) < 6)
        for (let y = 0; y <= Math.max(h, sea); y++) {
          let b =
            y === 0
              ? 19
              : y > h
                ? dry
                  ? 0
                  : 4
                : y === h
                  ? k === 1
                    ? 7
                    : k === 2 || h <= sea
                      ? 8
                      : k === 3
                        ? 21
                        : 1
                  : y > h - 4
                    ? k === 2
                      ? 10
                      : 2
                    : 3
          if (y > 3 && y < 16) {
            const hole = tunnel + Math.abs(y - 10) * 0.79
            if (hole < 3.9 || (noise(x + y * 0.73, z + y * 0.6, 7, 9) > 0.73 && y < 12)) b = 0
            else if (ore > 0.91 && hash(x, z, y) > 0.58) b = ore > 0.965 ? 15 : 20
          }
          this.data[id(x, y, z)] = b
        }
        if (
          z >= 36 &&
          z <= 96 &&
          Math.abs(x - 80 - Math.sin((z - 76) * 0.18) * 1.4) < 1.7 + hash(x, z) * 0.7 &&
          h > sea
        )
          put(x, h, z, hash(x, z, 3) > 0.18 ? 18 : 12)
        if (z >= 76 && z <= 79 && x > 67 && x < 95 && h > sea) put(x, h, z, 18)
      }
    const tree = (x, z, k, blossom = false) => {
      const y = this.heights[x + N * z] + 1,
        r = hash(x, z, 3),
        height = 4 + Math.floor(r * 4)
      if (k === 2) {
        box(x, y, z, 1, 3, 1, 24)
        put(x + 1, y + 1, z, 24)
        put(x + 1, y + 2, z, 24)
        return
      }
      box(x, y, z, 1, height, 1, 5)
      if (k === 1) {
        for (let j = 0; j <= 6; j++) {
          let w = [3, 2, 2, 1, 2, 1, 0][j]
          for (let a = -w; a <= w; a++)
            for (let b = -w; b <= w; b++)
              if (Math.abs(a) + Math.abs(b) <= w + 1) {
                put(x + a, y + height - 3 + j, z + b, 9)
                put(x + a, y + height - 2 + j, z + b, 7)
              }
        }
      } else {
        const leaf = blossom ? 17 : k === 3 ? 9 : 6
        for (let a = -3; a <= 3; a++)
          for (let b = -3; b <= 3; b++)
            for (let j = -2; j <= 2; j++)
              if (a * a + b * b + (j * 1.35) ** 2 < 8 + hash(x + a, z + b, j) * 5)
                put(x + a, y + height + j, z + b, leaf)
        box(x, y + height - 3, z, 1, 3, 1, 5)
      }
    }
    for (let x = 3; x < N - 3; x++)
      for (let z = 3; z < N - 3; z++) {
        const k = climate(x, z),
          h = this.heights[x + N * z]
        if (
          h > sea &&
          hash(x, z, 5) < [0.015, 0.024, 0.009, 0.042][k] &&
          dist(x, z, 80, 83) > 17 &&
          dist(x, z, 80, 30) > 18 &&
          Math.abs(x - 80) > 6 &&
          caves.every(([a, b]) => dist(x, z, a, b) > 7)
        )
          tree(x, z, k, hash(x, z, 6) > 0.85)
      }
    for (const [x, z, p] of [
      [71, 85, 1],
      [91, 86, 0],
      [70, 70, 0],
      [86, 68, 1],
      [96, 79, 1],
      [73, 96, 0],
      [87, 97, 0],
    ])
      tree(x, z, 0, p)
    // Tapered watchtowers with glazed roofs, inset windows, pennants.
    function tower(x, y, z, w, h, roof) {
      for (let j = -4; j < h; j++)
        for (let i = -w; i <= w; i++)
          for (let a = -w; a <= w; a++) {
            const edge = Math.max(Math.abs(i), Math.abs(a))
            if (edge !== w) continue
            let b = j === 0 || j === h - 3 ? 3 : Math.abs(a) === w && Math.abs(i) === w ? 12 : 12
            if ((!i || !a) && j % 5 === 3) b = 23
            put(x + i, y + j, z + a, b)
          }
      box(x - w - 1, y + h - 1, z - w - 1, w * 2 + 3, 1, w * 2 + 3, 14)
      for (let j = 0; j <= w + 1; j++)
        box(x - w - 1 + j, y + h + 2 * j, z - w - 1 + j, 2 * (w - j) + 3, 2, 2 * (w - j) + 3, roof)
      box(x, y + h + 2 * w + 4, z, 1, 3, 1, 14)
      box(x + 1, y + h + 2 * w + 5, z, 3, 2, 1, 16)
    }
    function house(x, z, roof) {
      const y = 23
      box(x - 4, y - 4, z - 3, 9, 4, 7, 12)
      box(x - 4, y, z - 3, 9, 10, 7, 0)
      for (let a = -4; a <= 4; a++) {
        for (let b = -3; b <= 3; b++)
          if (Math.abs(a) == 4 || Math.abs(b) == 3) {
            const post = (Math.abs(a) % 4 === 0 && Math.abs(b) === 3) || (Math.abs(a) === 4 && b === 0)
            box(x + a, y, z + b, 1, 5, 1, post ? 5 : 11)
            if ((Math.abs(a) === 2 && Math.abs(b) === 3) || (Math.abs(a) === 4 && Math.abs(b) === 2))
              box(x + a, y + 1, z + b, 1, 2, 1, 23)
          }
        box(x + a, y + 4, z - 3, 1, 5 - Math.abs(a), 7, 11)
      }
      box(x, y, z + 3, 1, 3, 1, 0)
      for (let a = -5; a <= 5; a++) box(x + a, y + 9 - Math.abs(a), z - 4, 1, 1, 9, roof)
      box(x - 2, y + 5, z - 1, 1, 5, 1, 12)
      box(x - 5, y + 4, z - 4, 11, 1, 1, 5)
      put(x, y + 6, z + 3, 23)
    }
    house(69, 76, 16)
    house(92, 75, 13)
    for (let z = 48; z <= 72; z++) {
      const y = 22 + Math.max(0, 52 - z) + Math.round(Math.sin(((z - 48) * Math.PI) / 24) * 2)
      box(78, y, z, 5, 1, 1, 11)
      for (let x of [78, 82]) {
        put(x, y + 1, z, 5)
        if (z % 5 === 0) {
          box(x, 12, z, 1, y - 10, 1, 12)
          put(x, y + 2, z, 23)
        }
      }
    }
    for (let x = 68; x <= 92; x++) {
      if (Math.abs(x - 80) > 2) box(x, 26, 40, 1, 11, 2, 12)
      if (x % 2) put(x, 37, 40, 12)
    }
    for (let x of [68, 92]) tower(x, 31, 39, 2, 9, 13)
    tower(80, 32, 26, 4, 15, 13)
    tower(71, 32, 27, 2, 12, 13)
    tower(89, 32, 27, 2, 12, 13)
    for (let [x, z] of [
      [26, 35],
      [126, 126],
    ]) {
      const y = ground(x, z)
      box(x - 4, y, z - 4, 9, 1, 9, 19)
      box(x - 4, y + 1, z - 4, 9, 13, 9, 0)
      for (let a of [-3, 3])
        for (let b of [-3, 3]) {
          box(x + a, y + 1, z + b, 1, 4, 1, 19)
          put(x + a, y + 5, z + b, 15)
        }
      box(x, y + 1, z, 1, 2, 1, 14)
      put(x, y + 3, z, 15)
    }
    for (let [x, z] of [
      [76, 80],
      [84, 80],
      [74, 73],
      [85, 73],
      [75, 91],
      [85, 91],
    ]) {
      box(x, 22, z, 1, 2, 1, 12)
      box(x, 24, z, 1, 2, 1, 5)
      put(x, 26, z, 23)
      put(x, 27, z, 13)
    }
    // Stairways spiralling gently into the crystal galleries
    for (let [x, z] of caves) {
      for (let j = 0; j <= 17; j++) {
        const y = 10 + j
        box(x - 1, y, z + j, 3, 5, 1, 0)
        box(x - 1, y - 1, z + j, 3, 1, 1, 3)
        if (j % 4 === 0) put(x - 2, y, z + j, 23)
        if (j > 7 && y >= this.heights[x + N * (z + j)] + 1) break
      }
      for (let a of [-5, 5]) box(x + a, 8, z + Math.round(4 * Math.sin(a * 0.22)), 1, 3, 1, 15)
    }
  }
}
