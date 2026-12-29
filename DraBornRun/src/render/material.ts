import * as THREE from 'three';
import type { StyleDef } from './styles.ts';

/** Tüm stil malzemelerinin paylaştığı canlı uniform'lar */
export const G = {
  uTime: { value: 0 }, uStep: { value: 0 }, uAbyss: { value: new THREE.Color(0x0a1030) }, uAbyssY: { value: new THREE.Vector2(-6, -26) },
  uRes: { value: new THREE.Vector2(640, 360) }, uSunDir: { value: new THREE.Vector3(0.4, 0.8, 0.45) }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uAmb: { value: new THREE.Color(0.5, 0.5, 0.6) },
  uRim: { value: new THREE.Color(0.6, 0.8, 1) }, uRimPow: { value: 0.25 }, uDissolve: { value: 0 }, uPulse: { value: 0 }, uHero: { value: new THREE.Vector3() },
  uNoise: { value: null as THREE.Texture | null },
  /** Boss'un yuttuğu bölge: x cephesi, y, z, güç */ uEat: { value: new THREE.Vector4(0, 0, 0, 0) }, uEatCol: { value: new THREE.Color(1, 0.2, 0.6) },
};

let noiseTex: THREE.DataTexture | null = null;
/** Döşenebilir gürültü: RG = normal eğimi (parmak izi), BA = taş yüksekliği */
export function noiseTexture() {
  if (noiseTex) return noiseTex;
  const N = 128, hA = new Float32Array(N * N), hB = new Float32Array(N * N); const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const val = (x: number, y: number, f: number, o: number) => { const X = Math.floor(x * f), Y = Math.floor(y * f), u = x * f - X, v = y * f - Y; const r = (a: number, b: number) => rnd(((a % f) + f) % f + (((b % f) + f) % f) * 57 + o * 1009); const s = (t: number) => t * t * (3 - 2 * t); const U = s(u), V = s(v); return (r(X, Y) * (1 - U) + r(X + 1, Y) * U) * (1 - V) + (r(X, Y + 1) * (1 - U) + r(X + 1, Y + 1) * U) * V; };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i / N, y = j / N; const warp = val(x, y, 4, 1) * 5 + val(x, y, 8, 2) * 1.6;
    hA[i + j * N] = Math.sin((warp + val(x, y, 2, 3) * 3) * 9) * 0.35 * val(x, y, 4, 7) + val(x, y, 8, 4) * 0.9 + val(x, y, 32, 5) * 0.12;
    hB[i + j * N] = val(x, y, 4, 8) * 0.5 + val(x, y, 8, 9) * 0.28 + val(x, y, 16, 10) * 0.15 + val(x, y, 32, 11) * 0.09;
  }
  const d = new Uint8Array(N * N * 4); const w = (v: number) => ((v % N) + N) % N;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = (i + j * N) * 4; const A = (a: number, b: number) => hA[w(a) + w(b) * N], B = (a: number, b: number) => hB[w(a) + w(b) * N];
    d[o] = 128 + Math.max(-127, Math.min(127, (A(i - 1, j) - A(i + 1, j)) * 420)); d[o + 1] = 128 + Math.max(-127, Math.min(127, (A(i, j - 1) - A(i, j + 1)) * 420));
    d[o + 2] = 128 + Math.max(-127, Math.min(127, (B(i - 1, j) - B(i + 1, j)) * 700)); d[o + 3] = 255 * Math.min(1, hB[i + j * N]);
  }
  noiseTex = new THREE.DataTexture(d, N, N); noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping; noiseTex.magFilter = THREE.LinearFilter; noiseTex.minFilter = THREE.LinearMipmapLinearFilter; noiseTex.generateMipmaps = true; noiseTex.needsUpdate = true;
  G.uNoise.value = noiseTex; return noiseTex;
}

export interface MatOpt { block?: boolean; tiles?: THREE.DataArrayTexture; tint?: number; transparent?: boolean; opacity?: number; /** yanıp sönen fazlı platform */ phase?: { value: number }; side?: THREE.Side; hologram?: boolean; /** boss yutmasından etkilenmez */ solid?: boolean; /** kendi ışığıyla öne çıkan dev */ boss?: boolean }

const cache = new Map<string, THREE.MeshStandardMaterial>();
/** Stil tanımına göre tek über-malzeme */
export function styledMaterial(st: StyleDef, o: MatOpt = {}): THREE.MeshStandardMaterial {
  const key = [st.id, o.block ? 1 : 0, o.tiles?.uuid ?? '', o.transparent ? 1 : 0, o.opacity ?? 1, o.hologram ? 1 : 0, o.side ?? 0, o.solid ? 1 : 0, o.boss ? 1 : 0].join('|');
  if (!o.phase && cache.has(key)) return cache.get(key)!;
  noiseTexture();
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: st.rough, metalness: 0, envMapIntensity: st.env, transparent: !!o.transparent, opacity: o.opacity ?? 1, side: o.side ?? THREE.FrontSide });
  const def: string[] = [];
  if (o.block) def.push('IS_BLOCK'); if (o.tiles) def.push('USE_TILES'); if (st.bevel > 0) def.push('USE_BEVEL');
  if (st.shade === 'unlit') def.push('SH_UNLIT'); if (st.shade === 'toon') def.push('SH_TOON'); if (st.shade === 'wire') def.push('SH_WIRE'); if (st.shade === 'ps1') def.push('SH_PS1'); if (st.shade === 'silhouette') def.push('SH_SIL');
  if (st.tri) def.push('USE_TRI', `TRI_KIND ${st.tri}`); if (o.phase) def.push('USE_PHASE'); if (o.hologram) def.push('USE_HOLO'); if (st.fps === 12 && st.tri === 1) def.push('CLAY_BOIL');
  if (st.id === 'ink') def.push('INK_WASH'); if (o.solid || o.boss) def.push('NO_EAT'); if (o.boss) def.push('IS_BOSS');
  def.push(o.boss ? 'BOSSAB 0.0' : 'BOSSAB 1.0'); const D = def.map(d => `#define ${d}`).join('\n') + '\n';
  m.customProgramCacheKey = () => key + (o.phase ? 'P' : '') + def.join();
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, G, { uDen: { value: o.block ? st.den : 1 }, uBevel: { value: st.bevel }, uVari: { value: st.vari }, uGlow: { value: st.glow }, uTiles: { value: o.tiles ?? null }, uPhase: o.phase ?? { value: 1 } });
    s.vertexShader = D + `
attribute vec2 fx;
#ifdef USE_TILES
attribute float tex; varying float vTex;
#endif
varying vec2 vFx; varying vec2 vCell; varying vec3 vObj; varying vec3 vWPos; varying vec3 vObjN; uniform vec2 uRes; uniform float uTime;
` + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
 vFx = fx; vCell = uv; vObj = position; vObjN = normal;
#ifdef USE_TILES
 vTex = tex;
#endif`).replace('#include <project_vertex>', `#include <project_vertex>
 { vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
 wp = instanceMatrix * wp;
#endif
 vWPos = (modelMatrix * wp).xyz; }
#ifdef SH_PS1
 { vec2 g = uRes * 0.5; vec3 ndc = gl_Position.xyz / gl_Position.w; ndc.xy = floor(ndc.xy * g + 0.5) / g; gl_Position.xy = ndc.xy * gl_Position.w; }
#endif`);
    if (!/attribute vec2 uv|USE_UV/.test(s.vertexShader)) s.vertexShader = s.vertexShader;
    s.fragmentShader = D + `
varying vec2 vFx; varying vec2 vCell; varying vec3 vObj; varying vec3 vWPos; varying vec3 vObjN;
uniform float uTime, uStep, uDen, uBevel, uVari, uGlow, uRimPow, uPhase, uPulse; uniform vec4 uEat; uniform vec3 uEatCol; uniform vec3 uAbyss, uSunDir, uSunCol, uAmb, uRim, uHero; uniform vec2 uAbyssY, uRes; uniform sampler2D uNoise;
#ifdef USE_TILES
precision highp sampler2DArray; uniform sampler2DArray uTiles; varying float vTex;
#endif
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec4 triN(vec3 p, vec3 n){ vec3 w = pow(abs(n), vec3(4.0)); w /= w.x+w.y+w.z; return texture2D(uNoise,p.zy)*w.x + texture2D(uNoise,p.xz)*w.y + texture2D(uNoise,p.xy)*w.z; }
` + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
 float eatE = 9.0;
#ifndef NO_EAT
 if (uEat.w > 0.0) { float en = texture2D(uNoise, vWPos.xy*0.07+vWPos.z*0.05).a*0.6 + h21(floor(vWPos.xy*2.0)+floor(vWPos.z*2.0))*0.4; eatE = vWPos.x - (uEat.x + (en-0.5)*5.0); if (eatE < 0.0) discard; }
#endif
#ifdef USE_TILES
 vec4 tl = texture(uTiles, vec3(vCell, floor(vTex + 0.5))); diffuseColor.rgb *= tl.rgb;
#elif defined(IS_BLOCK)
 { vec2 cid = floor(vCell*uDen); float hv = h21(cid + floor(vObjN.xy*7.0) + 3.1); diffuseColor.rgb *= 1.0 + (hv-0.5)*2.0*uVari; }
#endif
#ifdef USE_TRI
 vec4 tn = triN(vWPos*(TRI_KIND==1 ? 0.55 : 0.32)
#ifdef CLAY_BOIL
 + floor(uTime*8.0)*0.137
#endif
 , vObjN);
 #if TRI_KIND == 2
 diffuseColor.rgb *= 0.62 + tn.a*0.8;
 #else
 diffuseColor.rgb *= 0.95 + tn.a*0.1;
 #endif
#endif
#ifdef USE_PHASE
 { float ph = uPhase; vec2 fc = fract(vCell*2.0); float edge = min(min(fc.x,1.0-fc.x),min(fc.y,1.0-fc.y)); if (ph < 0.5 && edge > 0.09) discard; }
#endif`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
 roughnessFactor = clamp(mix(roughnessFactor*1.05, 0.16, vFx.y), 0.08, 1.0);
#if defined(USE_TRI) && TRI_KIND == 2
 roughnessFactor = clamp(roughnessFactor + (tn.a-0.5)*0.7, 0.12, 1.0);
#endif`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
#ifdef USE_BEVEL
 { vec2 c = vCell*uDen; vec2 fw = fwidth(c); float fade = 1.0 - smoothstep(0.25, 0.7, max(fw.x,fw.y)); vec2 q = fract(c)*2.0-1.0; vec2 e = smoothstep(1.0-uBevel*2.0, 1.0, abs(q))*sign(q)*fade;
   vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); vec2 ux = dFdx(vCell), uy = dFdy(vCell); vec3 T = normalize(dx*uy.y - dy*ux.y + 1e-9), B = normalize(dy*ux.x - dx*uy.x + 1e-9);
   float dir = sign(ux.x*uy.y - ux.y*uy.x + 1e-12); normal = normalize(normal + (T*e.x + B*e.y)*0.75*dir);
   vec2 a = abs(q); float gap = smoothstep(1.0-0.045, 1.0, max(a.x,a.y))*fade; diffuseColor.rgb *= 1.0-gap*0.45; }
#endif
#ifdef USE_TRI
 { float amt = TRI_KIND==1 ? 0.55 : 0.85; vec4 tm = triN(vWPos.zxy*0.21+3.7, vObjN.zxy); vec2 g = (TRI_KIND==1 ? tn.rg : vec2(tn.b, tm.b)) - 0.502; vec3 up = abs(normal.y) < 0.99 ? vec3(0.,1.,0.) : vec3(1.,0.,0.); vec3 t = normalize(cross(up, normal)), b = cross(normal, t); normal = normalize(normal + (t*g.x + b*g.y)*amt); }
#endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * vFx.x * uGlow;`)
      .replace('#include <opaque_fragment>', `
 { vec3 wn = inverseTransformDirection(normal, viewMatrix); vec3 vd = normalize(cameraPosition - vWPos); 
#ifdef SH_UNLIT
 float l = 0.80 + 0.26*step(0.5, wn.y) - 0.12*step(0.5, -wn.y) + 0.06*step(0.5, wn.x); outgoingLight = diffuseColor.rgb*l*(0.35 + 0.65*uAmb + 0.0) + diffuseColor.rgb*vFx.x*0.9;
#elif defined(SH_WIRE)
 vec2 c = vCell; vec2 fw = fwidth(c) + 1e-5;
 #ifdef IS_BLOCK
 vec2 gd = abs(fract(c-0.5)-0.5)/fw; float grid = 1.0 - min(min(gd.x,gd.y)/1.2, 1.0); float edge = smoothstep(0.35,0.95,vFx.y); 
 outgoingLight = diffuseColor.rgb*(0.045 + grid*0.32*(1.0-smoothstep(0.3,1.0,max(fw.x,fw.y))) ) + diffuseColor.rgb*edge*uGlow*1.7*(1.0+0.5*uPulse) + diffuseColor.rgb*vFx.x*uGlow;
 #else
 vec2 gd = min(c,1.0-c)/fw; float wl = 1.0 - smoothstep(0.6, 1.9, min(gd.x,gd.y)); float fr = pow(1.0-abs(dot(wn,vd)),2.0);
 float nl = 0.55+0.45*wn.y; outgoingLight = diffuseColor.rgb*(0.16+0.26*nl+fr*0.4) + (diffuseColor.rgb*1.15+0.02)*wl*uGlow*0.62 + diffuseColor.rgb*vFx.x*uGlow*0.8;
 #endif
#elif defined(SH_TOON)
 float nd = dot(wn, uSunDir)*0.5+0.5; vec3 lit = reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(0.02)); float sh = clamp(dot(lit,vec3(0.333))*1.1,0.0,1.0); float tone = min(nd, 0.35+sh*0.9);
 vec2 hp = gl_FragCoord.xy; float ht = 0.0; float dens = uRes.y/760.0; float j = h21(floor(vWPos.xy*1.3)+uStep)*1.5;
 float d1 = sin((hp.x+hp.y)*0.62/dens + j), d2 = sin((hp.x-hp.y)*0.62/dens + j*1.7);
 if (tone < 0.52) ht = smoothstep(0.35,0.9,d1); if (tone < 0.36) ht = max(ht, smoothstep(0.35,0.9,d2));
 float wash = 0.90 + 0.16*(texture2D(uNoise, vWPos.xy*0.11+vWPos.z*0.07).a-0.45)*2.0;
 #ifdef INK_WASH
 float lum = dot(diffuseColor.rgb, vec3(0.3,0.59,0.11)); float red = smoothstep(0.25,0.6,diffuseColor.r-max(diffuseColor.g,diffuseColor.b)); vec3 inkc = mix(vec3(mix(0.93,0.16,smoothstep(0.5,0.0,lum)*0.9+0.25*(1.0-tone))), vec3(0.78,0.06,0.05), red); outgoingLight = inkc*wash;
 #else
 outgoingLight = mix(diffuseColor.rgb*1.12+0.05, diffuseColor.rgb*0.52, ht*0.72)*wash*(tone<0.36?0.86:1.0);
 #endif
 outgoingLight += diffuseColor.rgb*vFx.x*0.35;
#elif defined(SH_PS1)
 float nl = max(dot(wn, uSunDir),0.0); outgoingLight = diffuseColor.rgb*(uAmb*0.75 + uSunCol*nl*0.62) + diffuseColor.rgb*vFx.x*uGlow;
#elif defined(SH_SIL)
 float fr = pow(1.0-max(dot(wn,vd),0.0), 3.0); float top = smoothstep(0.2,0.95,wn.y);
 outgoingLight = outgoingLight*0.42 + uRim*(fr*0.55*(0.35+0.65*max(wn.y,0.0)) + top*0.10) + diffuseColor.rgb*vFx.x*uGlow*0.6;
#else
 float fr = pow(1.0-max(dot(wn,vd),0.0), 3.5); outgoingLight += uRim*fr*uRimPow*(0.4+0.6*max(wn.y,0.0))*(diffuseColor.rgb*0.7+0.3);
#endif
#ifdef USE_HOLO
 { float f2 = pow(1.0-abs(dot(wn,vd)),1.6); outgoingLight = diffuseColor.rgb*(0.25+f2*1.6) + 0.12*sin(vWPos.y*26.0-uTime*7.0); diffuseColor.a = 0.22+f2*0.7; }
#endif
#if defined(IS_BOSS) && !defined(SH_TOON)
 { float bf = pow(1.0-max(dot(wn,vd),0.0), 2.2); float bl = dot(diffuseColor.rgb, vec3(0.3,0.59,0.11)); outgoingLight = outgoingLight*mix(1.15,0.62,smoothstep(0.1,0.6,bl)) + diffuseColor.rgb*(0.34+0.2*max(wn.x,0.0))*mix(1.0,0.35,smoothstep(0.1,0.6,bl)) + uEatCol*bf*0.85 + diffuseColor.rgb*vFx.x*uGlow*0.5; }
#endif
 if (eatE < 2.2) outgoingLight = mix(uEatCol*3.2, outgoingLight, smoothstep(0.0, 2.2, eatE));
 float ab = smoothstep(uAbyssY.x, uAbyssY.y, vWPos.y); outgoingLight = mix(outgoingLight, uAbyss, ab*0.94*BOSSAB); }
 #include <opaque_fragment>`)
      .replace('#include <tonemapping_fragment>', '').replace('#include <colorspace_fragment>', '');
  };
  (m as any).defines = { ...(m as any).defines, USE_UV: '' };
  if (!o.phase) cache.set(key, m);
  return m;
}
