// Ortak aydınlatma uniform'ları + chunk / varlık / gölge shader'ları
import * as THREE from 'three';
export const U = {
  uTex: { value: null }, uTime: { value: 0 }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 1, 1) },
  uAmb: { value: new THREE.Color(.5, .6, .8) }, uGround: { value: new THREE.Color(.3, .3, .3) }, uFog: { value: new THREE.Color(.6, .75, .9) }, uFogR: { value: new THREE.Vector2(60, 100) },
  uShadow: { value: null }, uShadowM: { value: new THREE.Matrix4() }, uShadowOn: { value: 0 }, uWind: { value: 1 }, uCam: { value: new THREE.Vector3() }, uUnder: { value: 0 }, uGlowCol: { value: new THREE.Color(1.25, .78, .42) }, uMinL: { value: .035 }, uFlash: { value: 0 }, uHeld: { value: new THREE.Vector4(0, 0, 0, 0) },
};
const LIGHT = /* glsl */`
uniform vec3 uSun, uSunCol, uAmb, uGround, uFog, uCam, uGlowCol; uniform vec2 uFogR; uniform float uShadowOn, uTime, uMinL, uUnder, uFlash; uniform highp sampler2DShadow uShadow; uniform vec4 uHeld;
in vec4 vSh; in vec3 vW;
float shadow(float ndl){
  if(uShadowOn<.5) return 1.; vec3 p=vSh.xyz/vSh.w*.5+.5; if(p.x<.0||p.y<.0||p.x>1.||p.y>1.||p.z>1.) return 1.;
  p.z-=mix(.0022,.0007,ndl); float s=0.; const float o=.00042;
  s+=texture(uShadow,p+vec3(-o,-o,0)); s+=texture(uShadow,p+vec3(o,-o,0)); s+=texture(uShadow,p+vec3(-o,o,0)); s+=texture(uShadow,p+vec3(o,o,0));
  float e=smoothstep(.5,.42,max(abs(p.x-.5),abs(p.y-.5))); return mix(1.,s*.25,e);
}
vec3 lightAt(vec3 n,float sky,float blk,float ao){
  float ndl=max(dot(n,uSun),0.); float vis=smoothstep(.62,.98,sky); if(vis>0.&&ndl>0.) vis*=shadow(ndl);
  float s=sky*sky*(.35+.65*sky); vec3 amb=mix(uGround,uAmb,n.y*.5+.5)*s;
  float b=blk; vec3 d=vW-uHeld.xyz; if(uHeld.w>0.) b=max(b,uHeld.w*clamp(1.-length(d)/11.,0.,1.));
  float fl=1.+sin(uTime*9.+vW.x*.7+vW.z)*.025; vec3 t=uGlowCol*(b*b*(.45+.75*b*b))*1.35*fl;
  return (amb+uSunCol*ndl*vis)*mix(1.,ao,.92)+t*mix(1.,ao,.75)+uMinL+uFlash*s;
}
vec3 finish(vec3 c){
  float d=length(vW-uCam); float f=smoothstep(uFogR.x,uFogR.y,d); c=mix(c,uFog,f); if(uUnder>.5) c=mix(c,vec3(.02,.11,.22),1.-exp(-d*.07));
  c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.88)*.93; c=c*(2.35*c+.05)/(c*(2.2*c+.62)+.13); return pow(clamp(c,0.,1.),vec3(.4545));
}`;
const CV = /* glsl */`precision highp float; precision highp int;
in vec4 aP; in vec2 aU; in vec4 aD; uniform mat4 modelMatrix, viewMatrix, projectionMatrix, uShadowM; uniform float uTime, uWind;
out vec2 vU; out vec3 vL; out vec3 vN; out vec3 vW; out vec4 vSh; flat out float vT; flat out int vF;
const vec3 NN[8]=vec3[8](vec3(1,0,0),vec3(-1,0,0),vec3(0,1,0),vec3(0,-1,0),vec3(0,0,1),vec3(0,0,-1),vec3(0,.85,.3),vec3(0,1,0));
void main(){ int f=int(aP.w+.5); vec3 p=aP.xyz/16.; vec4 w=modelMatrix*vec4(p,1.);
 if((f&8)!=0){ float a=uTime*1.7+w.x*.8+w.z*.6; w.x+=sin(a)*.045*uWind; w.z+=cos(a*1.1+w.y)*.045*uWind; }
 if((f&16)!=0) w.y+=sin(uTime*1.4+w.x*.9)*.03+cos(uTime*1.1+w.z*1.1)*.03;
 vF=f; vN=NN[f&7]; vU=aU/16.; vT=aD.x; vL=vec3(aD.z,aD.w,aD.y)/255.; vW=w.xyz; vSh=uShadowM*vec4(w.xyz+vN*.06,1.); gl_Position=projectionMatrix*viewMatrix*w; }`;
const CF = /* glsl */`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2DShadow;
in vec2 vU; in vec3 vL; in vec3 vN; flat in float vT; flat in int vF; uniform sampler2DArray uTex; out vec4 o; ${LIGHT}
void main(){
 vec2 uv=vU;
#ifdef LAVA
 bool lava=int(vT+.5)==LAVA; if(lava){ uv+=vec2(sin(uTime*.35+vU.y*2.)*.12,uTime*.05); }
#endif
#ifdef WATER
 bool water=int(vT+.5)==WATER; if(water) uv+=vec2(uTime*.03,sin(uTime*.4+vU.x)*.06);
#endif
 vec4 t=texture(uTex,vec3(uv,floor(vT+.5)));
#ifdef CUT
 if(t.a<.45) discard;
#endif
 vec3 c=t.rgb*t.rgb; vec3 n=vN; float ao=vL.z;
#ifdef BUMP
 if((vF&7)<6){ vec2 e=vec2(1./32.,0.); float h=dot(t.rgb,vec3(.33)); float hx=dot(texture(uTex,vec3(uv+e.xy,floor(vT+.5))).rgb,vec3(.33))-h, hy=dot(texture(uTex,vec3(uv+e.yx,floor(vT+.5))).rgb,vec3(.33))-h; float k=1.5*smoothstep(34.,10.,length(vW-uCam));
  vec3 tu=abs(vN.x)>.5?vec3(0,0,1):vec3(1,0,0), tv=abs(vN.y)>.5?vec3(0,0,1):vec3(0,1,0); n=normalize(vN-(tu*hx+tv*hy)*k); }
#endif
 vec3 l=lightAt(n,vL.x,vL.y,ao); vec3 col=c*l; float al=1.;
#ifdef LAVA
 if(lava) col=c*(1.7+sin(uTime*1.3+vW.x+vW.z)*.25);
#endif
#ifdef WATER
 al=t.a; vec3 V=normalize(uCam-vW);
 if(water){ vec3 wn=normalize(vec3(sin(vW.x*1.7+uTime*1.3)*.07+sin(vW.z*3.1-uTime*1.7)*.05+sin((vW.x+vW.z)*5.3+uTime*2.6)*.025,1.,cos(vW.z*1.9+uTime*1.1)*.07+cos(vW.x*2.7+uTime*1.9)*.05)); if(vN.y<.5) wn=vN;
  float fr=pow(1.-max(dot(V,wn),0.),4.); vec3 H=normalize(V+uSun); float sp=pow(max(dot(wn,H),0.),180.)*step(.9,vL.x)*shadow(1.); col=mix(col*.85,uFog*(.35+.65*vL.x),fr*.75)+uSunCol*sp*2.2; al=mix(.66,.94,fr); }
 else { float fr=pow(1.-max(dot(V,vN),0.),3.); col=mix(col,uFog*vL.x,fr*.4); al=mix(t.a,.95,fr); }
#endif
 o=vec4(finish(col),al); }`;
const EV = /* glsl */`precision highp float; precision highp int;
in vec3 position; in vec3 normal; in vec3 aC; in vec2 aB; uniform mat4 modelMatrix, viewMatrix, projectionMatrix, uShadowM; uniform mat4 uB[NB];
out vec3 vC; out vec3 vN; out vec3 vW; out vec3 vP; out vec4 vSh; out float vG;
void main(){ mat4 b=uB[int(aB.x+.5)]; vec4 w=modelMatrix*(b*vec4(position/16.,1.)); vN=normalize(mat3(modelMatrix)*(mat3(b)*normal)); vC=aC; vG=aB.y; vP=position-normal*.05; vW=w.xyz; vSh=uShadowM*vec4(w.xyz+vN*.06,1.); gl_Position=projectionMatrix*viewMatrix*w; }`;
const EF = /* glsl */`precision highp float; precision highp sampler2DShadow; in vec3 vC; in vec3 vN; in vec3 vP; in float vG; uniform vec2 uL; uniform vec4 uHit; uniform float uDis, uPx, uAlpha; out vec4 o; ${LIGHT}
float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
void main(){ vec3 cell=floor(vP*uPx); float n=h3(cell); if(uDis>0.&&n<uDis) discard; vec3 c=vC*vC*(.84+.32*n); float ao=.86+.14*vN.y; vec3 l=lightAt(normalize(vN),uL.x,uL.y,ao); vec3 col=mix(c*l,c*(1.6+sin(uTime*5.)*.2),vG); if(uDis>0.) col=mix(col,vec3(3.,1.2,.3),smoothstep(uDis+.12,uDis,n)); col=mix(col,uHit.rgb,uHit.a); o=vec4(finish(col),uAlpha); }`;
const DEP = 'precision highp float; void main(){}';
const base = o => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U }, ...o });
export const mats = {};
export function buildMaterials({ bump, water, lava }) {
  const d = (...a) => { const r = {}; for (const k of a) r[k] = k === 'LAVA' ? lava : k === 'WATER' ? water : 1; if (bump) r.BUMP = 1; return r; };
  for (const k in mats) mats[k].dispose?.();
  mats.solid = base({ vertexShader: CV, fragmentShader: CF, defines: d('LAVA') });
  mats.cut = base({ vertexShader: CV, fragmentShader: CF, defines: d('CUT'), side: THREE.DoubleSide });
  mats.trans = base({ vertexShader: CV, fragmentShader: CF, defines: { WATER: water }, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  mats.chunkDepth = base({ vertexShader: 'precision highp float; in vec4 aP; uniform mat4 modelMatrix,viewMatrix,projectionMatrix; void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aP.xyz/16.,1.); }', fragmentShader: DEP, side: THREE.DoubleSide, colorWrite: false });
}
const hitNone = new THREE.Vector4(1, .1, .05, 0);
export function entityMaterial(nb, o = {}) {
  return base({ vertexShader: EV, fragmentShader: EF, defines: { NB: nb }, transparent: !!o.transparent, side: o.side ?? THREE.FrontSide, depthTest: o.depthTest ?? true, uniforms: { ...U, uB: { value: Array.from({ length: nb }, () => new THREE.Matrix4()) }, uL: { value: new THREE.Vector2(1, 0) }, uHit: { value: hitNone.clone() }, uDis: { value: 0 }, uPx: { value: o.px || 1 }, uAlpha: { value: o.alpha ?? 1 } } });
}
export function entityDepth(nb, src) { return base({ vertexShader: 'precision highp float; precision highp int; in vec3 position; in vec2 aB; uniform mat4 modelMatrix,viewMatrix,projectionMatrix; uniform mat4 uB[NB]; void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*(uB[int(aB.x+.5)]*vec4(position/16.,1.)); }', fragmentShader: DEP, defines: { NB: nb }, uniforms: { uB: src.uniforms.uB }, colorWrite: false }); }

// Güneş gölge haritası
export class Shadows {
  constructor(size, range) {
    this.range = range; this.cam = new THREE.OrthographicCamera(-range, range, range, -range, 1, 240); this.frame = 0;
    const dt = new THREE.DepthTexture(size, size, THREE.UnsignedIntType); dt.compareFunction = THREE.LessEqualCompare; dt.magFilter = dt.minFilter = THREE.LinearFilter;
    this.rt = new THREE.WebGLRenderTarget(size, size, { depthTexture: dt, depthBuffer: true }); this.size = size; U.uShadow.value = dt; this.v = new THREE.Vector3();
  }
  render(r, world, ents, center, sun) {
    const texel = this.range * 2 / this.size, c = this.cam; c.position.copy(center).addScaledVector(sun, 120); c.lookAt(center); c.updateMatrixWorld();
    const v = this.v.copy(center).applyMatrix4(c.matrixWorldInverse); const ox = v.x % texel, oy = v.y % texel; c.left = -this.range + ox; c.right = this.range + ox; c.top = this.range + oy; c.bottom = -this.range + oy;
    const q = this.v.copy(center); // dünya uzayında doku ızgarasına oturt
    const m = c.matrixWorldInverse.elements, px = m[0] * q.x + m[4] * q.y + m[8] * q.z, py = m[1] * q.x + m[5] * q.y + m[9] * q.z; void px; void py;
    c.updateProjectionMatrix(); U.uShadowM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    const old = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false; r.setRenderTarget(this.rt); r.clear(true, true, false);
    world.overrideMaterial = mats.chunkDepth; c.layers.set(1); r.render(world, c); world.overrideMaterial = null;
    const sw = []; ents.traverseVisible(o => { if (o.isMesh && o.userData.depth) { sw.push(o, o.material); o.material = o.userData.depth; } });
    c.layers.set(2); r.render(ents, c); for (let i = 0; i < sw.length; i += 2) sw[i].material = sw[i + 1];
    r.setRenderTarget(old); r.autoClear = ac;
  }
  dispose() { this.rt.depthTexture.dispose(); this.rt.dispose(); U.uShadow.value = null; }
}
