import * as THREE from 'three';
import type { Biome } from '../forge/props.ts';
import type { StyleDef } from './styles.ts';
import { G, noiseTexture } from './material.ts';
import { hex, lin } from '../core/math.ts';
const NOISE = `
uniform sampler2D uNoise;
float n2(vec2 p){ return texture2D(uNoise, p*0.125).a; }
float fb(vec2 p){ return n2(p)*0.55 + n2(p*2.1+7.3)*0.28 + n2(p*4.3+1.7)*0.17; }
float h1(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
`;
export class Sky {
  mesh: THREE.Mesh; u: Record<string, THREE.IUniform>;
  constructor() {
    noiseTexture();
    this.u = { uNoise: G.uNoise, uTime: G.uTime, uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uC: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uAcc: { value: new THREE.Color() }, uAbyss: G.uAbyss, uKind: { value: 0 }, uPoster: { value: 0 }, uRay: { value: new THREE.Matrix4() }, uShift: { value: new THREE.Vector2() }, uAsp: { value: 1.7 }, uSunDir: G.uSunDir, uPulse: G.uPulse };
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: this.u, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,
      fragmentShader: NOISE + `
varying vec2 vP; uniform float uTime, uKind, uPoster, uAsp, uPulse; uniform vec3 uA,uB,uC,uGlow,uAcc,uAbyss,uSunDir; uniform mat4 uRay; uniform vec2 uShift;
void main(){
  vec3 d = normalize((uRay*vec4(vP.x*uAsp*0.55, vP.y*0.55, -1.0, 0.0)).xyz); float y = d.y; vec2 sp = vec2(atan(d.x, -d.z)*1.6 + uShift.x, y*2.2 + uShift.y);
  if (uPoster > 0.5) { y = floor(y*uPoster)/uPoster; }
  float t = clamp(y*1.5+0.12, 0.0, 1.0); vec3 c = mix(uC, uB, smoothstep(0.0,0.35,t)); c = mix(c, uA, smoothstep(0.3,0.95,t)); c = mix(c, uAbyss, smoothstep(0.02,-0.35,y));
  int K = int(uKind+0.5); float sd = max(dot(d, normalize(uSunDir)), 0.0);
  if (K == 0 || K == 1 || K == 6) { c += uC*(pow(sd,400.0)*6.0 + pow(sd,24.0)*0.35); }
  if (K == 0 || K == 1) { vec2 q = vec2(sp.x*1.3 + uTime*0.006, sp.y*3.0); float f = fb(q*1.4 + fb(q*2.0)*0.6); float m = smoothstep(0.50,0.66,f)*smoothstep(-0.12,0.18,y); if (uPoster>0.5) m = step(0.5,m); vec3 cc = K==0 ? mix(vec3(0.9), uC, 0.45) : mix(uC*1.1, uB*0.8, smoothstep(0.55,0.8,f)); c = mix(c, cc, m*(K==0?0.5:0.6)); }
  if (K == 1 || K == 2 || K == 5 || K == 6 || K == 7 || K == 3) { vec2 g = sp*26.0; vec2 id = floor(g); float s = h1(id); vec2 o = vec2(h1(id+3.1), h1(id+7.7)); float tw = 0.6+0.4*sin(uTime*(1.0+s*3.0)+s*40.0); float st = smoothstep(0.10,0.0,length(fract(g)-o))*step(K==1?0.94:0.86, s)*tw; c += st*smoothstep(0.02,0.4,y)*(K==1?0.7:1.6)*mix(vec3(1.0), uGlow, 0.35); }
  if (K == 2) { float f = fb(sp*vec2(0.9,2.2)+uTime*0.004); c = mix(c, uB*0.55, smoothstep(0.5,0.75,f)*0.7); c += uAcc*0.12*smoothstep(0.55,0.8,fb(sp*1.7+4.0))*smoothstep(0.4,0.0,abs(y)); }
  if (K == 3) { vec2 q = vec2(vP.x*uAsp*0.9 + uShift.x*0.15, y*1.9-0.28); float r = length(q); float band = step(0.0, sin((q.y-0.08)*46.0)+1.2-smoothstep(0.35,-0.35,q.y)*2.6); float sn = smoothstep(0.505,0.495,r)*max(band, step(0.12,q.y)); c = mix(c, mix(vec3(1.0,0.12,0.5),vec3(1.0,0.86,0.25),smoothstep(-0.4,0.45,q.y))*1.5, sn); c += vec3(1.0,0.2,0.6)*0.3*smoothstep(1.2,0.4,r)*(0.8+0.4*uPulse); }
  if (K == 4) { vec2 p = vec2(vP.x*uAsp, vP.y)*9.0 + uShift*vec2(6.0,3.0); float ln = smoothstep(0.045,0.0,abs(fract(p.y)-0.5)); float mg = smoothstep(0.05,0.0,abs(p.x+9.0-uShift.x*0.0)); c = mix(uB, uA, smoothstep(-1.0,1.0,vP.y)); c = mix(c, vec3(0.42,0.62,0.86), ln*0.42); c = mix(c, vec3(0.9,0.25,0.25), mg*0.5); }
  if (K == 5) { vec2 q = vec2(vP.x*uAsp, y*2.0-0.75); float r = length(q)+0.08, a = atan(q.y,q.x); float sw = fb(vec2(a*1.6 + 2.2/r + uTime*0.12, r*2.6 - uTime*0.10)); c = mix(c, uA*0.4, smoothstep(0.35,0.62,sw)*0.85); c += uGlow*0.75*smoothstep(0.62,0.85,sw)*smoothstep(1.6,0.2,r); float fl = step(0.985, h1(vec2(floor(uTime*7.0), 2.0)))*h1(vec2(floor(uTime*24.0),5.0)); c += uGlow*fl*0.5; }
  if (K == 6) { float a = fb(vec2(sp.x*1.2+uTime*0.02, 2.0)); float bnd = smoothstep(0.35,0.0,abs(y-0.32-a*0.4+0.2)); float ray = 0.6+0.4*sin(sp.x*60.0+fb(sp*3.0)*16.0+uTime*0.6); c += mix(vec3(0.1,1.0,0.65), uAcc, clamp(y*2.2,0.0,1.0))*bnd*ray*0.42*smoothstep(0.0,0.2,y); }
  if (K == 7) { vec2 q = sp*1.1; float f = fb(q+vec2(uTime*0.02,fb(q*1.6-uTime*0.015)*1.3)); vec3 rb = 0.55+0.45*cos(6.283*(f*1.7+uTime*0.035+vec3(0.0,0.33,0.67))); c = mix(c, rb*rb*0.9, smoothstep(0.42,0.78,f)*0.7); }
  gl_FragColor = vec4(max(c,0.0),1.0);
}` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = -1000;
  }
  set(b: Biome, st: StyleDef) {
    const L = (n: number, c: THREE.Color) => { const q = lin(hex(n)); c.setRGB(q[0], q[1], q[2], THREE.LinearSRGBColorSpace); };
    L(b.sky[0], this.u.uA.value); L(b.sky[1], this.u.uB.value); L(b.sky[2], this.u.uC.value); L(b.glow, this.u.uGlow.value); L(b.accent, this.u.uAcc.value); this.u.uKind.value = b.skyKind; this.u.uPoster.value = st.id === 'bit8' ? 9 : st.id === 'bit16' ? 18 : 0;
  }
  update(cam: THREE.PerspectiveCamera, target: THREE.Vector3) { this.u.uRay.value.extractRotation(cam.matrixWorld); this.u.uAsp.value = cam.aspect; this.u.uShift.value.set(target.x * 0.006 + target.z * 0.004, target.y * 0.006); }
}

export class Floor {
  mesh: THREE.Mesh; u: Record<string, THREE.IUniform>;
  constructor() {
    this.u = { uNoise: G.uNoise, uTime: G.uTime, uCol: { value: new THREE.Color() }, uAbyss: G.uAbyss, uKind: { value: 0 }, uFade: { value: 150 }, uCenter: { value: new THREE.Vector3() }, uGlow: { value: new THREE.Color() }, uPulse: G.uPulse };
    const g = new THREE.PlaneGeometry(700, 700); g.rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, toneMapped: false,
      vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
      fragmentShader: NOISE + `
varying vec3 vW; uniform float uTime, uKind, uFade, uPulse; uniform vec3 uCol, uAbyss, uCenter, uGlow;
void main(){ int K = int(uKind+0.5); vec2 p = vW.xz; float d = length(p-uCenter.xz); float f = 1.0-smoothstep(uFade*0.35,uFade,d); vec3 c = uCol; float a = f;
  if (K == 0) { float n = fb(p*0.10+vec2(uTime*0.05,0.0)+fb(p*0.22)*0.6); c = mix(uAbyss, uCol, smoothstep(0.35,0.7,n)); a *= 0.55+0.45*smoothstep(0.3,0.6,n); }
  else if (K == 1) { float w1 = n2(p*0.55+vec2(uTime*0.22,uTime*0.1)), w2 = n2(p*0.62-vec2(uTime*0.17,-uTime*0.13)); float fo = smoothstep(0.035,0.0,abs(w1-w2)); c = mix(uCol*0.55, uCol*1.25, w1*0.7+w2*0.5); c += fo*0.45; a *= 0.92; }
  else if (K == 2) { float n = fb(p*0.14+vec2(uTime*0.05,uTime*0.02)+fb(p*0.3-uTime*0.03)*0.8); float cr = smoothstep(0.42,0.6,n); c = mix(vec3(0.11,0.015,0.01), uCol*2.6, cr); c += vec3(1.0,0.75,0.25)*2.4*smoothstep(0.62,0.74,n); }
  else if (K == 3) { vec2 g = abs(fract(p*0.25)-0.5)/fwidth(p*0.25); float l = 1.0-min(min(g.x,g.y)*0.8,1.0); float wave = smoothstep(0.92,1.0,sin(d*0.12-uTime*2.2)); c = uCol*(l*(1.0+uPulse) + 0.05 + l*wave*2.0); a = f*(0.35+l*0.65); }
  else if (K == 4) { float r = d*0.05, an = atan(p.y-uCenter.z, p.x-uCenter.x); float n = fb(vec2(an*1.2+uTime*0.05+r*0.6, r-uTime*0.12)); c = mix(uAbyss*0.6, uCol*1.3, smoothstep(0.45,0.85,n)); a *= 0.85; }
  else if (K == 5) { vec2 g = p*0.5; float l = smoothstep(0.04,0.0,abs(fract(g.y)-0.5)); c = mix(uCol, vec3(0.42,0.62,0.86), l*0.35); a *= 0.9; }
  else { float n = fb(p*0.07+fb(p*0.12+uTime*0.02)*1.2); c = mix(vec3(0.86,0.83,0.76), uCol, smoothstep(0.42,0.62,n)); a *= smoothstep(0.38,0.55,n); }
  gl_FragColor = vec4(c, a); }` }));
    this.mesh.renderOrder = -900; this.mesh.frustumCulled = false;
  }
  set(b: Biome) { const k = { cloud: 0, water: 1, lava: 2, grid: 3, void: 4, paper: 5, ink: 6, none: 7 }[b.floor]; this.mesh.visible = k !== 7; this.u.uKind.value = k; const q = lin(hex(b.floorCol)); this.u.uCol.value.setRGB(...q, THREE.LinearSRGBColorSpace); const g = lin(hex(b.glow)); this.u.uGlow.value.setRGB(...g, THREE.LinearSRGBColorSpace); this.u.uFade.value = b.fogF * 1.05; }
}

const WEATHER = { none: 0, snow: 1, ember: 2, leaf: 3, rain: 4, dust: 5, fire: 6, bubble: 7 };
export class Weather {
  pts: THREE.Points; u: Record<string, THREE.IUniform>; n = 420;
  constructor() {
    const n = this.n, p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { p[i * 3] = Math.random(); p[i * 3 + 1] = Math.random(); p[i * 3 + 2] = Math.random(); s[i] = Math.random(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1));
    this.u = { uTime: G.uTime, uKind: { value: 0 }, uC: { value: new THREE.Vector3() }, uSize: { value: 1 }, uPx: { value: 700 }, uCol: { value: new THREE.Color() }, uCol2: { value: new THREE.Color() }, uSq: { value: 0 }, uBox: { value: new THREE.Vector3(44, 26, 34) } };
    this.pts = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, toneMapped: false,
      vertexShader: `attribute float s; uniform float uTime,uKind,uPx; uniform vec3 uC,uBox; varying float vS; varying float vA; varying float vR;
void main(){ vS=s; int K=int(uKind+0.5); vec3 v=vec3(0.3,0.0,0.1); float sz=0.09; if(K==1){v=vec3(-0.8,-1.6,0.3);sz=0.10;} else if(K==2){v=vec3(0.5,1.5,0.2);sz=0.08;} else if(K==3){v=vec3(-1.1,-0.75,0.2);sz=0.15;} else if(K==4){v=vec3(-1.0,-16.0,0.0);sz=0.07;} else if(K==5){v=vec3(-0.5,0.15,0.1);sz=0.05;} else if(K==6){v=vec3(0.1,0.1,0.1);sz=0.10;} else {v=vec3(0.0,1.0,0.0);sz=0.13;}
 vec3 p = position*uBox + v*(0.6+s*0.8)*uTime + vec3(sin(uTime*(0.5+s)+s*40.0), sin(uTime*(0.4+s*0.7)+s*17.0)*0.6, cos(uTime*0.6+s*23.0))*(K==4?0.0:0.7); p = mod(p - uC + uBox*0.5, uBox) - uBox*0.5 + uC; vec3 e = abs(p-uC)/(uBox*0.5); vA = 1.0-smoothstep(0.7,1.0,max(e.x,max(e.y,e.z))); if(K==6) vA *= 0.5+0.5*sin(uTime*(1.5+s*2.0)+s*60.0); vR = uTime*(0.5+s*2.0)+s*6.28;
 gl_Position = projectionMatrix*viewMatrix*vec4(p,1.0); gl_PointSize = max(1.0, uPx*sz*(0.6+s*0.8)*projectionMatrix[1][1]/gl_Position.w); if (projectionMatrix[1][1] > 1.6 && gl_Position.w < 9.0) gl_PointSize = min(gl_PointSize, uPx*0.02); gl_PointSize = min(gl_PointSize, uPx*0.045); }`,
      fragmentShader: `uniform vec3 uCol,uCol2; uniform float uKind,uSq; varying float vS,vA,vR; void main(){ vec2 q=gl_PointCoord-0.5; int K=int(uKind+0.5); float a; vec3 c = mix(uCol,uCol2,step(0.5,vS)); if(uSq>0.5) a = step(max(abs(q.x),abs(q.y)),0.36); else if(K==3){ float cs=cos(vR),sn=sin(vR); q=mat2(cs,-sn,sn,cs)*q; a = smoothstep(0.5,0.42,length(vec2(q.x*1.05,q.y*2.3))); } else if(K==7) a = smoothstep(0.5,0.44,length(q))*(0.25+smoothstep(0.34,0.46,length(q))); else a = smoothstep(0.5,0.05,length(q)); if(K==2||K==6) c*=2.6; gl_FragColor=vec4(c,a*vA*(K==5?0.55:0.9)); }` }));
    this.pts.frustumCulled = false; this.pts.renderOrder = 50;
  }
  set(b: Biome, st: StyleDef) { const k = WEATHER[b.weather]; this.pts.visible = k !== 0; this.u.uKind.value = k; const c: Record<string, [number, number]> = { none: [0, 0], snow: [0xffffff, 0xdff4ff], ember: [0xff8a2e, 0xffd04a], leaf: [b.leaf2, b.accent], rain: [0xbfd8ff, 0xffffff], dust: [b.glow, 0xffffff], fire: [b.glow, 0xffe9a0], bubble: [0xffffff, b.glow] }; const [p, q] = c[b.weather]; const a = lin(hex(p)), d = lin(hex(q)); this.u.uCol.value.setRGB(...a, THREE.LinearSRGBColorSpace); this.u.uCol2.value.setRGB(...d, THREE.LinearSRGBColorSpace); this.u.uSq.value = st.motes === 'square' ? 1 : 0; }
}
