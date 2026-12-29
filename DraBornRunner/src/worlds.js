// Coordinates use +x for the route, +z for right when viewed from behind.
// A seam sits on solid ground so the player can adjust to the new controls.
export const worlds = [
  {
    name: 'Şafak Adaları',
    type: 'Boyut kapıları',
    tint: '#7fffc3',
    zones: [
      [0, 'side', 'meadow'],
      [23, 'iso', 'voxel'],
      [47, 'rear', 'ruins'],
    ],
  },
  { name: 'Yitik Bahçe', type: 'Serbest keşif', tint: '#ffa2de', open: true, zones: [[0, 'iso', 'clay']] },
  {
    name: 'Kızıl Tutulma',
    type: 'Ay Canavarı',
    boss: 'moon',
    speed: 4.7,
    tint: '#ff7783',
    zones: [
      [0, 'side', 'dusk'],
      [41, 'side', 'moon'],
    ],
  },
  {
    name: 'Piksel Rıhtımı',
    type: 'Atari parkuru',
    tint: '#ffca5d',
    zones: [
      [0, 'side', 'pixel'],
      [27, 'iso', 'brick'],
      [54, 'rear', 'voxel'],
    ],
  },
  {
    name: 'Prizma Hattı',
    type: 'Işık tuzakları',
    tint: '#63eeff',
    zones: [
      [0, 'rear', 'neon'],
      [29, 'iso', 'neon'],
      [54, 'side', 'pixel'],
    ],
  },
  {
    name: 'Boşluk Dişleri',
    type: 'Girdap Yılanı',
    tint: '#cf97ff',
    boss: 'wyrm',
    speed: 5,
    zones: [
      [0, 'iso', 'violet'],
      [36, 'side', 'neon'],
      [66, 'side', 'violet'],
    ],
  },
  {
    name: 'Bulut Atlası',
    type: 'Serbest keşif',
    tint: '#ffd195',
    open: true,
    zones: [[0, 'rear', 'ruins']],
  },
  {
    name: 'Zaman Çatlağı',
    type: 'Kırılan yollar',
    tint: '#88dfed',
    zones: [
      [0, 'rear', 'brick'],
      [30, 'iso', 'clay'],
      [57, 'side', 'dusk'],
    ],
  },
  {
    name: 'Son Güneş',
    type: 'Taçlı Kor',
    tint: '#ff8954',
    boss: 'sun',
    speed: 5.25,
    zones: [
      [0, 'side', 'ember'],
      [38, 'iso', 'ember'],
      [70, 'side', 'dusk'],
    ],
  },
]
export const themes = {
  meadow: ['Gök çayırı', 0x8bdd43, 0x40854b, 0x927058, 0x605269, 0x36cad2],
  voxel: ['Kristal voksel', 0x52e8a8, 0x239885, 0x435391, 0x372e68, 0x46f6fe],
  ruins: ['Güneş kaleleri', 0xfad577, 0xe8a04f, 0xb26a45, 0x93545c, 0x64e2ff],
  clay: ['Kil ormanı', 0xf9a6ba, 0xcc70a0, 0x9762a8, 0x603e88, 0x77fff6],
  dusk: ['Alacakaranlık', 0xa39bfc, 0x5144aa, 0x423068, 0x281f47, 0xff9378],
  moon: ['Ay taşı', 0xb8c7ee, 0x555396, 0x37375a, 0x201c39, 0xff5572],
  pixel: ['16 bit', 0x9afb4a, 0x479040, 0xb57055, 0x5e345e, 0xffe36a],
  brick: ['Oyuncak tuğla', 0xffca43, 0xff8730, 0xe75b42, 0x393a81, 0xffed94],
  neon: ['Neon vektör', 0x245093, 0x21fff1, 0x142045, 0x0e102b, 0x43fff6],
  violet: ['Mor uçurum', 0x9862ee, 0x542288, 0x292549, 0x181832, 0xeb67ff],
  ember: ['Volkan', 0xffa043, 0xba432f, 0x683043, 0x331f3a, 0xffcf53],
}
export const modes = { side: '2D', iso: '2.5D', rear: '3D' }
export const runners = [
  {
    name: 'Kıvılcım',
    species: 'Gök tilkisi',
    perk: 'Dengeli koşu',
    color: '#ffb044',
    speed: 7.2,
    jump: 10.7,
    cd: 1.2,
  },
  {
    name: 'Luna',
    species: 'Ay tavşanı',
    perk: 'Yüksek sıçrama',
    color: '#ff91e6',
    speed: 6.95,
    jump: 11.4,
    cd: 1.25,
  },
  {
    name: 'Atlas',
    species: 'Fırtına ejderi',
    perk: 'Hızlı atılma',
    color: '#5deced',
    speed: 7.25,
    jump: 10.55,
    cd: 0.88,
  },
]
export function zoneAt(w, x) {
  return w.zones.filter((z) => x >= z[0]).at(-1) || w.zones[0]
}
export function makeWorld(index) {
  const w = { ...worlds[index], index, tiles: [], items: [], hazards: [] }
  function tile(x, y, z, width = 4, depth = 4, kind = '', skin) {
    const t = { x, y, z, width, depth, kind, skin: skin || zoneAt(w, x)[2], baseY: y, baseZ: z }
    w.tiles.push(t)
    if (kind === 'spike' || kind === 'saw') w.hazards.push({ x, z, y, kind })
    if (kind === 'key' || kind === 'gem') w.items.push({ x, y: y + 1.08, z, key: kind === 'key' })
    return t
  }
  if (w.open) {
    const high = index === 6
    tile(0, 0, 0, 10, 12, 'save')
    tile(8, 0.2, 0, 4, 6, 'gem')
    tile(16, 0.4, 0, 10, 10, 'save')
    tile(25, 0.25, 0, 5, 5, high ? 'saw' : 'gem')
    tile(32, 0.85, 0, 6, 6, 'key')
    for (const s of [-1, 1]) {
      tile(1, 0.25, s * 9, 5, 4, high ? 'lift' : 'gem')
      tile(5, 0.45, s * 14, 6, 5, 'gem')
      tile(12, 1, s * 14, 5, 6, high ? 'saw' : 'save')
      tile(15, 0.45, s * 8, 5, 4, 'gem')
      tile(20, 1.1, s * 14, 6, 6, 'key')
      tile(26, 0.45, s * 10, 5, 4, high ? 'lift' : 'gem')
      tile(31, 0.3, s * 6, 5, 4, '')
    }
    if (high) {
      tile(38, 1.2, -4, 4, 5, 'lift')
      tile(43, 1.65, -9, 6, 6, 'key')
    }
    tile(40, 0.3, 0, 6, 5, 'save')
    tile(48, 0.5, 0, 7, 7, 'exit')
  } else if (w.boss) {
    tile(2, 0, 0, 12, 5, 'save')
    let edge = 8
    for (let i = 1; i < 16; i++) {
      const size = i % 4 === 0 ? 7 : index === 5 ? 4.9 : index === 8 ? 4.5 : 4.7
      const gap = i % 3 === 0 ? 2.65 : index === 5 ? 1.68 : index === 8 ? 2.12 : 1.85
      const x = edge + gap + size / 2
      tile(
        x,
        i % 3 === 0 ? 0.55 : 0,
        0,
        size,
        4.4,
        i % 4 === 0
          ? 'save'
          : index === 5
            ? ['lift', 'gem', 'saw', 'break', 'gem'][i % 5]
            : index === 8
              ? ['saw', 'spike', 'break', 'gem', 'lift', 'gem'][i % 6]
              : i % 3 === 2
                ? 'spike'
                : i % 5 === 0
                  ? 'break'
                  : 'gem',
      )
      edge += size + gap
    }
    tile(edge + 6, 0, 0, 8, 6, 'exit')
  } else {
    const plans = {
      0: [
        [1, 0, 0, 10, 5, 'save'],
        [10, 0.35, 0, 4.6, 4, 'gem'],
        [16, 1, 0, 4, 4, 'gem'],
        [23, 0.5, 0, 7, 5, 'save'],
        [30, 0.7, 0, 4.2, 4, 'gem'],
        [36, 0.2, -1, 4.5, 4.5, 'spike'],
        [42, 0.5, 0, 4, 4, 'gem'],
        [48, 0.5, 0, 6, 5, 'save'],
        [55, 0.5, 0, 4, 4, 'gem'],
        [61, 0.95, 2, 4.6, 4, 'gem'],
        [67, 0.55, -0.4, 4, 4, 'lift'],
        [73, 0.4, -1, 4.6, 4, 'gem'],
        [80, 1, 0, 6, 6, 'exit'],
      ],
      3: [
        [0, 0, 0, 9, 5, 'save'],
        [8, 0.4, 0, 4, 4, 'spike'],
        [14, 0.8, 0, 4, 4, 'break'],
        [20, 1.25, 0, 4, 4, 'gem'],
        [27, 0.7, 0, 6, 5, 'save'],
        [34, 0.35, 0, 4, 5, 'saw'],
        [40, 0.85, -2, 4, 4, 'lift'],
        [47, 0.9, 0, 4, 4, 'gem'],
        [54, 0.7, 0, 6, 5, 'save'],
        [61, 0.75, -1, 4, 4, 'drift'],
        [67, 1, 1, 4, 4, 'spike'],
        [74, 1.2, 2, 4, 4, 'gem'],
        [81, 0.6, 0, 7, 6, 'exit'],
      ],
      4: [
        [0, 0, 0, 9, 5, 'save'],
        [8, 0.5, 0, 4, 4, 'drift'],
        [15, 0.9, -2, 5, 5, 'saw'],
        [22, 0.6, 1, 4.5, 4, 'gem'],
        [29, 0.4, 0, 6, 5, 'save'],
        [36, 0.4, 0, 4, 4, 'break'],
        [42, 0.5, 1, 4, 4, 'spike'],
        [48, 1, -1, 4, 4, 'gem'],
        [54, 0.5, 0, 6, 5, 'save'],
        [61, 0.4, 0, 4, 5, 'lift'],
        [67, 1, 0, 4, 4, 'break'],
        [73, 1.2, 0, 4, 4, 'spike'],
        [79, 1, 0, 5, 5, 'exit'],
      ],
      7: [
        [0, 0, 0, 9, 5, 'save'],
        [8, 0.5, 1, 4, 4, 'lift'],
        [15, 1, -2, 4.3, 4, 'break'],
        [22, 0.55, 1, 5, 5, 'saw'],
        [30, 0.8, 0, 6, 6, 'save'],
        [37, 0.7, -2, 4, 4, 'break'],
        [43, 1.1, 0, 4, 4, 'break'],
        [50, 0.8, 1, 4, 4, 'drift'],
        [57, 0.5, 0, 6, 5, 'save'],
        [64, 0.7, 0, 4, 4, 'spike'],
        [71, 0.9, 0, 4, 4, 'lift'],
        [78, 1, 0, 4, 4, 'break'],
        [85, 1.15, 0, 6, 6, 'exit'],
      ],
    }
    plans[index].forEach((row) => tile(...row))
  }
  w.exit = w.tiles.at(-1)
  w.keys = w.items.filter((i) => i.key).length
  if (!w.open)
    for (const t of w.tiles) {
      if (t.kind === 'save') w.items.push({ x: t.x + 1, y: t.y + 1, z: 0 })
      if (t.kind === 'break' || t.kind === 'spike') w.items.push({ x: t.x, y: t.y + 2.1, z: t.z })
    }
  return w
}
