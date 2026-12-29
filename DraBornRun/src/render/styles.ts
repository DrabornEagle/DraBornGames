import type { MeshMode } from '../forge/mesher.ts';
export type StyleId = 'blocky' | 'micro' | 'lowpoly' | 'highpoly' | 'brick' | 'retro' | 'clay' | 'bit8' | 'bit16' | 'hdpixel' | 'iso' | 'hand' | 'cine' | 'neon' | 'premium' | 'origami' | 'ink';
export type BlockKind = 'tile' | 'cell' | 'poly' | 'round' | 'brick' | 'wire' | 'sketch' | 'fold';
export interface PostDef {
  /** 0 = tam çözünürlük, aksi halde sahnenin çizildiği dikey piksel sayısı */
  px: number; levels: number; dither: number; outline: number; ink: number; paper: number; bloom: number; exposure: number; sat: number; con: number; vig: number; ca: number; scan: number; grain: number; dof: number; bars: number;
}
export interface StyleDef {
  id: StyleId; name: string; tag: string;
  mode: MeshMode; /** kahraman hücre boyu */ cell: number; /** dekor hücre boyu */ prop: number;
  shade: 'pbr' | 'unlit' | 'toon' | 'wire' | 'ps1' | 'silhouette';
  block: BlockKind; den: number; rough: number; bevel: number; vari: number; env: number; tri: 0 | 1 | 2; glow: number;
  fps: number; post: PostDef; ui: string; motes: 'square' | 'soft' | 'spark' | 'leaf' | 'ink';
}
const P = (o: Partial<PostDef>): PostDef => ({ px: 0, levels: 0, dither: 0, outline: 0, ink: 0, paper: 0, bloom: 0.35, exposure: 1, sat: 1.08, con: 1.04, vig: 0.25, ca: 0, scan: 0, grain: 0, dof: 0, bars: 0, ...o });
const S = (o: Partial<StyleDef> & Pick<StyleDef, 'id' | 'name' | 'tag' | 'mode' | 'cell' | 'block'>): StyleDef => ({ prop: 0.2, shade: 'pbr', den: 1, rough: 0.8, bevel: 0, vari: 0.06, env: 0.35, tri: 0, glow: 1.6, fps: 0, post: P({}), ui: 'modern', motes: 'soft', ...o });

export const STYLES: Record<StyleId, StyleDef> = {
  blocky: S({ id: 'blocky', name: 'Blocky Voxel', tag: 'Küp küp macera', mode: 'voxel', cell: 0.125, prop: 0.5, block: 'tile', den: 16, rough: 0.95, env: 0.2, post: P({ bloom: 0.25, sat: 1.12 }), ui: 'pixel', motes: 'square' }),
  micro: S({ id: 'micro', name: 'Micro Voxel', tag: 'Milyon minik küp', mode: 'voxel', cell: 0.05, prop: 0.125, block: 'cell', den: 8, rough: 0.85, bevel: 0.35, vari: 0.2, env: 0.3, post: P({ bloom: 0.3 }), ui: 'modern', motes: 'square' }),
  lowpoly: S({ id: 'lowpoly', name: 'Low Poly', tag: 'Keskin ve sade', mode: 'low', cell: 0.1, prop: 0.42, block: 'poly', rough: 0.9, env: 0.25, post: P({ bloom: 0.22, sat: 1.15 }), ui: 'modern', motes: 'leaf' }),
  highpoly: S({ id: 'highpoly', name: 'High Poly', tag: 'Tam detay', mode: 'smooth', cell: 0.034, prop: 0.11, block: 'round', rough: 0.55, env: 0.7, tri: 2, post: P({ bloom: 0.5, dof: 0.35, ca: 0.25, vig: 0.35 }), ui: 'modern', motes: 'soft' }),
  brick: S({ id: 'brick', name: 'Brick Style', tag: 'Tak çıkar dünya', mode: 'brick', cell: 0.125, prop: 0.5, block: 'brick', den: 1, rough: 0.28, bevel: 0.16, vari: 0.05, env: 0.85, post: P({ bloom: 0.25, sat: 1.18 }), ui: 'modern', motes: 'square' }),
  retro: S({ id: 'retro', name: 'Retro 3D', tag: '32-bit nostalji', mode: 'low', cell: 0.17, prop: 0.6, shade: 'ps1', block: 'tile', den: 16, rough: 1, env: 0, post: P({ px: 264, levels: 32, dither: 1, bloom: 0.12, scan: 0.35, vig: 0.3, sat: 1.05 }), ui: 'pixel', motes: 'square', fps: 15 }),
  clay: S({ id: 'clay', name: 'Clay Style', tag: 'Parmak izi sıcaklığı', mode: 'clay', cell: 0.05, prop: 0.13, block: 'round', rough: 0.72, env: 0.4, tri: 1, vari: 0.04, fps: 12, post: P({ bloom: 0.2, sat: 1.12, dof: 0.25, vig: 0.3 }), ui: 'round', motes: 'soft' }),
  bit8: S({ id: 'bit8', name: '8 Bit', tag: '1985 modeli', mode: 'voxel', cell: 0.09, prop: 0.2, shade: 'unlit', block: 'tile', den: 16, post: P({ px: 216, levels: 5, dither: 0.25, bloom: 0, scan: 0.5, sat: 1.25, con: 1.1, vig: 0.12 }), ui: 'bit', fps: 8, motes: 'square' }),
  bit16: S({ id: 'bit16', name: '16 Bit', tag: 'Altın çağ', mode: 'voxel', cell: 0.0625, prop: 0.125, shade: 'unlit', block: 'tile', den: 20, post: P({ px: 270, levels: 14, dither: 0.6, bloom: 0.08, outline: 0.55, scan: 0.2, sat: 1.2, vig: 0.12 }), ui: 'bit', fps: 12, motes: 'square' }),
  hdpixel: S({ id: 'hdpixel', name: 'HD Pixel Art', tag: 'Piksel ve ışık', mode: 'voxel', cell: 0.05, prop: 0.11, block: 'tile', den: 32, rough: 0.9, env: 0.3, post: P({ px: 448, levels: 40, dither: 0.35, bloom: 0.6, outline: 0.5, dof: 0.4, vig: 0.4, sat: 1.12 }), ui: 'pixel', fps: 15, motes: 'spark' }),
  iso: S({ id: 'iso', name: 'Isometric', tag: 'Minyatür diorama', mode: 'smooth', cell: 0.05, prop: 0.13, block: 'round', rough: 0.85, env: 0.45, vari: 0.03, post: P({ bloom: 0.18, dof: 0.3, vig: 0.15, sat: 1.1 }), ui: 'round', motes: 'soft' }),
  hand: S({ id: 'hand', name: 'Hand Drawn', tag: 'Defter kenarı', mode: 'smooth', cell: 0.055, prop: 0.16, shade: 'toon', block: 'sketch', vari: 0.05, post: P({ bloom: 0, outline: 1, ink: 1, paper: 1, sat: 0.95, vig: 0.12 }), ui: 'hand', fps: 12, motes: 'ink' }),
  cine: S({ id: 'cine', name: 'Cinematic 2.5D', tag: 'Sis, ışık, sessizlik', mode: 'smooth', cell: 0.045, prop: 0.13, shade: 'silhouette', block: 'round', rough: 0.7, env: 0.25, tri: 2, post: P({ bloom: 0.9, dof: 0.75, bars: 0.075, vig: 0.65, grain: 0.35, ca: 0.4, sat: 0.92, con: 1.1 }), ui: 'cine', motes: 'spark' }),
  neon: S({ id: 'neon', name: 'Neon Vector', tag: 'Işık hızında çizgi', mode: 'wire', cell: 0.115, prop: 0.5, shade: 'wire', block: 'wire', den: 1, glow: 1.25, post: P({ bloom: 0.62, ca: 0.6, scan: 0.12, vig: 0.4, sat: 1.15 }), ui: 'neon', motes: 'spark' }),
  premium: S({ id: 'premium', name: 'Premium Voxel', tag: 'Işıl ışıl küpler', mode: 'voxel', cell: 0.083, prop: 0.25, block: 'cell', den: 2, rough: 0.64, bevel: 0.24, vari: 0.12, env: 0.5, glow: 1.35, post: P({ bloom: 0.36, dof: 0.2, vig: 0.28, sat: 1.16 }), ui: 'modern', motes: 'soft' }),
  origami: S({ id: 'origami', name: 'Origami', tag: 'Katlanmış kâğıt', mode: 'fold', cell: 0.15, prop: 0.45, block: 'fold', rough: 1, env: 0.3, vari: 0.05, tri: 0, post: P({ bloom: 0.12, paper: 0.35, sat: 1.05, vig: 0.15 }), ui: 'hand', fps: 12, motes: 'leaf' }),
  ink: S({ id: 'ink', name: 'Mürekkep', tag: 'Tek fırça darbesi', mode: 'smooth', cell: 0.05, prop: 0.15, shade: 'toon', block: 'sketch', post: P({ bloom: 0, outline: 1, ink: 2, paper: 1, sat: 0.35, con: 1.15, vig: 0.2 }), ui: 'hand', fps: 12, motes: 'ink' }),
};
export const STYLE_IDS = Object.keys(STYLES) as StyleId[];
