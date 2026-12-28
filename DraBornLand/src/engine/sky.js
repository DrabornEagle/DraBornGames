import * as T from 'three'
import {rng,clamp,smooth} from './math.js'

// Evaluate a gradient in world space so it remains level when looking up.
// All shader colours are in linear RGB. Stars and the sun share a single draw.
const vertexShader=`
  varying vec3 direction;
  void main(){
    direction=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`
const fragmentShader=`
  varying vec3 direction;
  uniform float daylight;
  uniform float dusk;
  uniform vec3 horizon;
  uniform vec3 sun;
  float star(vec3 p){
    vec3 cell=floor(p);
    vec3 q=fract(cell*.1031);
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  void main(){
    vec3 d=normalize(direction);
    vec3 zenith=mix(vec3(.005,.008,.052),vec3(.034,.314,.876),daylight);
    zenith=mix(zenith,vec3(.222,.122,.538),dusk*.55);
    float angle=smoothstep(-.06,.81,d.y);
    vec3 col=mix(horizon,zenith,pow(angle,.48));
    float sd=length(sun-d);
    col+=vec3(1.0,.58,.24)*(.38+dusk*.69)*pow(max(0.,1.-sd),4.);
    col+=vec3(1.,.86,.45)*.21*pow(max(0.,1.-sd),12.);
    col+=vec3(1.,.93,.58)*(1.-smoothstep(.048,.051,sd));
    float st=star(d*194.);
    col+=angle*(1.-daylight)*step(.9967,st)*vec3(.75,.78,1.);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }
`

export function sky(scene,camera) {
  const hemi=new T.HemisphereLight(0xd1e9ff,0xffc397,2.1)
  const key=new T.DirectionalLight(0xffecbe,1.83)
  scene.add(hemi,key)
  scene.fog=new T.Fog(0xc8efff,28,86)
  const uniforms={daylight:{value:1},dusk:{value:0},horizon:{value:scene.fog.color},sun:{value:new T.Vector3()}}
  const dome=new T.Mesh(new T.SphereGeometry(170,32,16),new T.ShaderMaterial({
    uniforms,vertexShader,fragmentShader,side:T.BackSide,depthWrite:false
  }))
  dome.frustumCulled=false;dome.renderOrder=-99
  scene.add(dome)
  const rand=rng(3)
  const clouds=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial({fog:false,transparent:true,opacity:.81,depthWrite:false}),144)
  const m=new T.Object3D()
  for(let j=0;j<36;j++){
    const a=rand()*Math.PI*2,r=40+rand()*72,h=29+rand()*22
    for(let i=0;i<4;i++){
      m.position.set(Math.cos(a)*r+rand()*21,h+rand()*3,Math.sin(a)*r+rand()*5)
      m.scale.set(9+rand()*19,1.7+rand()*3,4+rand()*10)
      m.updateMatrix(); clouds.setMatrixAt(j*4+i,m.matrix)
    }
  }
  scene.add(clouds)
  clouds.renderOrder=-20

  const count=460
  const seeds=Array.from({length:count},()=>[rand(),rand(),rand()])
  const particles=new T.BufferGeometry()
  const positions=new T.BufferAttribute(new Float32Array(count*3),3)
  particles.setAttribute('position',positions)
  const weather=new T.Points(particles,new T.PointsMaterial({color:0xddefff,size:.063,transparent:true,opacity:.81,depthWrite:false}))
  weather.frustumCulled=false
  scene.add(weather)
  let low=false
  return {
    quality(isLow){low=isLow},
    tick(p,t,clock,zone,wet,underground){
      const a=(clock-.25)*Math.PI*2
      const angle=Math.sin(a)
      const day=smooth(clamp((angle+.223)/.542,0,1))
      const dusk=clamp(1-Math.abs(angle)*4.43,0,1)
      const rain=zone===2||zone===0&&clock>.56&&clock<.64
      const snow=zone===1,sand=zone===3
      uniforms.daylight.value=day;uniforms.dusk.value=dusk
      uniforms.sun.value.set(.61*Math.cos(a),angle,-.78*Math.cos(a)).normalize()
      scene.fog.color.setRGB(.028+.62*day,.036+.83*day,.12+.88*day)
      if(dusk) scene.fog.color.lerp(new T.Color(0xff9862),dusk*.72)
      if(sand) scene.fog.color.lerp(new T.Color(0xffcd86),day*.46)
      if(rain) scene.fog.color.lerp(new T.Color(0x8fbad3),day*.68)
      if(underground)scene.fog.color.set(0x25283b)
      if(wet)scene.fog.color.set(0x0e7292)
      scene.fog.near=wet?1:underground?4:rain?13:low?12:25
      scene.fog.far=wet?11:underground?26:rain?54:low?55:87
      hemi.intensity=underground?1.49:.73+(rain?1.06:1.69)*day
      hemi.color.setRGB(.37+day*.39,.5+day*.38,1)
      hemi.groundColor.setRGB(.27+day*.63,.25+day*.35,.41)
      key.position.copy(uniforms.sun.value)
      key.position.y=Math.max(.341,key.position.y)
      key.position.z+=.455
      key.intensity=underground?.23:.42+(rain?.88:1.83)*day
      key.color.setRGB(.68+day*.32,.681+day*.18-dusk*.34,1-day*.34-dusk*.42)
      dome.position.copy(camera.position)
      clouds.position.copy(camera.position);clouds.position.y-=15
      clouds.rotation.y=t*.004
      weather.visible=!wet&&!underground
      weather.material.color.set(snow?0xffffff:sand?0xffb645:rain?0x9fe3ff:0xffec84)
      weather.material.size=snow?.094:sand?.054:rain?.049:.038
      weather.material.opacity=snow?.92:sand?.51:rain?.69:.86
      const n=rain||snow?count:sand?193:77
      particles.setDrawRange(0,n)
      weather.position.copy(camera.position)
      for(let i=0;i<n;i++){
        const [x,y,z]=seeds[i]
        const s=rain?1.41:snow?.124:sand?.04:.013
        positions.setXYZ(i,((x+t*(sand?.31:rain?.074:.018))%1-.5)*23,
          (y-t*s-Math.floor(y-t*s)-.33)*12,(z-.5)*23+Math.sin(i+t)*.32)
      }
      positions.needsUpdate=true
    }
  }
}
