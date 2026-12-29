import type { Kind } from '../render/tiles.ts';
import type { StyleId } from '../render/styles.ts';
import type { V3 } from '../core/math.ts';
export type Dim = 'side' | 'cine' | 'iso' | 'back' | 'front' | 'top' | 'tower' | 'orbit';
/** x,z merkez; y üst yüzey */
export interface Block { x: number; y: number; z: number; w: number; h: number; d: number; k: Kind; /** altına ada gövdesi ekle */ isle?: boolean; /** ot/dekor koyma */ bare?: boolean; tilt?: [number, number]; /** alttan geçilebilir */ ow?: boolean; /** görünmez çarpışma */ ghost?: boolean }
export type EntKind = 'move' | 'fall' | 'phase' | 'crush' | 'belt' | 'spring' | 'saw' | 'laser' | 'pend' | 'rotor' | 'wind' | 'boost' | 'rail' | 'gem' | 'prism' | 'check' | 'mob' | 'bat' | 'fire' | 'cannon' | 'goal' | 'sign' | 'portal' | 'cloud';
/** Tüm hareketler paylaşılan bölüm saatinin fonksiyonudur; çevrimiçi oyunda herkes aynı tuzağı görür. */
export interface Ent { id: number; seg: number; k: EntKind; x: number; y: number; z: number; w: number; h: number; d: number; m?: Kind; a?: V3; T: number; p: number; n: number; ax?: 'xy' | 'xz' | 'zy'; pts?: V3[]; txt?: string; ow?: boolean }
export type BossId = 'moon' | 'storm' | 'drill' | 'scrib' | 'eater';
export interface Seg {
  i: number; x0: number; x1: number; style: StyleId; biome: string; dim: Dim; name: string;
  /** z ekseni kilitli mi (2B/2.5B) */ lock: boolean; /** Derinlik yok sayılır: uzaktaki platformlar 2B'de birleşir */ flat: boolean; /** Oyuncu boyutu elle değiştirebilir */ shift: boolean; /** otomatik koşu */ auto: boolean;
  frame?: number; yaw?: number; pitch?: number; fov?: number; ox?: number; oy?: number; tower?: { R: number }; dark?: number;
  /** çizim uzayı ötelemesi (kulelerden sonra) */ off: number; blocks: Block[]; ents: Ent[]; yMin: number; yMax: number;
}
export interface Chase { boss: BossId; /** tetik ve bitiş */ x0: number; x1: number; speed: number; gap: number }
export interface Level { id: string; n: number; name: string; sub: string; story: string[]; segs: Seg[]; chases: Chase[]; spawn: V3; par: number; music: string; gems: number; prisms: number; open?: boolean; bounds?: number; /** ana yol: bot, ipucu ve harita için */ path: { x: number; y: number; z: number; w: number; d: number }[] }
export type HeroId = 'alaz' | 'lumi' | 'granit' | 'volt' | 'nyx' | 'pofu';
export interface Input { mx: number; mz: number; jump: boolean; jumpP: boolean; abil: boolean; abilP: boolean; shiftP: boolean }
export const NO_INPUT: Input = { mx: 0, mz: 0, jump: false, jumpP: false, abil: false, abilP: false, shiftP: false };
