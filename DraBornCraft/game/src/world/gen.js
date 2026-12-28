// Kartalya kıtası: tohumdan deterministik dünya üretimi (hem worker hem ana iş parçacığı kullanır)
import { CS, CH, SEA, ID, OPAQUE, val } from './blocks.js';
import { Noise, hash2, rng, clamp, lerp, smooth } from './noise.js';

export const BIO = { OCEAN: 0, BEACH: 1, PLAINS: 2, FOREST: 3, BLOSSOM: 4, AUTUMN: 5, RAIN: 6, DESERT: 7, SNOW: 8, PEAKS: 9, ASH: 10, MOUNT: 11 };
// weather: rain | snow | sand | ash | none — wet: yağış sıklığı
export const BIOMES = [
  { name: 'Yutan Deniz', c: '#2a63ad', weather: 'rain', wet: .4, mus: 'sea', temp: 0 },
  { name: 'Altın Kıyı', c: '#ead9a0', weather: 'rain', wet: .2, mus: 'sea', temp: 0 },
  { name: 'Yaz Ovası', c: '#79b84a', weather: 'rain', wet: .3, mus: 'day', temp: 0 },
  { name: 'Bilge Orman', c: '#4f9138', weather: 'rain', wet: .4, mus: 'day', temp: 0 },
  { name: 'Kiraz Vadisi', c: '#eaa6c6', weather: 'none', wet: 0, mus: 'day', temp: 0 },
  { name: 'Güz Korusu', c: '#cf8a35', weather: 'rain', wet: .35, mus: 'day', temp: 0 },
  { name: 'Yağmur Ormanı', c: '#2f8a30', weather: 'rain', wet: .8, mus: 'rain', temp: 0 },
  { name: 'Kızgın Çöl', c: '#e6cd86', weather: 'sand', wet: .45, mus: 'desert', temp: 1 },
  { name: 'Ak Tundra', c: '#eef4fb', weather: 'snow', wet: .65, mus: 'snow', temp: -1 },
  { name: 'Kışkanat Dorukları', c: '#c4def4', weather: 'snow', wet: .9, mus: 'snow', temp: -1 },
  { name: 'Kül Diyarı', c: '#5a4f52', weather: 'ash', wet: .8, mus: 'ash', temp: 1 },
  { name: 'Gökdağlar', c: '#8d9094', weather: 'snow', wet: .3, mus: 'day', temp: 0 },
];
export const WORLD_R = 720;
const $ = ID, idx = (x, y, z) => (y << 8) | (z << 4) | x;

export class Gen {
  constructor(seed) {
    this.seed = seed >>> 0;
    this.a = new Noise(seed); this.b = new Noise(seed + 101); this.c = new Noise(seed + 202); this.d = new Noise(seed + 303);
    const r = rng(seed + 7), j = n => Math.round((r() - .5) * n);
    const S = this.sites = [
      { id: 'village', type: 'village', name: 'Kartalkale', x: 0, z: 0, r: 36, b: 66, h: 37 },
      { id: 'camp_n', type: 'camp', name: 'Ayaz Obası', x: j(60), z: -275 + j(20), r: 11, b: 24, bio: 'n' },
      { id: 'camp_s', type: 'camp', name: 'Serap Obası', x: j(60), z: 275 + j(20), r: 11, b: 24, bio: 's' },
      { id: 'camp_e', type: 'camp', name: 'Yağmur Obası', x: 275 + j(20), z: j(60), r: 11, b: 24, bio: 'e' },
      { id: 'camp_w', type: 'camp', name: 'Köz Obası', x: -275 + j(20), z: j(60), r: 11, b: 24, bio: 'w' },
      { id: 'lair_dragon', type: 'lair', boss: 'dragon', name: 'Kışkanat Tahtı', x: j(80), z: -440 + j(30), r: 21, b: 40, bio: 'n' },
      { id: 'lair_worm', type: 'lair', boss: 'worm', name: 'Yutulmuş Arena', x: j(80), z: 435 + j(30), r: 24, b: 40, bio: 's' },
      { id: 'lair_spider', type: 'lair', boss: 'spider', name: 'Ağ Tapınağı', x: 430 + j(30), z: j(80), r: 20, b: 36, bio: 'e' },
      { id: 'lair_titan', type: 'lair', boss: 'titan', name: 'Magmadon Krateri', x: -440 + j(30), z: j(80), r: 0, b: 0, h: 56, bio: 'w', volcano: true },
      { id: 'altar', type: 'altar', boss: 'storm', name: 'Fırtına Sunağı', x: 285 + j(30), z: -285 + j(30), r: 20, b: 40, bio: 'x' },
    ];
    this.volc = S.find(s => s.volcano);
    this.flats = [];
    const tmp = {};
    for (const s of S) { if (s.h === undefined) { this.raw(s.x, s.z, tmp); s.h = clamp(Math.round(tmp.h), SEA + 4, s.id === 'lair_dragon' ? 62 : 46); } if (s.r) this.flats.push(s); }
    this.o = {};
  }
  site(id) { return this.sites.find(s => s.id === id); }

  raw(x, z, o) {
    const { a, b, c, d } = this;
    const wx = x + a.n2(x / 170, z / 170) * 48, wz = z + b.n2(x / 170, z / 170) * 48, ax = Math.abs(wx) * .55, az = Math.abs(wz) * .55;
    const sN = -wz - ax, sS = wz - ax, sE = wx - az, sW = -wx - az;
    const wN = smooth(185, 250, sN), wS = smooth(185, 250, sS), wE = smooth(185, 250, sE), wW = smooth(185, 250, sW), wC = clamp(1 - wN - wS - wE - wW);
    const f1 = a.fbm(x / 150, z / 150, 4), r2 = Math.sqrt(x * x + z * z);
    const mm = smooth(.12, .55, d.n2(x / 330, z / 330)) * smooth(110, 170, r2), rid = c.ridge(x / 190, z / 190, 4);
    let h = 0;
    if (wC > 0) h += wC * (36 + f1 * 7 + mm * rid * rid * 44);
    const pk = smooth(300, 400, sN);
    if (wN > 0) h += wN * (38 + f1 * 8 + pk * (8 + c.ridge(x / 85, z / 85, 4) ** 2 * 32));
    if (wE > 0) h += wE * (36 + f1 * 6 + b.fbm(x / 48, z / 48, 3) * 7);
    if (wS > 0) h += wS * (35 + (1 - Math.abs(b.n2(x / 75, z / 42 + x / 160))) * 7 + f1 * 4);
    if (wW > 0) h += wW * (36 + f1 * 6 + c.ridge(x / 70, z / 70, 3) * 7);
    let bio = BIO.PLAINS;
    const m = Math.max(wN, wS, wE, wW);
    if (m > .5) bio = m === wN ? (pk > .5 ? BIO.PEAKS : BIO.SNOW) : m === wE ? BIO.RAIN : m === wS ? BIO.DESERT : BIO.ASH;
    else {
      const q = b.n2(x / 240 + 9, z / 240), w = c.n2(x / 220 - 5, z / 220);
      if (mm * rid * rid > .5) bio = BIO.MOUNT;
      else if (r2 > 80) bio = w > .34 ? BIO.AUTUMN : q > .12 ? BIO.FOREST : q < -.4 ? BIO.BLOSSOM : BIO.PLAINS;
    }
    // nehirler
    const rm = (1 - clamp(wS + wW)) * smooth(80, 110, r2);
    if (rm > 0) { const rv = Math.abs(d.n2(x / 340 + 40, z / 340)); const t = (1 - smooth(.018, .085, rv)) * rm; if (t > 0) h = lerp(h, SEA - 4, t * smooth(66, 48, h)); }
    // kıta kenarı
    const edge = smooth(545, 680, r2 + a.n2(x / 140 + 7, z / 140) * 55 + b.n2(x / 50, z / 50) * 14);
    if (edge > 0) { h = lerp(h, 13 + f1 * 3, edge); }
    // volkan
    const v = this.volc;
    if (v) {
      const dx = x - v.x, dz = z - v.z, dv = Math.sqrt(dx * dx + dz * dz);
      if (dv < 110) {
        const k = dv + a.n2(x / 22, z / 22) * 4; let vh = 36 + 40 * clamp(1 - (k - 24) / 80) ** 1.35;
        if (k < 24) vh = 56 + smooth(17, 25, k) * 20;
        const ang = Math.abs(Math.atan2(dz, dx)); // doğuya açılan geçit
        if (ang * dv < 5 + a.n2(x / 9, z / 9) && dv > 10) vh = Math.min(vh, 56 - clamp((dv - 24) / 76) * 19);
        h = Math.max(vh, dv > 85 ? lerp(vh, h, (dv - 85) / 25) : vh); if (dv > 85) h = lerp(vh, h, clamp((dv - 85) / 25));
        if (dv < 100) bio = BIO.ASH;
      }
    }
    if (h < SEA - 1 && edge > .25) bio = BIO.OCEAN;
    else if (h <= SEA + 1.4 && (bio === BIO.PLAINS || bio === BIO.FOREST || bio === BIO.RAIN || bio === BIO.BLOSSOM || bio === BIO.AUTUMN || bio === BIO.DESERT || (edge > .3 && bio !== BIO.SNOW && bio !== BIO.PEAKS))) bio = BIO.BEACH;
    o.h = h; o.bio = bio; o.edge = edge;
    return o;
  }
  col(x, z, o) {
    this.raw(x, z, o);
    o.flat = null;
    for (const s of this.flats) {
      const dx = x - s.x, dz = z - s.z, d2 = dx * dx + dz * dz;
      if (d2 < s.b * s.b) {
        const d = Math.sqrt(d2), t = smooth(s.b, s.r, d); o.h = lerp(o.h, s.h, t);
        if (d < s.r) { o.flat = s; if (o.bio <= BIO.BEACH) o.bio = s.bio === 's' ? BIO.DESERT : s.bio === 'n' ? BIO.SNOW : BIO.PLAINS; }
      }
    }
    o.h = clamp(Math.round(o.h), 3, CH - 12);
    return o;
  }
  height(x, z) { return this.col(Math.floor(x), Math.floor(z), this.o).h; }
  biome(x, z) { return this.col(Math.floor(x), Math.floor(z), this.o).bio; }

  chunk(cx, cz) {
    const D = new Uint16Array(CS * CS * CH), bios = new Uint8Array(256), H = new Uint8Array(256), o = {}, bx = cx * CS, bz = cz * CS;
    const { a, b, c } = this;
    // mağara yoğunluk ızgarası
    const G = 5, GYN = CH / 4 + 1, g1 = new Float32Array(G * G * GYN), g2 = new Float32Array(G * G * GYN), g3 = new Float32Array(G * G * GYN);
    for (let y = 0, i = 0; y < GYN; y++) for (let z = 0; z < G; z++) for (let x = 0; x < G; x++, i++) {
      const X = bx + x * 4, Y = y * 4, Z = bz + z * 4;
      if (Y > 72) { g1[i] = g2[i] = 1; continue; }
      g1[i] = a.n3(X / 46, Y / 26, Z / 46); g2[i] = b.n3(X / 46 + 31, Y / 26, Z / 46); g3[i] = c.n3(X / 62, Y / 30, Z / 62);
    }
    const samp = (g, x, y, z) => {
      const xi = x >> 2, yi = y >> 2, zi = z >> 2, fx = (x & 3) / 4, fy = (y & 3) / 4, fz = (z & 3) / 4, i = yi * 25 + zi * 5 + xi;
      return lerp(lerp(lerp(g[i], g[i + 1], fx), lerp(g[i + 5], g[i + 6], fx), fz), lerp(lerp(g[i + 25], g[i + 26], fx), lerp(g[i + 30], g[i + 31], fx), fz), fy);
    };
    for (let z = 0; z < 16; z++) for (let x = 0; x < 16; x++) {
      const X = bx + x, Z = bz + z; this.col(X, Z, o);
      const h = o.h, bio = o.bio, k = z * 16 + x; bios[k] = bio; H[k] = h;
      let top = $.grass, sub = $.dirt, deep = $.stone, th = 3 + ((hash2(X, Z, 3) * 2) | 0);
      switch (bio) {
        case BIO.OCEAN: top = sub = h < 18 ? $.gravel : $.sand; break;
        case BIO.BEACH: top = sub = $.sand; break;
        case BIO.BLOSSOM: top = $.blossom_grass; break;
        case BIO.AUTUMN: top = $.autumn_grass; break;
        case BIO.RAIN: top = $.jungle_grass; if (hash2(X, Z, 5) < .08) top = $.moss; break;
        case BIO.DESERT: top = sub = b.n2(X / 90, Z / 90) > .45 ? $.red_sand : $.sand; th = 5; if (h > 0) deep = $.stone; break;
        case BIO.SNOW: top = $.snow_grass; break;
        case BIO.PEAKS: top = h > 58 ? $.snow : $.snow_grass; sub = h > 54 ? $.packed_ice : $.dirt; break;
        case BIO.ASH: top = sub = $.ash; deep = $.basalt; if (hash2(X >> 1, Z >> 1, 8) < .05) top = $.magma; else if (a.n2(X / 18, Z / 18) > .5) top = sub = $.basalt; break;
        case BIO.MOUNT: if (h > 66) { top = $.snow; sub = $.stone; } else if (h > 52 || a.n2(X / 12, Z / 12) > .3) top = sub = $.stone; break;
      }
      if (h < SEA && top !== $.sand && top !== $.gravel && bio !== BIO.ASH) top = h > SEA - 4 ? $.sand : ($.gravel);
      const ent = c.n2(X / 95 + 50, Z / 95) > .32 && h > SEA + 2 && !o.flat, dry = h > SEA + 1;
      for (let y = 0; y <= h; y++) {
        let v = y === 0 || (y < 3 && hash2(X, Z, y + 40) < .5) ? $.bedrock : y === h ? top : y > h - th ? sub : deep;
        if (bio === BIO.DESERT && y <= h - th && y > h - th - 5) v = $.sandstone;
        if (deep === $.basalt && y < h - 14) v = $.stone;
        if (v !== $.bedrock && y > 2 && y < 72 && (y < h - 5 || (ent && dry)) && !(o.flat && y > h - 9)) {
          const p = samp(g1, x, y, z), q = samp(g2, x, y, z), w = y > h - 6 ? .008 : .0135;
          if (p * p + q * q < w || (y < 34 && samp(g3, x, y, z) > .46)) v = y < 8 ? $.lava : 0;
        }
        D[idx(x, y, z)] = v;
      }
      if (h < SEA) for (let y = h + 1; y <= SEA; y++) D[idx(x, y, z)] = bio === BIO.ASH ? $.lava : (y === SEA && (bio === BIO.SNOW || bio === BIO.PEAKS)) ? $.ice : $.water;
      const v = this.volc, dv = Math.hypot(X - v.x, Z - v.z);
      if (dv < 17) { const inner = dv > 13.5 && dv < 16.2 && Math.abs(Math.atan2(Z - v.z, X - v.x)) > .35; D[idx(x, h, z)] = inner ? $.lava : hash2(X, Z, 1) < .16 ? $.magma : $.basalt; if (inner) D[idx(x, h - 1, z)] = $.basalt; }
      else if (dv < 80 && h > 40 && hash2(X >> 1, Z >> 2, 12) < .07) D[idx(x, h, z)] = $.magma;
    }
    this.ores(D, cx, cz, bios, H);
    const put = (X, Y, Z, v, soft) => {
      const x = X - bx, z = Z - bz; if (x < 0 || z < 0 || x > 15 || z > 15 || Y < 1 || Y >= CH) return;
      const i = idx(x, Y, z); if (soft) { const w = D[i] & 1023; if (w !== 0 && w !== $.tall_grass && w !== $.fern && w !== $.snow && !(soft === 2 && !OPAQUE[w])) return; } D[i] = v;
    };
    this.plants(D, bx, bz, bios, H, put, o);
    this.structs(cx, cz, put, o);
    this.caveDeco(D, bx, bz, bios, H);
    return { D, bios };
  }
  ores(D, cx, cz, bios, H) {
    const r = rng(hash2(cx, cz, this.seed + 1) * 4294967296), bio = bios[136];
    const vein = (n, id, lo, hi, sz) => {
      for (let i = 0; i < n; i++) {
        let x = (r() * 16) | 0, z = (r() * 16) | 0, y = lo + ((r() * (hi - lo)) | 0);
        for (let k = 0; k < sz; k++) {
          if (x >= 0 && x < 16 && z >= 0 && z < 16 && y > 1 && y < CH) { const j = idx(x, y, z), w = D[j]; if (w === $.stone || w === $.basalt) D[j] = id; }
          const t = (r() * 6) | 0; if (t === 0) x++; else if (t === 1) x--; else if (t === 2) y++; else if (t === 3) y--; else if (t === 4) z++; else z--;
        }
      }
    };
    vein(13, $.coal_ore, 6, 70, 9); vein(10, $.iron_ore, 4, 54, 6); vein(bio === BIO.DESERT ? 6 : 3, $.gold_ore, 4, 30, 5);
    vein(2, $.diamond_ore, 3, 17, 4); vein(bio === BIO.ASH ? 6 : bio === BIO.DESERT ? 2 : 1, $.ruby_ore, 4, bio === BIO.ASH ? 50 : 24, 4);
    vein(bio === BIO.PEAKS ? 3 : 1, $.moon_ore, 3, bio === BIO.PEAKS ? 40 : 14, 3); vein(3, $.gravel, 8, 50, 14); vein(2, $.clay, 22, 34, 10);
    if (bio === BIO.RAIN) vein(8, $.mossy, 8, 44, 12);
  }
  caveDeco(D, bx, bz, bios, H) {
    for (let z = 0; z < 16; z++) for (let x = 0; x < 16; x++) {
      const k = z * 16 + x, bio = bios[k], top = Math.min(H[k] - 5, 60);
      for (let y = 5; y < top; y++) {
        const i = idx(x, y, z); if (D[i] !== 0 || !OPAQUE[D[i - 256] & 1023]) continue;
        const q = hash2(bx + x + y * 57, bz + z - y * 91, this.seed + 9);
        if (q < .006) D[i] = $.crystal; else if (q < .02) D[i] = $.mushroom_glow; else if (q < .026) D[i] = $.mushroom_red;
        else if (q > .985 && bio !== BIO.DESERT) D[i] = y < 30 ? $.web : 0;
        else if (q > .97) D[i - 256] = bio >= BIO.SNOW && bio <= BIO.PEAKS ? $.packed_ice : bio === BIO.ASH ? $.magma : $.mossy;
      }
    }
  }
  plants(D, bx, bz, bios, H, put, o) {
    const S = this.seed;
    for (let z = 0; z < 16; z++) for (let x = 0; x < 16; x++) {
      const k = z * 16 + x, h = H[k], X = bx + x, Z = bz + z; if (h < SEA || h > CH - 14) continue;
      const g = D[idx(x, h, z)], q = hash2(X, Z, S + 20); if (!OPAQUE[g] || D[idx(x, h + 1, z)]) continue;
      if (X * X + Z * Z < 34 * 34) continue;
      const patch = this.c.n2(X / 24, Z / 24); let v = 0;
      switch (bios[k]) {
        case BIO.PLAINS: if (q < .16 + patch * .12) v = $.tall_grass; else if (q > .985) v = [$.poppy, $.daisy, $.tulip, $.bluebell][(hash2(X >> 3, Z >> 3, 2) * 4) | 0]; else if (q > .982) v = $.berry_bush; break;
        case BIO.FOREST: if (q < .12) v = $.tall_grass; else if (q < .2) v = $.fern; else if (q > .99) v = $.mushroom_red; else if (q > .982) v = $.berry_bush; else if (q > .972) v = $.bluebell; break;
        case BIO.BLOSSOM: if (q < .1) v = $.tall_grass; else if (q > .9) v = patch > 0 ? $.tulip : $.daisy; break;
        case BIO.AUTUMN: if (q < .1) v = $.fern; else if (q > .98) v = $.mushroom_red; else if (q > .965) v = $.berry_bush; break;
        case BIO.RAIN: if (q < .3) v = $.fern; else if (q < .4) v = $.tall_grass; else if (q > .985) v = $.mushroom_glow; else if (q > .965) v = $.tulip; break;
        case BIO.DESERT: if (q < .008) v = $.dead_bush; break;
        case BIO.SNOW: if (q < .02) v = $.fern; else if (q < .026) v = $.berry_bush; break;
        case BIO.ASH: if (q < .012) v = $.dead_bush; break;
        case BIO.MOUNT: if (g === $.grass && q < .1) v = $.tall_grass; break;
      }
      if (v) D[idx(x, h + 1, z)] = v;
    }
    const C = 6;
    for (let gz = Math.floor((bz - 6) / C); gz <= Math.floor((bz + 21) / C); gz++) for (let gx = Math.floor((bx - 6) / C); gx <= Math.floor((bx + 21) / C); gx++) {
      const q = hash2(gx, gz, S + 31); if (q > .8) continue;
      const X = gx * C + ((hash2(gx, gz, S + 32) * C) | 0), Z = gz * C + ((hash2(gx, gz, S + 33) * C) | 0);
      if (X < bx - 6 || X > bx + 21 || Z < bz - 6 || Z > bz + 21) continue;
      this.col(X, Z, o); const { h, bio } = o; if (h < SEA + 1 || o.flat || h > 70) continue;
      if (this.volc && Math.hypot(X - this.volc.x, Z - this.volc.z) < 90) continue;
      const r = rng(hash2(X, Z, S + 34) * 4294967296), dens = this.d.n2(X / 60, Z / 60), T = Trees;
      switch (bio) {
        case BIO.PLAINS: if (q < .05 + Math.max(0, dens) * .12) (r() < .2 ? T.birch : T.oak)(put, X, h, Z, r); break;
        case BIO.FOREST: if (q < .52 + dens * .2) (r() < .3 ? T.birch : r() < .16 ? T.big : T.oak)(put, X, h, Z, r); break;
        case BIO.BLOSSOM: if (q < .22) T.cherry(put, X, h, Z, r); break;
        case BIO.AUTUMN: if (q < .42) T.oak(put, X, h, Z, r, $.autumn_leaves); break;
        case BIO.RAIN: if (q < .62) (r() < .45 ? T.jungle : T.bush)(put, X, h, Z, r); break;
        case BIO.DESERT: if (q < .07) T.cactus(put, X, h, Z, r); break;
        case BIO.SNOW: if (q < .24 + dens * .2) T.pine(put, X, h, Z, r, true); break;
        case BIO.PEAKS: if (h < 54 && q < .14) T.pine(put, X, h, Z, r, true); else if (q < .05) T.spike(put, X, h, Z, r); break;
        case BIO.ASH: if (q < .08) T.dead(put, X, h, Z, r); break;
        case BIO.MOUNT: if (h < 56 && q < .16) T.pine(put, X, h, Z, r, false); break;
        case BIO.BEACH: if (h > SEA && q < .07) T.palm(put, X, h, Z, r); break;
      }
    }
  }
  // 88 blokluk ızgarada rastgele yapılar
  cell(gx, gz) {
    const S = this.seed, C = 88; if (hash2(gx, gz, S + 50) > .62) return null;
    const x = gx * C + 16 + ((hash2(gx, gz, S + 51) * 56) | 0), z = gz * C + 16 + ((hash2(gx, gz, S + 52) * 56) | 0), o = {};
    this.col(x, z, o); if (o.h < SEA + 2 || o.h > 66 || o.flat || x * x + z * z < 95 * 95) return null;
    for (const s of this.sites) if (Math.hypot(s.x - x, s.z - z) < (s.b || 100) + 14) return null;
    const q = hash2(gx, gz, S + 53), b = o.bio;
    const type = b === BIO.DESERT ? (q < .5 ? 'pyramid' : 'ruin') : b === BIO.SNOW || b === BIO.PEAKS ? (q < .5 ? 'igloo' : 'tower') : b === BIO.ASH ? 'tower' : b === BIO.RAIN ? (q < .6 ? 'temple' : 'ruin') : q < .35 ? 'ruin' : q < .65 ? 'tower' : 'dungeon';
    return { type, x, z, h: o.h, bio: b, seed: (hash2(gx, gz, S + 54) * 4294967296) >>> 0 };
  }
  structs(cx, cz, put, o) {
    const x0 = cx * 16, z0 = cz * 16, near = (s, r) => s.x + r >= x0 && s.x - r < x0 + 16 && s.z + r >= z0 && s.z - r < z0 + 16;
    for (const s of this.sites) if (near(s, 34)) Build[s.type](put, s, this);
    const C = 88;
    for (let gz = Math.floor((z0 - 14) / C); gz <= Math.floor((z0 + 30) / C); gz++) for (let gx = Math.floor((x0 - 14) / C); gx <= Math.floor((x0 + 30) / C); gx++) {
      const s = this.cell(gx, gz); if (s && near(s, 13)) Build[s.type](put, s, this);
    }
  }
}

const leafBlob = (put, x, y, z, rx, ry, L, r) => {
  for (let dy = -ry; dy <= ry; dy++) for (let dz = -rx; dz <= rx; dz++) for (let dx = -rx; dx <= rx; dx++) {
    const d = (dx * dx + dz * dz) / (rx * rx + .6) + (dy * dy) / (ry * ry + .6); if (d < .82 || (d < 1.08 && r() < .55)) put(x + dx, y + dy, z + dz, L, 1);
  }
};
const Trees = {
  oak(put, x, h, z, r, L = $.oak_leaves) { const t = 4 + ((r() * 3) | 0); leafBlob(put, x, h + t + 1, z, 2, 2, L, r); if (r() < .5) leafBlob(put, x + ((r() * 3) | 0) - 1, h + t + 2, z + ((r() * 3) | 0) - 1, 2, 1, L, r); for (let y = 1; y <= t + 1; y++) put(x, h + y, z, $.oak_log); },
  big(put, x, h, z, r) { const t = 7 + ((r() * 3) | 0); leafBlob(put, x, h + t + 1, z, 4, 2, $.oak_leaves, r); leafBlob(put, x, h + t + 3, z, 3, 2, $.oak_leaves, r); for (let y = 0; y <= t + 2; y++) put(x, h + y, z, $.oak_log); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { put(x + a, h + 1, z + b, $.oak_log, 2); if (r() < .7) { put(x + a, h + t - 1, z + b, $.oak_log, 2); put(x + a * 2, h + t, z + b * 2, $.oak_log, 2); } } },
  birch(put, x, h, z, r) { const t = 6 + ((r() * 3) | 0); leafBlob(put, x, h + t, z, 2, 3, $.birch_leaves, r); for (let y = 1; y <= t + 1; y++) put(x, h + y, z, $.birch_log); },
  pine(put, x, h, z, r, snow) { const t = 8 + ((r() * 5) | 0); for (let y = 3; y <= t + 1; y++) { const k = t + 1 - y, w = Math.min(3, (k % 3 === 0 ? 1 : k % 3 === 1 ? 2 : 1) + (k > 5 ? 1 : 0)) * (k < 2 ? .7 : 1); const R = Math.ceil(w); for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) if (a * a + b * b <= w * w + .5) { put(x + a, h + y, z + b, $.pine_leaves, 1); if (snow && r() < .5) put(x + a, h + y + 1, z + b, $.snow, 1); } } for (let y = 1; y <= t; y++) put(x, h + y, z, $.pine_log); put(x, h + t + 2, z, snow ? $.snow : $.pine_leaves, 1); },
  jungle(put, x, h, z, r) { const t = 10 + ((r() * 7) | 0); leafBlob(put, x, h + t, z, 4, 1, $.jungle_leaves, r); leafBlob(put, x, h + t + 2, z, 3, 1, $.jungle_leaves, r); if (r() < .6) leafBlob(put, x + 2, h + t - 5, z - 1, 2, 1, $.jungle_leaves, r); for (let y = 0; y <= t + 1; y++) put(x, h + y, z, $.jungle_log); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (r() < .8) for (let y = 0; y < 1 + r() * 3; y++) put(x + a, h + y, z + b, $.jungle_log, 2); },
  bush(put, x, h, z, r) { leafBlob(put, x, h + 1, z, 2, 1, $.jungle_leaves, r); put(x, h + 1, z, $.jungle_log); },
  cherry(put, x, h, z, r) { const t = 4 + ((r() * 2) | 0), a = r() < .5 ? 1 : -1, b = r() < .5 ? 1 : -1; for (let y = 1; y <= t; y++) put(x, h + y, z, $.cherry_log); put(x + a, h + t, z, $.cherry_log); put(x + 2 * a, h + t + 1, z, $.cherry_log); put(x, h + t, z + b, $.cherry_log); put(x, h + t + 1, z + 2 * b, $.cherry_log); leafBlob(put, x + 2 * a, h + t + 2, z, 3, 1, $.cherry_leaves, r); leafBlob(put, x, h + t + 2, z + 2 * b, 3, 1, $.cherry_leaves, r); leafBlob(put, x, h + t + 3, z, 3, 1, $.cherry_leaves, r); },
  palm(put, x, h, z, r) { const t = 6 + ((r() * 3) | 0), dx = r() < .5 ? 1 : -1; let X = x; for (let y = 1; y <= t; y++) { if (y === 3 || y === 6) X += dx; put(X, h + y, z, $.palm_log); } const y = h + t + 1; put(X, y, z, $.palm_leaves); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { put(X + a, y, z + b, $.palm_leaves, 1); put(X + 2 * a, y, z + 2 * b, $.palm_leaves, 1); if (!a || !b) put(X + 3 * a, y - 1, z + 3 * b, $.palm_leaves, 1); } },
  cactus(put, x, h, z, r) { const t = 2 + ((r() * 3) | 0); for (let y = 1; y <= t; y++) put(x, h + y, z, $.cactus); },
  dead(put, x, h, z, r) { const t = 3 + ((r() * 4) | 0); for (let y = 1; y <= t; y++) put(x, h + y, z, $.pine_log); put(x + 1, h + t - 1, z, $.pine_log); put(x + 1, h + t, z, $.pine_log); put(x, h + t - 2, z - 1, $.pine_log); },
  spike(put, x, h, z, r) { const t = 4 + ((r() * 7) | 0); for (let y = 0; y <= t; y++) { const w = (1 - y / t) * 1.8; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (a * a + b * b <= w * w) put(x + a, h + y, z + b, $.packed_ice); } },
};

// ---- Yapılar ----
const fillBox = (put, x0, y0, z0, x1, y1, z1, v) => { for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) put(x, y, z, typeof v === 'function' ? v(x, y, z) : v); };
const disc = (put, cx, y, cz, r, v) => { for (let z = -r; z <= r; z++) for (let x = -r; x <= r; x++) if (x * x + z * z <= r * r + .5) put(cx + x, y, cz + z, typeof v === 'function' ? v(x, z) : v); };
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function house(put, x, z, w, d, h, dir, y, P) { // x,z: köşe; dir: kapı yönü 0 +x 1 -x 2 +z 3 -z
  const x1 = x + w - 1, z1 = z + d - 1; fillBox(put, x - 1, y + 1, z - 1, x1 + 1, y + h + 6, z1 + 1, 0); fillBox(put, x, y - 2, z, x1, y, z1, P.base);
  for (let Y = y + 1; Y <= y + h; Y++) for (let Z = z; Z <= z1; Z++) for (let X = x; X <= x1; X++) {
    const e = X === x || X === x1, f = Z === z || Z === z1; if (!e && !f) continue;
    let v = e && f ? P.log : Y === y + 1 ? P.base : P.wall; if (Y === y + 2 || Y === y + 3) { if ((e && (Z - z) % 3 === 2 && Z < z1 - 0) || (f && (X - x) % 3 === 2 && X < x1)) if (!(e && f)) v = $.glass; } put(X, Y, Z, v);
  }
  const alongX = w >= d, half = Math.ceil((alongX ? d : w) / 2);
  for (let k = 0; k <= half; k++) { // beşik çatı
    const Y = y + h + k + 0;
    if (alongX) for (let X = x - 1; X <= x1 + 1; X++) { const a = z - 1 + k, b = z1 + 1 - k; if (a > b) break; if (a === b) { put(X, Y, a, P.roofB); } else { put(X, Y, a, val(P.roof, 2)); put(X, Y, b, val(P.roof, 3)); } if (X === x || X === x1) for (let Z = a + 1; Z < b; Z++) put(X, Y, Z, P.wall); }
    else for (let Z = z - 1; Z <= z1 + 1; Z++) { const a = x - 1 + k, b = x1 + 1 - k; if (a > b) break; if (a === b) { put(a, Y, Z, P.roofB); } else { put(a, Y, Z, val(P.roof, 0)); put(b, Y, Z, val(P.roof, 1)); } if (Z === z || Z === z1) for (let X = a + 1; X < b; X++) put(X, Y, Z, P.wall); }
  }
  const mx = x + (w >> 1), mz = z + (d >> 1), [dx, dz] = DIRS[dir], X = dir === 0 ? x1 : dir === 1 ? x : mx, Z = dir === 2 ? z1 : dir === 3 ? z : mz, m = dir === 0 ? 1 : dir === 1 ? 0 : dir === 2 ? 3 : 2;
  put(X, y + 1, Z, val($.door, m)); put(X, y + 2, Z, val($.door, m | 8)); put(X, y + 3, Z, P.wall); put(X + dx, y, Z + dz, P.base);
  put(X + dx + (dz ? 1 : 0), y + 3, Z + dz + (dx ? 1 : 0), 0); put(mx, y + h, mz, $.lantern);
  return { mx, mz };
}
const PAL = {
  oak: { base: $.cobble, log: $.oak_log, wall: $.oak_planks, roof: $.dark_stairs, roofB: $.dark_bricks },
  birch: { base: $.stone_bricks, log: $.oak_log, wall: $.birch_planks, roof: $.brick_stairs, roofB: $.bricks },
  pine: { base: $.cobble, log: $.pine_log, wall: $.pine_planks, roof: $.stone_stairs, roofB: $.stone_bricks },
  marble: { base: $.stone_bricks, log: $.marble_pillar, wall: $.marble, roof: $.brick_stairs, roofB: $.bricks },
};
const way = (put, x, y, z) => { disc(put, x, y, z, 2, $.stone_bricks); put(x, y + 1, z, $.waystone); for (const [a, b] of DIRS) put(x + a * 2, y + 1, z + b * 2, $.lantern); };
const lamp = (put, x, y, z) => { put(x, y, z, $.cobble); for (let i = 1; i < 4; i++) put(x, y + i, z, $.fence); put(x, y + 4, z, $.lantern); };
const Build = {
  village(put, s) {
    const y = s.h, r = rng(4242);
    fillBox(put, -33, y + 1, -33, 33, y + 1, 33, (X, Y, Z) => (X * X + Z * Z < 33 * 33) ? 0 : 0);
    disc(put, 0, y, 0, 9, (x, z) => (x * x + z * z > 66 ? $.dark_bricks : hash2(x, z, 1) < .2 ? $.mossy : $.stone_bricks));
    for (let i = 9; i <= 33; i++) for (let w = -1; w <= 1; w++) for (const [a, b] of DIRS) put(a * i + b * w, y, b * i + a * w, hash2(i * a + w, i * b, 6) < .25 ? $.gravel : hash2(i, w, 7) < .4 ? $.cobble : $.stone_bricks);
    // havuz + kartal anıtı
    disc(put, 0, y + 1, 0, 3, (x, z) => x * x + z * z > 6 ? $.marble : $.water); disc(put, 0, y, 0, 3, $.marble);
    for (let i = 1; i <= 4; i++) put(0, y + i, 0, $.marble_pillar);
    for (const [a, b, c, v] of [[0, 5, 0, $.gold_block], [0, 6, 0, $.gold_block], [1, 6, 0, $.gold_block], [-1, 6, 0, $.gold_block], [2, 7, 0, $.gold_block], [-2, 7, 0, $.gold_block], [3, 7, 0, $.gold_block], [-3, 7, 0, $.gold_block], [0, 7, 0, $.marble], [0, 7, 1, $.gold_block], [4, 8, 0, $.gold_block], [-4, 8, 0, $.gold_block]]) put(a, y + b, c, v);
    way(put, 0, y, 13); put(6, y + 1, -6, $.banner);
    house(put, 13, -14, 9, 7, 4, 1, y, PAL.marble); // bilge
    house(put, 13, 8, 8, 7, 4, 1, y, PAL.oak);      // demirci
    house(put, -21, -13, 8, 7, 4, 0, y, PAL.birch);  // şifacı
    house(put, -21, 7, 8, 8, 4, 0, y, PAL.pine);     // avcı
    house(put, -4, -29, 7, 8, 4, 2, y, PAL.oak); house(put, 6, 20, 7, 7, 4, 3, y, PAL.birch);
    for (const [x, z, v] of [[12, 6, $.furnace], [12, 5, $.anvil], [14, 6, $.table], [11, 5, $.furnace]]) put(x, y + 1, z, v);
    // pazar tezgâhı
    for (const [a, b] of [[-13, 3], [-9, 3], [-13, -1], [-9, -1]]) for (let i = 1; i < 4; i++) put(a, y + i, b, $.fence);
    fillBox(put, -14, y + 4, -2, -8, y + 4, 4, (X) => X & 1 ? $.wool_red : $.wool_white); fillBox(put, -12, y + 1, 3, -10, y + 1, 3, $.oak_slab); put(-13, y + 1, 1, $.hay); put(-13, y + 2, 1, $.hay); put(-9, y + 1, 1, $.chest);
    // tarlalar
    for (let x = -30; x <= -24; x++) for (let z = -6; z <= 5; z++) if ((x + 60) % 4 === 0) { put(x, y, z, $.water); } else { put(x, y, z, $.farmland); put(x, y + 1, z, r() < .6 ? $.wheat2 : $.wheat1); }
    // kuleler + sur
    for (let i = 0; i < 200; i++) { const a = i / 200 * Math.PI * 2, x = Math.round(Math.cos(a) * 34), z = Math.round(Math.sin(a) * 34); if (Math.abs(x) < 3 || Math.abs(z) < 3) continue; for (let k = -2; k <= 3; k++) put(x, y + k, z, hash2(x, z, k) < .2 ? $.mossy : $.stone_bricks); if ((i & 3) === 0) put(x, y + 4, z, $.stone_bricks); if (i % 14 === 5) put(x, y + 5, z, $.torch); if (i % 14 === 5) put(x, y + 4, z, $.stone_bricks); }
    for (const [x, z] of [[24, 24], [-24, 24], [24, -24], [-24, -24]]) { fillBox(put, x - 2, y - 1, z - 2, x + 2, y + 9, z + 2, (X, Y, Z) => (Math.abs(X - x) === 2 || Math.abs(Z - z) === 2) && !(Y < y + 3 && Y > y && X === x) ? (hash2(X + Y, Z, 3) < .15 ? $.mossy : $.stone_bricks) : Y === y + 7 ? $.oak_planks : 0); for (let i = 1; i < 8; i++) put(x + 1, y + i, z, val($.ladder, 1)); fillBox(put, x - 3, y + 10, z - 3, x + 3, y + 10, z + 3, (X, Y, Z) => ((X + Z) & 1) && (Math.abs(X - x) === 3 || Math.abs(Z - z) === 3) ? $.stone_bricks : 0); put(x, y + 8, z, $.campfire); }
    for (const [x, z] of [[8, 8], [-8, 8], [8, -8], [-8, -8], [3, 22], [-3, -22], [22, 3], [-20, -3]]) lamp(put, x, y, z);
    for (const [x, z] of [[-5, 18], [18, -20], [-16, 20], [20, 20]]) Trees.cherry(put, x, y, z, rng(x * 31 + z));
  },
  camp(put, s) {
    const y = s.h, P = { n: ['snow', 'pine_planks', 'wool_blue'], s: ['sandstone', 'sandstone', 'wool_orange'], e: ['mossy', 'jungle_planks', 'wool_green'], w: ['basalt', 'dark_bricks', 'wool_red'] }[s.bio].map(k => $[k]);
    disc(put, s.x, y, s.z, 9, (x, z) => hash2(x, z, 2) < .35 ? $.gravel : hash2(x, z, 3) < .3 ? $.cobble : P[0]); for (let i = 1; i < 8; i++) disc(put, s.x, y + i, s.z, 9, 0);
    way(put, s.x + 5, y, s.z + 4); put(s.x, y + 1, s.z, $.campfire); for (const [a, b] of DIRS) put(s.x + a * 2, y + 1, s.z + b * 2, $.oak_slab);
    for (const [tx, tz] of [[-5, -4], [4, -5]]) for (let k = 0; k <= 3; k++) for (let i = -2; i <= 2; i++) { put(s.x + tx - 3 + k, y + 1 + k, s.z + tz + i, P[2]); put(s.x + tx + 3 - k, y + 1 + k, s.z + tz + i, k === 3 ? P[2] : (i & 1 ? $.wool_white : P[2])); if (i === -2) for (let q = -2 + k; q <= 2 - k; q++) put(s.x + tx + q, y + 1 + k, s.z + tz - 2, P[2]); }
    put(s.x - 5, y + 1, s.z - 4, $.bed); put(s.x + 3, y + 1, s.z - 5, $.chest); put(s.x - 6, y + 1, s.z + 3, $.table); put(s.x - 6, y + 1, s.z + 4, $.furnace); put(s.x - 6, y + 1, s.z + 5, $.anvil); put(s.x - 2, y + 1, s.z + 7, $.banner);
    for (const [a, b] of [[8, 0], [-8, 0], [0, 8], [0, -8]]) lamp(put, s.x + a, y, s.z + b);
  },
  lair(put, s) {
    const { x: X, z: Z, h: y } = s, r = rng(X * 77 + Z);
    if (s.boss === 'dragon') { for (let i = 1; i < 14; i++) disc(put, X, y + i, Z, 19, 0); disc(put, X, y, Z, 19, (a, b) => a * a + b * b > 300 ? $.snow : hash2(a, b, 4) < .3 ? $.ice : $.packed_ice); disc(put, X, y - 1, Z, 19, $.packed_ice); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .35; Trees.spike(put, Math.round(X + Math.cos(a) * 18), y, Math.round(Z + Math.sin(a) * 18), () => .55 + (i % 3) * .2); } fillBox(put, X - 3, y + 1, Z - 14, X + 3, y + 2, Z - 11, $.packed_ice); put(X, y + 3, Z - 12, $.loot_chest); put(X - 2, y + 3, Z - 12, $.glowstone); put(X + 2, y + 3, Z - 12, $.glowstone); }
    if (s.boss === 'worm') { for (let i = 1; i < 12; i++) disc(put, X, y + i, Z, 22, 0); disc(put, X, y, Z, 23, $.sand); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, px = Math.round(X + Math.cos(a) * 21), pz = Math.round(Z + Math.sin(a) * 21), t = 3 + ((r() * 6) | 0); for (let k = 0; k <= t; k++) put(px, y + k, pz, i % 2 ? $.sandstone : $.marble_pillar); if (i % 3 === 0) put(px, y + t + 1, pz, $.lantern); } for (let i = -2; i <= 2; i++) { for (const q of [-1, 1]) for (let k = 0; k < 7; k++) put(X + i * 4, y + k, Math.round(Z + q * (6 - k * k * .12)), $.bone_block); } put(X, y + 1, Z - 17, $.loot_chest); }
    if (s.boss === 'spider') { for (let i = 1; i < 14; i++) disc(put, X, y + i, Z, 17, 0); disc(put, X, y, Z, 18, (a, b) => hash2(a, b, 5) < .4 ? $.mossy : $.stone_bricks); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, px = Math.round(X + Math.cos(a) * 16), pz = Math.round(Z + Math.sin(a) * 16); for (let k = 1; k < 9; k++) { put(px, y + k, pz, hash2(k, i, 1) < .5 ? $.mossy : $.stone_bricks); if (k > 3) { put(px + (px < X ? 1 : -1), y + k, pz, $.web, 1); if (r() < .6) put(px + (px < X ? 2 : -2), y + k, pz, $.web, 1); } } put(px, y + 9, pz, $.mushroom_glow); } for (let i = 0; i < 26; i++) put(X + ((r() * 26) | 0) - 13, y + 1, Z + ((r() * 26) | 0) - 13, r() < .3 ? $.mushroom_glow : $.web); put(X, y + 1, Z - 14, $.loot_chest); }
    if (s.boss === 'titan') { put(X - 10, y + 1, Z, $.loot_chest); for (const [a, b] of [[-9, 6], [-9, -6], [8, 9], [8, -9]]) for (let k = 1; k < 6; k++) put(X + a, y + k, Z + b, k === 5 ? $.magma : $.obsidian); }
  },
  altar(put, s) {
    const { x: X, z: Z, h: y } = s, r = rng(99); for (let i = 1; i < 14; i++) disc(put, X, y + i, Z, 19, 0);
    disc(put, X, y, Z, 19, (a, b) => { const q = a * a + b * b; return q > 290 ? $.gravel : hash2(a, b, 6) < .25 ? $.obsidian : $.dark_bricks; });
    for (let k = 0; k < 3; k++) disc(put, X, y + 1 + k, Z, 6 - k * 2, k === 2 ? $.obsidian : $.dark_bricks); put(X, y + 4, Z, $.storm_altar);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39, px = Math.round(X + Math.cos(a) * 14), pz = Math.round(Z + Math.sin(a) * 14), t = i % 3 === 1 ? 4 : 9; for (let k = 1; k <= t; k++) { put(px, y + k, pz, k === 5 ? $.rune_stone : $.obsidian); put(px + 1, y + k, pz, k === 3 ? $.rune_stone : $.dark_bricks); } if (t === 9) put(px, y + 10, pz, $.crystal); }
    put(X, y + 1, Z + 16, $.loot_chest); way(put, X - 11, y, Z + 11);
  },
  ruin(put, s) {
    const { x: X, z: Z, h: y } = s, r = rng(s.seed), A = s.bio === BIO.DESERT ? $.sandstone : $.stone_bricks, B2 = s.bio === BIO.DESERT ? $.marble_pillar : $.mossy;
    for (let z = -5; z <= 5; z++) for (let x = -5; x <= 5; x++) { put(X + x, y, Z + z, r() < .5 ? A : B2); for (let k = 1; k < 4; k++) put(X + x, y - k, Z + z, A); if (Math.abs(x) === 5 || Math.abs(z) === 5) { const t = (r() * 5) | 0; for (let k = 1; k <= t; k++) put(X + x, y + k, Z + z, r() < .35 ? B2 : A); } }
    put(X + 2, y + 1, Z - 2, $.loot_chest); put(X - 3, y + 1, Z + 3, $.torch);
  },
  tower(put, s) {
    const { x: X, z: Z, h: y } = s, r = rng(s.seed), A = s.bio === BIO.ASH ? $.dark_bricks : $.stone_bricks, T = 11;
    for (let k = -4; k <= T; k++) for (let z = -3; z <= 3; z++) for (let x = -3; x <= 3; x++) { const d = x * x + z * z; if (d > 11) continue; const wall = d > 5.5; put(X + x, y + k, Z + z, k <= 0 ? A : wall ? (z === 3 && x === 0 && k < 3 ? 0 : (k % 4 === 2 && (x === 0 || z === 0)) ? $.glass : r() < .2 ? $.mossy : A) : k === 5 || k === 10 ? $.oak_planks : 0); }
    for (let k = 1; k <= 10; k++) put(X - 2, y + k, Z, val($.ladder, 0)); for (let z = -3; z <= 3; z++) for (let x = -3; x <= 3; x++) if (x * x + z * z > 5.5 && x * x + z * z <= 11 && ((x + z) & 1)) put(X + x, y + T + 1, Z + z, A);
    put(X + 1, y + 6, Z, $.spawner); put(X, y + 11, Z, $.loot_chest); put(X + 1, y + 11, Z - 1, $.torch);
  },
  pyramid(put, s) {
    const { x: X, z: Z, h: y } = s, R = 10; for (let k = -2; k <= R; k++) { const w = R - Math.max(0, k); for (let z = -w; z <= w; z++) for (let x = -w; x <= w; x++) { const shell = Math.abs(x) >= w - 1 || Math.abs(z) >= w - 1 || k < 1 || k === 5; put(X + x, y + k, Z + z, shell ? ((x + z + k) % 7 === 0 ? $.concrete_orange : $.sandstone) : 0); } }
    fillBox(put, X, y + 1, Z + 6, X, y + 2, Z + 10, 0); put(X, y + 1, Z - 3, $.loot_chest); put(X + 3, y + 1, Z - 3, $.loot_chest); put(X, y + 1, Z, $.spawner); for (const [a, b] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) put(X + a, y + 1, Z + b, $.lantern); put(X, y + R + 1, Z, $.gold_block);
  },
  igloo(put, s) {
    const { x: X, z: Z, h: y } = s; for (let k = 0; k <= 5; k++) for (let z = -5; z <= 5; z++) for (let x = -5; x <= 5; x++) { const d = x * x + z * z + k * k; if (d <= 27) put(X + x, y + k, Z + z, k === 0 ? $.pine_planks : d > 16 ? $.snow : 0); }
    fillBox(put, X, y + 1, Z + 3, X, y + 2, Z + 5, 0); put(X - 2, y + 1, Z - 2, $.loot_chest); put(X + 2, y + 1, Z - 1, $.furnace); put(X, y + 1, Z - 3, $.lantern); put(X + 2, y + 1, Z + 1, $.bed);
  },
  temple(put, s) {
    const { x: X, z: Z, h: y } = s, r = rng(s.seed); for (let k = -2; k < 5; k++) { const w = 7 - Math.max(0, k); for (let z = -w; z <= w; z++) for (let x = -w; x <= w; x++) put(X + x, y + k, Z + z, k > 0 && k < 4 && Math.abs(x) < w - 1 && Math.abs(z) < w - 1 ? 0 : r() < .55 ? $.mossy : $.stone_bricks); }
    fillBox(put, X, y + 1, Z + 4, X, y + 2, Z + 7, 0); put(X, y + 1, Z - 2, $.loot_chest); put(X + 2, y + 1, Z, $.spawner); put(X - 2, y + 1, Z - 2, $.mushroom_glow); for (let k = 5; k < 8; k++) for (const [a, b] of [[2, 2], [-2, 2], [2, -2], [-2, -2]]) put(X + a, y + k, Z + b, $.mossy); fillBox(put, X - 2, y + 8, Z - 2, X + 2, y + 8, Z + 2, $.stone_bricks); put(X, y + 9, Z, $.gold_block);
  },
  dungeon(put, s) {
    const { x: X, z: Z, h: y } = s, b = Math.max(9, y - 18), r = rng(s.seed); fillBox(put, X - 6, b, Z - 6, X + 6, b + 5, Z + 6, (a, k, c) => Math.abs(a - X) === 6 || Math.abs(c - Z) === 6 || k === b || k === b + 5 ? (r() < .4 ? $.mossy : $.dark_bricks) : 0);
    for (let k = b + 1; k <= y + 2; k++) { fillBox(put, X - 7, k, Z - 1, X - 5, k, Z + 1, (a, _, c) => a === X - 6 && c === Z ? 0 : $.stone_bricks); put(X - 6, k, Z, val($.ladder, 0)); } fillBox(put, X - 5, b + 1, Z, X - 5, b + 2, Z, 0); put(X - 5, y + 1, Z, 0); put(X - 5, y + 2, Z, 0); put(X - 6, y + 3, Z, $.lantern);
    put(X, b + 1, Z, $.spawner); put(X + 4, b + 1, Z + 4, $.loot_chest); put(X + 4, b + 1, Z - 4, $.loot_chest); put(X - 4, b + 1, Z + 4, $.torch); put(X + 5, b + 1, Z, $.torch);
  },
};

// Harita karosu: 64x64 piksel, piksel başına `step` blok
const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const BC = BIOMES.map(b => hex(b.c));
export function mapTile(gen, tx, tz, step) {
  const N = 64, px = new Uint8ClampedArray(N * N * 4), o = {}, X0 = tx * N * step, Z0 = tz * N * step, prev = new Float32Array(N + 1);
  for (let i = -1; i < N; i++) prev[i + 1] = gen.col(X0 + i * step, Z0 - step, o).h;
  for (let j = 0; j < N; j++) {
    let west = gen.col(X0 - step, Z0 + j * step, o).h;
    for (let i = 0; i < N; i++) {
      const X = X0 + i * step, Z = Z0 + j * step; gen.col(X, Z, o);
      const h = o.h; let c = BC[o.bio], s = 1 + clamp(((h - prev[i + 1]) + (h - west)) * .085 / Math.sqrt(step), -.34, .3) + (h - 38) * .006, R = c[0], G = c[1], B = c[2];
      if (h < SEA) { const d = clamp((SEA - h) / 16); if (o.bio === BIO.ASH) { R = 230; G = 90; B = 20; } else if (o.bio === BIO.SNOW || o.bio === BIO.PEAKS) { R = 160; G = 205; B = 236; } else { R = lerp(74, 26, d); G = lerp(142, 74, d); B = lerp(206, 140, d); } s = 1; }
      else {
        const t = hash2(X >> 1, Z >> 1, 77);
        if ((o.bio === BIO.FOREST && t < .4) || (o.bio === BIO.RAIN && t < .5) || (o.bio === BIO.AUTUMN && t < .32)) s *= .8; else if ((o.bio === BIO.SNOW && t < .12)) { R = 62; G = 98; B = 80; } else if (o.bio === BIO.BLOSSOM && t > .3) { R = 146; G = 196; B = 104; } else if (o.bio === BIO.PLAINS && t < .05) s *= .84;
        if (o.bio === BIO.MOUNT && h > 66) { R = G = 240; B = 250; } if (o.bio === BIO.ASH && t < .05) { R = 170; G = 66; B = 26; }
        const v = gen.volc, dv = Math.hypot(X - v.x, Z - v.z); if (dv > 13 && dv < 17) { R = 255; G = 120; B = 30; s = 1; }
      }
      const f = o.flat; if (f && f.type === 'village') { const d = Math.hypot(X, Z); if (Math.abs(d - 34) < 1.4 || Math.abs(X) < 2 || Math.abs(Z) < 2 || d < 9) { R = 168; G = 160; B = 150; s = 1; } }
      const k = (j * N + i) * 4; px[k] = R * s; px[k + 1] = G * s; px[k + 2] = B * s; px[k + 3] = 255; prev[i + 1] = h; west = h;
    }
  }
  return px;
}
