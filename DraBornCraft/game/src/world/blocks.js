// Blok kaydı. ID'ler kayıtlı dünyalarda saklandığı için sıra DEĞİŞMEZ; yeni blok daima sona eklenir.
// Blok değeri: v = id | (meta << 10)
export const CS = 16, CH = 96, SEA = 30;
export const idOf = v => v & 1023, metaOf = v => v >> 10, val = (id, meta = 0) => id | (meta << 10);

export const TEX = [];
const texMap = new Map();
export function texId(n) {
  let i = texMap.get(n);
  if (i === undefined) { i = TEX.length; TEX.push(n); texMap.set(n, i); }
  return i;
}
export const BLOCKS = [];
export const ID = {};

// pass: 0 katı, 1 kesmeli (yaprak/bitki), 2 yarı saydam
function B(key, name, tex, o = {}) {
  const id = BLOCKS.length;
  const f = typeof tex === 'string' ? [tex, tex, tex, tex, tex, tex]
    : tex ? [tex.s, tex.s, tex.t, tex.b ?? tex.t, tex.s, tex.s] : null; // +x -x +y -y +z -z
  const shape = o.shape || 'cube';
  const pass = o.pass ?? (shape === 'cross' || shape === 'crop' ? 1 : 0);
  const d = {
    id, key, name, shape, pass,
    tex: f && f.map(texId), front: tex && tex.f ? texId(tex.f) : -1,
    opaque: o.opaque ?? (shape === 'cube' && pass === 0),
    solid: o.solid ?? !(shape === 'cross' || shape === 'crop' || shape === 'torch' || shape === 'liquid' || shape === 'none'),
    light: o.light || 0, hard: o.hard ?? 1, tool: o.tool || null, tier: o.tier || 0,
    drop: o.drop === undefined ? key : o.drop, dropN: o.dropN || 1, xp: o.xp || 0,
    snd: o.snd || 'stone', cat: o.cat || 'Yapı', hidden: !!o.hidden, use: o.use || null,
    replace: !!o.replace, wave: !!o.wave, filter: o.filter ?? 1, climb: !!o.climb, slow: !!o.slow,
    dmg: o.dmg || 0, color: o.color || '#888888', orient: !!o.orient, gravity: !!o.gravity, box: o.box || null,
    selfCull: o.selfCull ?? (pass === 2 || shape === 'cube'),
  };
  BLOCKS.push(d); ID[key] = id; return d;
}
const N = 'Doğa', Y = 'Yapı', R = 'Renkli', M = 'Maden', F = 'İşlevsel', P = 'Bitki';
B('air', 'Hava', null, { shape: 'none', opaque: false, hidden: true, replace: true, drop: null });
const dirt = { hard: .55, tool: 'shovel', snd: 'dirt', cat: N };
B('grass', 'Çim Blok', { t: 'grass_top', s: 'grass_side', b: 'dirt' }, { ...dirt, drop: 'dirt', color: '#6fae3f' });
B('dirt', 'Toprak', 'dirt', { ...dirt, color: '#86603f' });
B('stone', 'Taş', 'stone', { hard: 1.6, tool: 'pickaxe', tier: 1, drop: 'cobble', cat: N, color: '#84878c' });
B('cobble', 'Kırıktaş', 'cobble', { hard: 1.8, tool: 'pickaxe', tier: 1, cat: Y, color: '#77797d' });
B('sand', 'Kum', 'sand', { ...dirt, snd: 'sand', gravity: true, color: '#e3cf92' });
B('sandstone', 'Kumtaşı', { t: 'sandstone_top', s: 'sandstone' }, { hard: 1.2, tool: 'pickaxe', tier: 1, cat: Y, color: '#d9c286' });
B('gravel', 'Çakıl', 'gravel', { ...dirt, snd: 'sand', gravity: true, color: '#8b8682' });
B('clay', 'Kil', 'clay', { ...dirt, color: '#9ba4b3' });
B('snow_grass', 'Karlı Çim', { t: 'snow', s: 'snow_side', b: 'dirt' }, { ...dirt, drop: 'dirt', snd: 'snow', color: '#eef4fb' });
B('snow', 'Kar Bloğu', 'snow', { hard: .35, tool: 'shovel', snd: 'snow', cat: N, color: '#f2f7fd' });
B('ice', 'Buz', 'ice', { hard: .7, tool: 'pickaxe', snd: 'glass', pass: 2, opaque: false, cat: N, color: '#a6d2f2' });
B('packed_ice', 'Sıkışmış Buz', 'packed_ice', { hard: .9, tool: 'pickaxe', snd: 'glass', cat: N, color: '#83b7ea' });
B('water', 'Su', 'water', { shape: 'liquid', pass: 2, opaque: false, solid: false, replace: true, filter: 2, drop: null, hard: 999, cat: N, snd: 'water', color: '#2f74c4' });
B('lava', 'Lav', 'lava', { shape: 'liquid', pass: 0, opaque: false, solid: false, replace: true, light: 15, drop: null, hard: 999, cat: N, dmg: 4, color: '#ff7a1c' });
B('bedrock', 'Ana Kaya', 'bedrock', { hard: 1e9, drop: null, cat: N, color: '#3a3a40' });
B('ash', 'Kül Toprağı', { t: 'ash_top', s: 'ash', b: 'ash' }, { ...dirt, color: '#4c474a' });
B('basalt', 'Bazalt', { t: 'basalt_top', s: 'basalt' }, { hard: 1.8, tool: 'pickaxe', tier: 1, cat: N, color: '#3d3c44' });
B('obsidian', 'Obsidyen', 'obsidian', { hard: 9, tool: 'pickaxe', tier: 4, cat: N, color: '#221a33' });
B('magma', 'Magma Taşı', 'magma', { hard: 1.6, tool: 'pickaxe', tier: 1, light: 7, cat: N, color: '#9c3a16' });
B('mossy', 'Yosunlu Taş', 'mossy', { hard: 1.8, tool: 'pickaxe', tier: 1, cat: Y, color: '#6b7f55' });
B('jungle_grass', 'Yağmur Çimi', { t: 'jungle_top', s: 'jungle_side', b: 'dirt' }, { ...dirt, drop: 'dirt', color: '#3c9436' });
B('autumn_grass', 'Güz Çimi', { t: 'autumn_top', s: 'autumn_side', b: 'dirt' }, { ...dirt, drop: 'dirt', color: '#b98a35' });
B('blossom_grass', 'Bahar Çimi', { t: 'blossom_top', s: 'blossom_side', b: 'dirt' }, { ...dirt, drop: 'dirt', color: '#8fc765' });
const ore = (key, name, tier, drop, xp, color, light = 0) => B(key + '_ore', name + ' Cevheri', key + '_ore', { hard: 2 + tier * .3, tool: 'pickaxe', tier, drop, xp, cat: M, color, light });
ore('coal', 'Kömür', 1, 'coal', 4, '#4b4b4f'); ore('iron', 'Demir', 2, 'raw_iron', 7, '#b08d78'); ore('gold', 'Altın', 3, 'raw_gold', 12, '#e0b838');
ore('diamond', 'Elmas', 3, 'diamond', 25, '#59dbe0'); ore('ruby', 'Yakut', 3, 'ruby', 20, '#e0364d'); ore('moon', 'Ay Kristali', 4, 'moon_shard', 40, '#b79bff', 6);
const wood = { hard: 1.3, tool: 'axe', snd: 'wood' };
for (const [k, n, c] of [['oak', 'Meşe', '#7a5a34'], ['birch', 'Huş', '#d8d3c4'], ['pine', 'Çam', '#4b3521'], ['jungle', 'Tropik', '#6e4f2c'], ['cherry', 'Kiraz', '#5a3440'], ['palm', 'Palmiye', '#a5834f']])
  B(k + '_log', n + ' Kütüğü', { t: k + '_log_top', s: k + '_log' }, { ...wood, cat: N, color: c });
for (const [k, n, c] of [['oak', 'Meşe', '#a9834d'], ['birch', 'Huş', '#d9c792'], ['pine', 'Çam', '#76532f'], ['jungle', 'Tropik', '#a86f4c'], ['cherry', 'Kiraz', '#e0a6a6']])
  B(k + '_planks', n + ' Tahtası', k + '_planks', { ...wood, cat: Y, color: c });
const leaf = { hard: .25, tool: 'shears', snd: 'leaf', pass: 1, opaque: false, filter: 2, wave: true, cat: N, drop: null };
for (const [k, n, c] of [['oak', 'Meşe', '#4c8a2c'], ['birch', 'Huş', '#77a843'], ['pine', 'Çam', '#2c5a3a'], ['jungle', 'Tropik', '#2b7d25'], ['cherry', 'Kiraz', '#f0a3c4'], ['autumn', 'Güz', '#d5742a'], ['palm', 'Palmiye', '#58a03a']])
  B(k + '_leaves', n + ' Yaprağı', k + '_leaves', { ...leaf, color: c });
const plant = { shape: 'cross', opaque: false, hard: .05, snd: 'leaf', cat: P, wave: true };
B('tall_grass', 'Uzun Ot', 'tall_grass', { ...plant, replace: true, drop: 'fiber', color: '#6fae3f' });
B('fern', 'Eğrelti', 'fern', { ...plant, replace: true, drop: 'fiber', color: '#3c8a3a' });
B('dead_bush', 'Kuru Çalı', 'dead_bush', { ...plant, replace: true, drop: 'stick', color: '#8a6a3c' });
B('poppy', 'Gelincik', 'poppy', { ...plant, color: '#d9342b' });
B('daisy', 'Papatya', 'daisy', { ...plant, color: '#f4f0e0' });
B('tulip', 'Lale', 'tulip', { ...plant, color: '#e26bb0' });
B('bluebell', 'Mavi Çan', 'bluebell', { ...plant, color: '#5a78e8' });
B('mushroom_red', 'Kızıl Mantar', 'mushroom_red', { ...plant, wave: false, color: '#c93a2f' });
B('mushroom_glow', 'Işıltılı Mantar', 'mushroom_glow', { ...plant, wave: false, light: 9, color: '#4fe0c0' });
B('berry_bush', 'Böğürtlen Çalısı', 'berry_bush', { ...plant, drop: 'berry', dropN: 3, color: '#3d7a35' });
B('crystal', 'Rün Kristali', 'crystal', { ...plant, wave: false, light: 11, hard: .8, tool: 'pickaxe', snd: 'glass', xp: 6, drop: 'rune_dust', dropN: 2, color: '#6bd7ff' });
B('wheat0', 'Buğday Filizi', 'wheat0', { ...plant, shape: 'crop', hidden: true, drop: 'seeds' });
B('wheat1', 'Genç Buğday', 'wheat1', { ...plant, shape: 'crop', hidden: true, drop: 'seeds' });
B('wheat2', 'Olgun Buğday', 'wheat2', { ...plant, shape: 'crop', hidden: true, drop: 'wheat', dropN: 2, xp: 3 });
B('sapling', 'Fidan', 'sapling', { ...plant, wave: false, color: '#4c8a2c' });
B('cactus', 'Kaktüs', { t: 'cactus_top', s: 'cactus' }, { hard: .5, snd: 'leaf', cat: P, opaque: false, dmg: 1, pass: 1, box: [1, 0, 1, 15, 16, 15], shape: 'box', solid: true, color: '#4d8a3a' });
B('farmland', 'Tarla', { t: 'farmland', s: 'dirt', b: 'dirt' }, { ...dirt, drop: 'dirt', color: '#5a3d25' });
B('stone_bricks', 'Taş Tuğla', 'stone_bricks', { hard: 1.8, tool: 'pickaxe', tier: 1, color: '#7b7e83' });
B('dark_bricks', 'Kara Tuğla', 'dark_bricks', { hard: 2, tool: 'pickaxe', tier: 1, color: '#3a3742' });
B('bricks', 'Tuğla', 'bricks', { hard: 1.8, tool: 'pickaxe', tier: 1, color: '#a35242' });
B('marble', 'Mermer', 'marble', { hard: 1.6, tool: 'pickaxe', tier: 1, color: '#e9e6e0' });
B('marble_pillar', 'Mermer Sütun', { t: 'marble', s: 'marble_pillar' }, { hard: 1.6, tool: 'pickaxe', tier: 1, color: '#e2ddd3' });
B('rune_stone', 'Rün Taşı', { t: 'dark_bricks', s: 'rune_stone' }, { hard: 2.4, tool: 'pickaxe', tier: 2, light: 8, color: '#4a6fd8' });
B('glass', 'Cam', 'glass', { hard: .3, snd: 'glass', pass: 1, opaque: false, drop: 'glass', color: '#cfe8f2' });
for (const [k, n, c] of [['blue', 'Mavi', '#4a7be0'], ['red', 'Kırmızı', '#d8443c'], ['green', 'Yeşil', '#45b356'], ['purple', 'Mor', '#9a55d8'], ['gold', 'Sarı', '#ecc040']])
  B('glass_' + k, n + ' Vitray', 'glass_' + k, { hard: .3, snd: 'glass', pass: 2, opaque: false, cat: R, color: c });
export const DYES = [['white', 'Beyaz', '#eceff1'], ['gray', 'Gri', '#6b7078'], ['black', 'Siyah', '#22232a'], ['red', 'Kırmızı', '#b8302c'], ['orange', 'Turuncu', '#e07a24'], ['yellow', 'Sarı', '#efc63a'], ['green', 'Yeşil', '#4f8f35'], ['cyan', 'Turkuaz', '#279aa0'], ['blue', 'Mavi', '#3252b0'], ['purple', 'Mor', '#7c3aa8'], ['pink', 'Pembe', '#e88bb0'], ['brown', 'Kahve', '#6f472b']];
for (const [k, n, c] of DYES) B('wool_' + k, n + ' Yün', 'wool_' + k, { hard: .6, snd: 'cloth', cat: R, color: c });
for (const [k, n, c] of DYES) B('concrete_' + k, n + ' Beton', 'concrete_' + k, { hard: 1.6, tool: 'pickaxe', tier: 1, cat: R, color: c });
const metal = { hard: 3, tool: 'pickaxe', tier: 2, snd: 'metal', cat: M };
B('iron_block', 'Demir Blok', 'iron_block', { ...metal, color: '#dcdcdc' });
B('gold_block', 'Altın Blok', 'gold_block', { ...metal, color: '#f2cf3f' });
B('diamond_block', 'Elmas Blok', 'diamond_block', { ...metal, color: '#6be5e8' });
B('moon_block', 'Ay Çeliği Blok', 'moon_block', { ...metal, light: 7, color: '#b9a5ff' });
B('hay', 'Saman Balyası', { t: 'hay_top', s: 'hay' }, { hard: .5, snd: 'leaf', color: '#d2ac3a' });
B('bookshelf', 'Kitaplık', { t: 'oak_planks', s: 'bookshelf' }, { ...wood, color: '#a57b46' });
B('glowstone', 'Işıktaşı', 'glowstone', { hard: .4, snd: 'glass', light: 15, color: '#f7d27a' });
B('lantern', 'Fener', 'lantern', { shape: 'box', box: [5, 0, 5, 11, 9, 11], opaque: false, hard: .4, snd: 'metal', light: 15, color: '#f6c25a' });
B('torch', 'Meşale', 'torch', { shape: 'torch', opaque: false, hard: .05, snd: 'wood', light: 14, pass: 1, color: '#ffce5e', cat: F });
B('campfire', 'Kamp Ateşi', { t: 'campfire', s: 'oak_log', b: 'oak_log' }, { shape: 'box', box: [1, 0, 1, 15, 5, 15], opaque: false, hard: .8, tool: 'axe', snd: 'wood', light: 15, dmg: 1, cat: F, use: 'cook', color: '#e0742a' });
B('table', 'Çalışma Masası', { t: 'table_top', s: 'table_side', b: 'oak_planks' }, { ...wood, cat: F, use: 'craft', color: '#a06f3c' });
B('furnace', 'Fırın', { t: 'stone', s: 'furnace_side', f: 'furnace' }, { hard: 2, tool: 'pickaxe', tier: 1, cat: F, use: 'furnace', orient: true, light: 6, color: '#6d6f73' });
B('anvil', 'Örs', 'anvil', { shape: 'anvil', opaque: false, hard: 3, tool: 'pickaxe', tier: 1, snd: 'metal', cat: F, use: 'anvil', color: '#4a4a50' });
B('rune_table', 'Rün Masası', { t: 'rune_table_top', s: 'rune_table', b: 'obsidian' }, { hard: 3, tool: 'pickaxe', tier: 2, light: 9, cat: F, use: 'rune', color: '#4a2f78' });
B('chest', 'Sandık', { t: 'chest_top', s: 'chest_side', f: 'chest_front' }, { ...wood, shape: 'box', box: [1, 0, 1, 15, 14, 15], opaque: false, cat: F, use: 'chest', orient: true, color: '#a9752f' });
B('loot_chest', 'Kadim Sandık', { t: 'loot_top', s: 'loot_side', f: 'loot_front' }, { ...wood, shape: 'box', box: [1, 0, 1, 15, 14, 15], opaque: false, cat: F, use: 'chest', orient: true, light: 6, drop: 'chest', color: '#5a4a86' });
B('bed', 'Yatak', { t: 'bed_top', s: 'bed_side', b: 'oak_planks' }, { shape: 'box', box: [0, 0, 0, 16, 9, 16], opaque: false, hard: .5, snd: 'cloth', cat: F, use: 'bed', orient: true, color: '#b8302c' });
B('banner', 'Kartal Sancağı', { t: 'gold_block', s: 'banner' }, { shape: 'banner', opaque: false, solid: false, hard: .8, tool: 'axe', snd: 'wood', cat: F, use: 'base', light: 8, pass: 1, color: '#d8a53a' });
B('moon_ward', 'Ay Kalkanı', { t: 'moon_ward_top', s: 'moon_ward', b: 'obsidian' }, { hard: 2.5, tool: 'pickaxe', tier: 1, light: 12, cat: F, use: 'ward', color: '#8f7be8' });
B('moon_cannon', 'Ay Topu', { t: 'moon_cannon_top', s: 'moon_cannon', b: 'iron_block' }, { shape: 'box', box: [1, 0, 1, 15, 15, 15], opaque: false, hard: 2.5, tool: 'pickaxe', tier: 1, light: 7, snd: 'metal', cat: F, use: 'cannon', color: '#7f86a8' });
B('waystone', 'Kartal Taşı', { t: 'waystone_top', s: 'waystone', b: 'stone_bricks' }, { hard: 1e9, light: 12, drop: null, cat: F, use: 'way', color: '#5ad0e8' });
B('storm_altar', 'Fırtına Sunağı', { t: 'altar_top', s: 'altar', b: 'obsidian' }, { hard: 1e9, light: 10, drop: null, cat: F, use: 'altar', color: '#7a2bb0' });
B('spawner', 'Lanetli Kafes', 'spawner', { hard: 4, tool: 'pickaxe', tier: 2, pass: 1, opaque: false, light: 4, drop: 'rune_dust', dropN: 5, xp: 40, cat: F, color: '#33404a' });
B('web', 'Örümcek Ağı', 'web', { shape: 'cross', opaque: false, hard: 1.2, tool: 'sword', snd: 'cloth', slow: true, drop: 'string', cat: N, color: '#e8e8ea' });
B('tnt', 'Patlayıcı', { t: 'tnt_top', s: 'tnt', b: 'tnt_top' }, { hard: .2, snd: 'leaf', cat: F, use: 'tnt', color: '#c8362a' });
B('ladder', 'Merdiven', 'ladder', { shape: 'ladder', opaque: false, solid: false, climb: true, hard: .5, tool: 'axe', snd: 'wood', pass: 1, orient: true, cat: F, color: '#a9834d' });
B('fence', 'Çit', 'oak_planks', { shape: 'fence', opaque: false, ...wood, cat: Y, color: '#a9834d' });
B('door', 'Kapı', 'door', { shape: 'door', opaque: false, ...wood, pass: 1, use: 'door', cat: F, color: '#a06f3c' });
const slabOf = (k, n, t, o) => { B(k + '_slab', n + ' Basamak', t, { ...o, shape: 'slab', opaque: false }); B(k + '_stairs', n + ' Merdiven Blok', t, { ...o, shape: 'stairs', opaque: false, orient: true }); };
slabOf('oak', 'Meşe', 'oak_planks', { ...wood, color: '#a9834d' }); slabOf('pine', 'Çam', 'pine_planks', { ...wood, color: '#76532f' });
slabOf('stone', 'Taş', 'stone_bricks', { hard: 1.8, tool: 'pickaxe', tier: 1, color: '#7b7e83' }); slabOf('brick', 'Tuğla', 'bricks', { hard: 1.8, tool: 'pickaxe', tier: 1, color: '#a35242' });
slabOf('marble', 'Mermer', 'marble', { hard: 1.6, tool: 'pickaxe', tier: 1, color: '#e9e6e0' }); slabOf('dark', 'Kara', 'dark_bricks', { hard: 2, tool: 'pickaxe', tier: 1, color: '#3a3742' });
B('red_sand', 'Kızıl Kum', 'red_sand', { ...dirt, snd: 'sand', gravity: true, color: '#c4743a' });
B('bone_block', 'Kemik Blok', { t: 'bone_top', s: 'bone' }, { hard: 1.2, tool: 'pickaxe', cat: Y, color: '#e3dcc4' });
B('moss', 'Yosun', 'moss', { hard: .3, tool: 'shovel', snd: 'leaf', cat: N, color: '#5c7d36' });

export const NB = BLOCKS.length;
const u8 = f => Uint8Array.from({ length: 1024 }, (_, i) => i < NB ? f(BLOCKS[i]) : 0);
export const OPAQUE = u8(b => b.opaque ? 1 : 0), SOLID = u8(b => b.solid ? 1 : 0), LIGHT = u8(b => b.light), FILTER = u8(b => b.opaque ? 15 : b.filter);
export const FULLCUBE = u8(b => b.shape === 'cube' ? 1 : 0), PASS = u8(b => b.pass), REPLACE = u8(b => b.replace ? 1 : 0);

// Çarpışma / seçim kutuları (1/16 birim)
const FULL = [[0, 0, 0, 16, 16, 16]];
const STAIRS = [[[0, 0, 0, 16, 8, 16], [8, 8, 0, 16, 16, 16]], [[0, 0, 0, 16, 8, 16], [0, 8, 0, 8, 16, 16]], [[0, 0, 0, 16, 8, 16], [0, 8, 8, 16, 16, 16]], [[0, 0, 0, 16, 8, 16], [0, 8, 0, 16, 16, 8]]];
const DOOR = [[[0, 0, 0, 3, 16, 16]], [[13, 0, 0, 16, 16, 16]], [[0, 0, 0, 16, 16, 3]], [[0, 0, 13, 16, 16, 16]]];
const DOOR_OPEN = [2, 3, 0, 1];
const LADDER = [[[0, 0, 0, 2, 16, 16]], [[14, 0, 0, 16, 16, 16]], [[0, 0, 0, 16, 16, 2]], [[0, 0, 14, 16, 16, 16]]];
export function boxesOf(v) {
  const b = BLOCKS[v & 1023], m = v >> 10;
  switch (b.shape) {
    case 'none': case 'liquid': return [];
    case 'cube': return FULL;
    case 'box': return [b.box];
    case 'slab': return m & 1 ? [[0, 8, 0, 16, 16, 16]] : [[0, 0, 0, 16, 8, 16]];
    case 'stairs': return STAIRS[m & 3];
    case 'door': return DOOR[m & 4 ? DOOR_OPEN[m & 3] : m & 3];
    case 'ladder': return LADDER[m & 3];
    case 'fence': return [[5, 0, 5, 11, 20, 11]];
    case 'torch': return [[6, 0, 6, 10, 11, 10]];
    case 'anvil': return [[2, 0, 2, 14, 13, 14]];
    case 'banner': return [[6, 0, 6, 10, 16, 10]];
    case 'crop': return [[1, 0, 1, 15, 6, 15]];
    default: return [[2, 0, 2, 14, 14, 14]];
  }
}
