import * as THREE from 'three';
import type { StyleDef } from './styles.ts';
const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const DOWN = `varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float thr; void main(){ vec3 c = texture2D(t,vUv).rgb*0.25; c += (texture2D(t,vUv+px*vec2(1.,1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,-1.)).rgb)*0.125; c += (texture2D(t,vUv+px*vec2(2.,0.)).rgb+texture2D(t,vUv+px*vec2(-2.,0.)).rgb+texture2D(t,vUv+px*vec2(0.,2.)).rgb+texture2D(t,vUv+px*vec2(0.,-2.)).rgb)*0.0625; if(thr>0.0){ c = min(c, vec3(14.0)); float l = max(c.r,max(c.g,c.b)); c *= smoothstep(thr*0.75, thr*1.7, l); } gl_FragColor = vec4(c,1.0); }`;
const UP = `varying vec2 vUv; uniform sampler2D t; uniform sampler2D base; uniform vec2 px; uniform float mixb; void main(){ vec3 c = texture2D(t,vUv).rgb*0.25; c += (texture2D(t,vUv+px*vec2(1.,0.)).rgb+texture2D(t,vUv+px*vec2(-1.,0.)).rgb+texture2D(t,vUv+px*vec2(0.,1.)).rgb+texture2D(t,vUv+px*vec2(0.,-1.)).rgb)*0.125; c += (texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb)*0.0625; gl_FragColor = vec4(texture2D(base,vUv).rgb + c*mixb,1.0); }`;
const COMP = `
varying vec2 vUv; uniform sampler2D tS, tD, tB, tF, tSnap; uniform vec2 uR, uOut; uniform float uTime, uStep, uNear, uFar, uFocus, uFocR;
uniform float uPxl, uLev, uDit, uOutl, uInk, uPaper, uBloom, uExp, uSat, uCon, uVig, uCa, uScan, uGrain, uDof, uBars, uTone;
uniform float uWipe, uWK, uHurt, uFlash, uIris, uAsp; uniform vec2 uWC; uniform vec3 uWCol, uTint; uniform float uDanger;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float bay(vec2 p){ ivec2 q=ivec2(mod(p,4.0)); int i=q.x+q.y*4; float m[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); return (m[i]+0.5)/16.0-0.5; }
float ld(vec2 uv){ float z = texture2D(tD,uv).x; return uNear*uFar/(uFar - z*(uFar-uNear)); }
vec3 aces(vec3 x){ x*=0.72; return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); }
vec3 scene(vec2 uv){
  if (uInk > 0.5) uv += (vec2(vn(uv*vec2(uAsp,1.)*34.0+uStep*3.7), vn(uv*vec2(uAsp,1.)*34.0+9.0+uStep*5.1))-0.5)*0.0042;
  vec2 suv = uv; if (uPxl > 0.5) suv = (floor(uv*uR)+0.5)/uR;
  vec3 c; if (uCa > 0.0) { vec2 o = (suv-0.5)*0.0045*uCa*dot(suv-0.5,suv-0.5)*4.0; c = vec3(texture2D(tS,suv+o).r, texture2D(tS,suv).g, texture2D(tS,suv-o).b); } else c = texture2D(tS,suv).rgb;
  float d0 = ld(suv);
  if (uDof > 0.0) { float coc = clamp((abs(d0-uFocus)-uFocR)/(uFocR*3.2),0.0,1.0); if (d0 < uFocus) coc = clamp((uFocus-uFocR*1.1-d0)/(uFocR*1.1),0.0,1.0); c = mix(c, texture2D(tF,suv).rgb, coc*uDof); }
  if (uOutl > 0.0) { vec2 o = (uPxl>0.5 ? 1.0 : (uInk>0.5 ? max(1.0,uOut.y/620.0) : 1.2))/uR; float a=ld(suv+vec2(o.x,0.)),b=ld(suv-vec2(o.x,0.)),e=ld(suv+vec2(0.,o.y)),f=ld(suv-vec2(0.,o.y)); float k = max(abs(a+b-2.0*d0), abs(e+f-2.0*d0)); float far = 1.0-smoothstep(uFocus+26.0,uFocus+90.0,d0); float ed = smoothstep(0.22,0.6,k)*far; if (uPxl>0.5) ed *= step(d0, min(min(a,b),min(e,f))+0.05); c = mix(c, uInk>0.5 ? vec3(0.02,0.022,0.035) : c*0.18, ed*uOutl); }
  c += texture2D(tB,uv).rgb*uBloom*0.55; c *= uExp; 
  c = uTone > 0.5 ? aces(c) : clamp(c,0.0,1.0);
  float l = dot(c,vec3(0.2126,0.7152,0.0722)); c = mix(vec3(l),c,uSat); c = pow(max(c,0.0),vec3(1.0/2.2)); c = (c-0.5)*uCon+0.5; c *= uTint;
  if (uLev > 0.0) { vec2 p = floor(uv*uR); c += bay(p)*uDit/uLev; c = floor(clamp(c,0.,1.)*uLev+0.5)/uLev; }
  if (uPaper > 0.0) { vec2 p = uv*uOut; float g = vn(p*0.9)*0.35+vn(p*0.45+4.0)*0.3+vn(p*0.02+9.0)*0.35; c *= 1.0-uPaper*0.075*(1.0-g)*1.6; float fb = vn(vec2(p.x*0.03,p.y*0.9))*0.04; c -= fb*uPaper; }
  if (uScan > 0.0) { float s = uPxl>0.5 ? sin(fract(uv.y*uR.y)*3.14159) : 0.5+0.5*sin(uv.y*uOut.y*1.6); c *= 1.0-uScan*0.32*(1.0-s); }
  return c;
}
void main(){
  vec2 uv = vUv; vec3 c = scene(uv);
  float v = length((uv-0.5)*vec2(1.0,0.9)); c *= 1.0-uVig*smoothstep(0.32,0.82,v); if (uGrain>0.0) c += (h(uv*uOut*0.5+uTime)-0.5)*0.09*uGrain;
  if (uDanger > 0.0) { float e = smoothstep(0.25,0.85,v*1.15+0.08*sin(uTime*7.0)); c = mix(c, vec3(0.75,0.02,0.04), e*uDanger*0.6); }
  c = mix(c, vec3(1.0,0.12,0.18), uHurt*0.35*smoothstep(0.1,0.7,v)); c += uFlash;
  if (uBars > 0.0) { float b = step(uBars, uv.y)*step(uv.y, 1.0-uBars); c *= b; }
  if (uWipe < 1.0) {
    vec2 q = (uv-uWC)*vec2(uAsp,1.0); float r = length(q); float R = uWipe*uWipe*2.6*(0.6+0.4*uWipe) ; int K = int(uWK+0.5); float m; float ring = 0.0; vec2 su = uv;
    if (K==1) { vec2 g = floor(uv*vec2(uAsp,1.0)*22.0); float n = h(g); float e = length((g+0.5)/22.0-uWC*vec2(uAsp,1.0)); m = step(e+n*0.38, R); ring = step(abs(e+n*0.38-R),0.05); }
    else if (K==2) { vec2 p = uv*vec2(uAsp,1.0)*6.5; vec2 ip=floor(p); float bd=9.0; vec2 bi=vec2(0.); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 o=ip+vec2(i,j); vec2 cc=o+vec2(h(o),h(o+5.2)); float dd=dot(p-cc,p-cc); if(dd<bd){bd=dd;bi=o;} } float n=h(bi+1.3); float e=length((bi+0.5)/6.5-uWC*vec2(uAsp,1.0))+n*0.3; float k=clamp((R-e)*3.0,0.0,1.0); m=step(0.999,k); su = uv + (vec2(h(bi+2.0),h(bi+3.0))-0.5)*k*0.35 + vec2(0.0,k*k*0.25); ring = (k>0.0&&k<0.999)?0.35*k:0.0; }
    else if (K==3) { float e = uv.x*0.82+uv.y*0.18 + (vn(vec2(uv.y*16.0,3.0))-0.5)*0.05+(vn(vec2(uv.y*70.0,3.0))-0.5)*0.018; float k = uWipe*1.25-0.1; m = step(e,k); ring = smoothstep(0.022,0.0,abs(e-k)); }
    else if (K==4) { float ln = floor(uv.y*46.0); float n = h(vec2(ln,floor(uTime*20.0))); m = step(h(vec2(ln,1.0))*0.75+abs(uv.x-uWC.x)*0.25, uWipe); su.x += (n-0.5)*0.16*(1.0-m); ring = (1.0-m)*step(0.86,n)*0.5; }
    else { float w = 0.03*sin(atan(q.y,q.x)*8.0+uTime*9.0); m = smoothstep(R+0.004,R-0.004,r+w*0.6); ring = smoothstep(0.075,0.0,abs(r+w*0.6-R)); su = uv + normalize(q+1e-4)*0.03*smoothstep(0.22,0.0,abs(r-R))*(1.0-m); }
    vec3 old = texture2D(tSnap, su).rgb; c = mix(old, c, m) + uWCol*ring*1.15;
  }
  if (uIris < 1.0) { float r = length((uv-uWC)*vec2(uAsp,1.0)); float R = uIris*uIris*2.2; c *= smoothstep(R+0.004,R-0.004,r); c += uWCol*smoothstep(0.03,0.0,abs(r-R))*step(0.002,uIris)*0.8; }
  gl_FragColor = vec4(c,1.0);
}`;
export type Quality = 0 | 1 | 2;
export class Post {
  rt!: THREE.WebGLRenderTarget; snap: THREE.WebGLRenderTarget; b: THREE.WebGLRenderTarget[] = []; u: THREE.WebGLRenderTarget[] = []; f: THREE.WebGLRenderTarget[] = [];
  private q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); private s = new THREE.Scene(); private c = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private down: THREE.ShaderMaterial; private up: THREE.ShaderMaterial; comp: THREE.ShaderMaterial; W = 1; H = 1; sw = 1; sh = 1; bloomOn = true; dofOn = true; samples = 4; private key = '';
  constructor(private r: THREE.WebGLRenderer) {
    const mk = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
    this.down = mk(DOWN, { t: { value: null }, px: { value: new THREE.Vector2() }, thr: { value: 0 } }); this.up = mk(UP, { t: { value: null }, base: { value: null }, px: { value: new THREE.Vector2() }, mixb: { value: 1 } });
    const U: Record<string, THREE.IUniform> = {}; for (const k of 'uTime uStep uNear uFar uFocus uFocR uPxl uLev uDit uOutl uInk uPaper uBloom uExp uSat uCon uVig uCa uScan uGrain uDof uBars uTone uWK uHurt uFlash uAsp uDanger'.split(' ')) U[k] = { value: 0 };
    Object.assign(U, { tS: { value: null }, tD: { value: null }, tB: { value: null }, tF: { value: null }, tSnap: { value: null }, uR: { value: new THREE.Vector2() }, uOut: { value: new THREE.Vector2() }, uWipe: { value: 1 }, uIris: { value: 1 }, uWC: { value: new THREE.Vector2(0.5, 0.5) }, uWCol: { value: new THREE.Color(1, 1, 1) }, uTint: { value: new THREE.Color(1, 1, 1) } });
    this.comp = mk(COMP, U); this.snap = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); this.q.frustumCulled = false; this.s.add(this.q);
  }
  setStyle(st: StyleDef) { const p = st.post, u = this.comp.uniforms; u.uPxl.value = p.px > 0 ? 1 : 0; u.uLev.value = p.levels; u.uDit.value = p.dither; u.uOutl.value = p.outline; u.uInk.value = p.ink; u.uPaper.value = p.paper; u.uExp.value = p.exposure; u.uSat.value = p.sat; u.uCon.value = p.con; u.uVig.value = p.vig; u.uCa.value = p.ca; u.uScan.value = p.scan; u.uGrain.value = p.grain; u.uBars.value = p.bars; u.uTone.value = st.shade === 'unlit' || st.shade === 'toon' ? 0 : 1; this.style = st; }
  style!: StyleDef;
  /** Çıktı boyutu ve sahne boyutu */
  size(W: number, H: number, scale: number) {
    const px = this.style.post.px; const asp = W / H; const sh = px ? Math.round(asp < 1 ? px * 1.35 : px) : Math.max(2, Math.round(H * scale)), sw = Math.max(2, Math.round(sh * asp)); const smp = px ? 0 : this.samples; const key = [W, H, sw, sh, smp, this.bloomOn, this.dofOn].join();
    if (key === this.key) return; this.key = key; this.W = W; this.H = H; this.sw = sw; this.sh = sh; this.rt?.depthTexture?.dispose(); this.rt?.dispose(); [...this.b, ...this.u, ...this.f].forEach(t => t.dispose()); this.b = []; this.u = []; this.f = [];
    const filt = px ? THREE.NearestFilter : THREE.LinearFilter; this.rt = new THREE.WebGLRenderTarget(sw, sh, { type: THREE.HalfFloatType, samples: smp, minFilter: filt, magFilter: filt }); this.rt.depthTexture = new THREE.DepthTexture(sw, sh, THREE.UnsignedIntType);
    const T = (w: number, h: number) => new THREE.WebGLRenderTarget(Math.max(2, Math.round(w)), Math.max(2, Math.round(h)), { type: THREE.HalfFloatType, depthBuffer: false });
    if (this.bloomOn) { const base = Math.min(H, 720), bw = base * asp; for (let i = 1; i <= 5; i++) this.b.push(T(bw / 2 ** i, base / 2 ** i)); for (let i = 1; i <= 4; i++) this.u.push(T(bw / 2 ** i, base / 2 ** i)); }
    if (this.dofOn) this.f.push(T(sw / 2, sh / 2), T(sw / 4, sh / 4), T(sw / 2, sh / 2)); this.snap.setSize(Math.min(W, 1280), Math.round(Math.min(W, 1280) / asp));
  }
  private pass(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null) { this.q.material = m; this.r.setRenderTarget(t); this.r.render(this.s, this.c); }
  private dn(src: THREE.Texture, w: number, h: number, dst: THREE.WebGLRenderTarget, thr = 0) { const u = this.down.uniforms; u.t.value = src; u.px.value.set(1 / w, 1 / h); u.thr.value = thr; this.pass(this.down, dst); }
  run(cam: THREE.PerspectiveCamera, time: number, focus: number, focR: number, toSnap = false) {
    const u = this.comp.uniforms, p = this.style.post;
    if (!toSnap) {
      if (this.bloomOn && p.bloom > 0) { this.dn(this.rt.texture, this.sw, this.sh, this.b[0], 0.95); for (let i = 1; i < 5; i++) this.dn(this.b[i - 1].texture, this.b[i - 1].width, this.b[i - 1].height, this.b[i]); let prev = this.b[4]; for (let i = 3; i >= 0; i--) { const q = this.up.uniforms; q.t.value = prev.texture; q.base.value = this.b[i].texture; q.px.value.set(1 / prev.width, 1 / prev.height); q.mixb.value = 0.9; this.pass(this.up, this.u[i]); prev = this.u[i]; } }
      if (this.dofOn && p.dof > 0) { this.dn(this.rt.texture, this.sw, this.sh, this.f[0]); this.dn(this.f[0].texture, this.f[0].width, this.f[0].height, this.f[1]); this.dn(this.f[1].texture, this.f[1].width * 0.8, this.f[1].height * 0.8, this.f[2]); }
    }
    u.tS.value = this.rt.texture; u.tD.value = this.rt.depthTexture; u.tB.value = this.bloomOn ? this.u[0].texture : null; u.tF.value = this.dofOn ? this.f[2].texture : null; u.tSnap.value = toSnap ? null : this.snap.texture; u.uBloom.value = this.bloomOn ? p.bloom : 0; u.uDof.value = this.dofOn ? p.dof : 0;
    u.uR.value.set(this.sw, this.sh); u.uOut.value.set(this.W, this.H); u.uTime.value = time % 1000; u.uStep.value = Math.floor(time * 6) % 64; u.uNear.value = cam.near; u.uFar.value = cam.far; u.uFocus.value = focus; u.uFocR.value = focR; u.uAsp.value = this.W / this.H;
    const w = u.uWipe.value; if (toSnap) u.uWipe.value = 1; this.pass(this.comp, toSnap ? this.snap : null); if (toSnap) u.uWipe.value = w;
  }
}
