// Coordinates are in metres. s is distance along the route (world -Z).
export const levels = [
  {
    name: 'Bulut Bahçeleri',
    theme: 'Çimen adaları',
    hint: 'Mor kristalleri topla, halkadan geç.',
    sky: 0x158ef8,
    fog: 0xbcefff,
    grass: 0x81d735,
    soil: 0xab6442,
    leaf: 0x58be35,
    accent: 0xffb123,
    route: '0 0 1 3 3 1c -1 -3m -2 1 3c 1 -1 0f'
  },
  {
    name: 'Mercan Yelkenleri',
    theme: 'Yaylar ve rüzgâr',
    hint: 'Mavi yay seni otomatik fırlatır. İleri koş!',
    sky: 0x375eed,
    fog: 0x99f6ff,
    grass: 0xffcf74,
    soil: 0xc37549,
    leaf: 0x04be8b,
    accent: 0xff5c46,
    route: '0 -2 -4m -3b -2 0c 2 4m 3 2b 1 -1c -3m -2 0f'
  },
  {
    name: 'Kızıl Tutulma',
    theme: 'Gece kaçışı',
    hint: 'Akşam çöküyor. Son bayraktan sonra durma!',
    sky: 0x6461d6,
    fog: 0xffab87,
    grass: 0xd37df7,
    soil: 0x694b97,
    leaf: 0xff795a,
    accent: 0xfc415e,
    boss: 'Ay Canavarı',
    chase: 7,
    route: '0 1 3r 3 1m -1 -2 -2c 0 2 1 -1 -2 0 1 0f'
  },
  {
    name: 'Buzul Sarayı',
    theme: 'Kaygan zemin',
    hint: 'Buzda hızını koru. Turuncu bloklar kırılır.',
    sky: 0x4664d5,
    fog: 0xc8f7ff,
    grass: 0xd9fdff,
    soil: 0x549ad4,
    leaf: 0x47cbcd,
    accent: 0x159eff,
    route: '0 0i 2i 4r 2 0c -2m -4i -4i -2r 0b 1c 2m 4r 2i 0f'
  },
  {
    name: 'Magma Atölyesi',
    theme: 'Dönen tuzaklar',
    hint: 'Alev çubuklarının üzerinden atla.',
    sky: 0x52297f,
    fog: 0xffab78,
    grass: 0x635987,
    soil: 0x573951,
    leaf: 0xfa622f,
    accent: 0xff6828,
    boss: 'Kor Girdabı',
    enemy: 'vortex',
    speed: 4.36,
    chase: 9,
    route: '0 0 2h 4r 3 1c -1m -3h -4 -3c -1 1r 3 2 0r -2 0f'
  },
  {
    name: 'Yıldız Geçidi',
    theme: 'Son tutulma',
    hint: 'Ay geri döndü. Bu kez daha hızlı!',
    sky: 0x272f85,
    fog: 0xc47dea,
    grass: 0x54f5db,
    soil: 0x4e4088,
    leaf: 0xea87ff,
    accent: 0xffcc35,
    boss: 'Ay Canavarı',
    chase: 11,
    speed: 4.92,
    route: '0 2m 3b 2 0h -2c -4r -3i -1m 1h 3 3c 1r -1 -3 -2r 0 2 1 -1 0f'
  },
  {
    name: 'Fener Limanı',
    theme: 'Yükselen iskeleler',
    hint: 'Fenerlerle birlikte yüksel. Ejderin hamlesine dikkat!',
    sky: 0xf27796,
    fog: 0xffd8a2,
    grass: 0xdd5951,
    soil: 0x65375a,
    leaf: 0xff799f,
    accent: 0xffd347,
    boss: 'Fırtına Ejderi',
    enemy: 'dragon',
    chase: 9,
    speed: 3.55,
    night: 0x17437c,
    mist: 0x585bad,
    route: '0 0v -2 -3v -1 0c 2 3v 2 0c 0 2v 3 2 0v -2 -2v 0f'
  },
  {
    name: 'Şeker Bulutu',
    theme: 'Jöle sıçrayışı',
    hint: 'Pembe jöleye bas. Uzun atlayış boyunca ileri git!',
    sky: 0x7964f5,
    fog: 0xffceec,
    grass: 0xff91cc,
    soil: 0xae665c,
    leaf: 0x83e2c4,
    accent: 0x46efdd,
    boss: 'Jöle Kral',
    enemy: 'jelly',
    chase: 10,
    speed: 3.55,
    night: 0x632467,
    mist: 0xef70aa,
    route: '0 0j 1 3 2j 0c -2 -3m -2j 0 2c 3j 2 0 -2j 0f'
  },
  {
    name: 'Mercan Çukuru',
    theme: 'Su altında süzül',
    hint: 'Suda daha uzun süzülürsün. Kristaller ahtapotu yavaşlatır.',
    sky: 0x08438b,
    fog: 0x1bd4d8,
    grass: 0x53ebbd,
    soil: 0x315685,
    leaf: 0xff6792,
    accent: 0x99fff8,
    boss: 'Dip Kâbusu',
    enemy: 'kraken',
    chase: 9,
    speed: 4.25,
    night: 0x070b42,
    mist: 0x096497,
    gravity: 18,
    route: '0 -1 -3 0v 2 2c 0 -2v -3 -1c 1 3 2 0 -2 -3 0 1f'
  },
  {
    name: 'Batık Kumlar',
    theme: 'Batan basamaklar',
    hint: 'Kumda oyalanma. Akrep aralıklı olarak hızlanır.',
    sky: 0x279bdd,
    fog: 0xffdfaf,
    grass: 0xffce64,
    soil: 0xbb5636,
    leaf: 0x56aa6a,
    accent: 0x18d7d7,
    boss: 'Kehribar Akrep',
    enemy: 'scorpion',
    chase: 10,
    speed: 3.7,
    night: 0x7a245d,
    mist: 0xe88452,
    route: '0 1q 3q 2 0 -1c -3q -3m -1q 1 2c 1q 0 -2q -3 -1q 1 2q 0f'
  },
  {
    name: 'Neon Ekspres',
    theme: 'Hız rayları',
    hint: 'Yeşil oklardan ileri zıpla. Hızınla geniş boşluğu aş!',
    sky: 0x14134e,
    fog: 0x844bdc,
    grass: 0x5453b0,
    soil: 0x171943,
    leaf: 0x27c6ff,
    accent: 0xff54c5,
    boss: 'Ray Avcısı',
    enemy: 'train',
    chase: 10,
    speed: 4.45,
    night: 0x050836,
    mist: 0x352a92,
    route: '0 0z 0 2 3z 3c 1m -1z -2 -4 -2c 0z 1 2v 1 -1z -1 0f'
  },
  {
    name: 'Gök Kovanı',
    theme: 'Bal kalkanı',
    hint: 'Altın peteklerden kalkan al. Kraliçenin saldırısını savuştur!',
    sky: 0x0da6bd,
    fog: 0xfff1af,
    grass: 0xffbd23,
    soil: 0xa64d1d,
    leaf: 0xf78834,
    accent: 0xffea6d,
    boss: 'Zırhlı Kraliçe',
    enemy: 'queen',
    chase: 11,
    speed: 4.2,
    night: 0x251046,
    mist: 0xb43979,
    route: '0 1v 3 2j 0 -2c -3r -1 1m 3v 3 1c 0k -2 -3r -1v 1 2k 3 1 0f'
  }
]
export const heroes = [
  {
    name: 'Kıvılcım',
    role: 'Tilki gezgin',
    color: '#ff922e',
    coat: 0x09b5c9,
    hood: 0xff781b,
    scarf: 0xff3032
  },
  {
    name: 'Luna',
    role: 'Yıldız büyücüsü',
    color: '#b88fff',
    coat: 0x6637cf,
    hood: 0x5932ae,
    scarf: 0xff75bf
  },
  { name: 'Atlas', role: 'Gök şövalyesi', color: '#66d2ff', coat: 0x2159c5, hood: 0x93b9ea, scarf: 0x226aff },
  {
    name: 'Filiz',
    role: 'Orman koruyucusu',
    color: '#5aea99',
    coat: 0x118960,
    hood: 0x54c945,
    scarf: 0xffb31e
  }
]
export function route(index) {
  let height = 0,
    s = 0
  const blocks = []
  for (const [i, token] of levels[index].route.split(' ').entries()) {
    const type = token.match(/[a-z]/)?.[0] || 'n',
      last = blocks[i - 1]
    const special = !i || type === 'f' || type === 'c'
    const w = special ? 5.8 : type === 'h' ? 5 : index === 0 ? 4.1 : 3.7
    const d = special ? 5.2 : type === 'h' ? 4.8 : index === 0 ? 3.9 : 3.65
    if (last) {
      const gap = { b: 4.1, j: 5.25, z: 4.42 }[last.type] ?? (index === 0 ? 1.3 : index === 8 ? 3.47 : 1.68)
      s += (last.d + d) / 2 + gap
      height += last.type === 'b' ? 1.65 : special ? 0 : [0.32, 0.55, 0, -0.55, -0.32, 0][i % 6]
    }
    blocks.push({
      i,
      x: parseInt(token),
      s,
      y: height,
      w,
      d,
      type,
      gem: !special && !'hk'.includes(type) && i % 2 === 1
    })
  }
  return blocks
}
export const offset = (b, t) => (b.type === 'm' ? 1.32 * Math.sin(t * 1.55 + b.i) : 0)
export const fmt = (t) =>
  String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(Math.floor(t % 60)).padStart(2, '0')

export const heightAt = (b, t) =>
  b.y + (b.type === 'v' ? 0.62 * Math.sin(1.85 * t + b.i * 2) : 0) - (b.sink || 0)
