import * as T from 'three'
import {B,names,mapTile,high,worldRadius} from './world.js'
import {rng,hash} from './math.js'

// The texture atlas and geometry share these indices. Tiny quarter-texel insets
// prevent faces from bleeding into one another without blurring the pixel art.
const ids=[...names,'grassWall','snowWall','logTop','mossWall','fern','poppy','aster','grassTuft']
const index=id=>ids.indexOf(id)
const cutouts=new Set([B.water,B.glass,B.torch])
const c4=['#dc514a','#4f1948','#f9b143','#ffe293']
export const colors={
  air:'#080d18',grass:'#84bf4c',dirt:'#95664b',stone:'#838699',wood:'#755036',leaves:'#478842',sand:'#efbb6b',snow:'#e0f5ff',ice:'#73c8ee',plank:'#ce8d4e',brick:'#7d8293',glass:'#97e8ff',crystal:'#27e2d5',coal:'#383545',iron:'#c8bfb8',gold:'#ffc036',torch:'#ffe68b',obsidian:'#41375a',marble:'#d9d1b9',water:'#2098bd',moss:'#58bb65',roof:'#bc4b38',cactus:'#38884c',bedrock:'#353144',grassWall:'#87604c',mossWall:'#89624d',snowWall:'#8f847f',logTop:'#b08151'
}
const atlasW=8,atlasH=4,S=16
function atlas(){
  const canvas=document.createElement('canvas')
  canvas.width=atlasW*S; canvas.height=atlasH*S
  const c=canvas.getContext('2d')
  const rand=rng(542)
  function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  const pixel=(x,y,col)=>rect(x,y,1,1,col)
  for(let i=1;i<ids.length;i++){
    c.save()
    c.translate((i%atlasW)*S,Math.floor(i/atlasW)*S)
    const id=ids[i], primary=colors[id]
    if(primary)rect(0,0,S,S,primary)
    c.beginPath(); c.rect(0,0,S,S); c.clip()
    switch(id){
      case 'brick': case 'marble': case 'roof': case 'plank': case 'obsidian': {
        const wood=id==='plank', step=wood||id==='roof'?4:8
        for(let j=0;j<S;j+=step){
          rect(0,j,S,1,'#160c224d')
          rect(0,j+1,S,1,'#fff7db40')
          for(let k=j*2%16;k<S;k+=16){
            if(!wood){
              rect(k,j,1,step,'#120c224d')
              rect(k+1,j+1,1,step-2,'#fff7d922')
            }
            for(let t=0;t<7;t++)rect(Math.floor(rand()*16),j+Math.floor(rand()*step),Math.floor(rand()*5),1,rand()>.6?'#fff8a723':'#2508251a')
          }
          if(wood&&rand()>.5)rect(Math.floor(rand()*16),j+2,1,1,'#4a2c33')
        }
        if(id==='obsidian') for(let k=0;k<6;k++)pixel(Math.floor(rand()*16),Math.floor(rand()*16),'#ab60d7')
        break
      }
      case 'logTop':
        for(let a=0;a<8;a++)rect(a,a,S-a*2,S-a*2,a===0?colors.wood:a%3===0?'#90653d':'#c38d5c')
        break
      case 'wood': case 'cactus':
        for(let j=0;j<S;j++)rect(j,0,1,S,rand()>.4?'#28132233':'#ffe5a535')
        for(let j=0;j<30;j++)rect(Math.floor(rand()*16),Math.floor(rand()*16),1,Math.floor(rand()*9),rand()>.4?'#1c122a33':'#ffd89533')
        break
      case 'iron':case 'gold':case 'coal':case 'crystal': {
        rect(0,0,S,S,id==='crystal'?'#0e8daa':colors.stone)
        for(let j=0;j<35;j++)rect(Math.floor(rand()*16),Math.floor(rand()*16),3,2,'#211c3820')
        const highlight={iron:'#f0dbcc',gold:'#fff9a4',coal:'#545266',crystal:'#abfffd'}[id]
        for(let j=0;j<6;j++){
          const x=1+(j%2)*8+Math.floor(rand()*4),y=2+Math.floor(j/2)*5
          rect(x-1,y,5,4,'#24143766');rect(x,y-1,3,4,primary);rect(x+2,y,2,2,primary)
          rect(x,y-1,2,1,highlight)
        }
        break
      }
      case 'torch':
        rect(0,0,16,5,'#fffbb9')
        rect(0,5,16,3,'#ffbb40')
        rect(0,8,16,2,'#932d14')
        rect(0,10,16,6,'#74402c')
        break
      case 'water':case 'glass':case 'ice':
        if(id==='glass'){
          c.clearRect(0,0,S,S)
          rect(0,0,S,1,'#cfffff')
          rect(0,0,1,S,'#cfffff')
          rect(0,1,S,S,'#cfffff30')
        }
        for(let j=0;j<8;j++){
          const x=Math.floor(rand()*16),y=Math.floor(rand()*16)
          if(id==='water')rect(x,y,3,1,'#99f0ff48')
          else for(let k=0;k<4;k++)pixel(x+k,y-k,'#cfffff70')
        }
        break
      case 'fern':case 'grassTuft':case 'poppy':case 'aster':
        for(let k=0;k<6;k++){
          let x=3+Math.floor(rand()*10)
          const h=2+Math.floor(rand()*9)
          for(let y=0;y<h;y++){
            pixel(x,15-y,y<4?'#578a34':'#b3cb4b')
            if(y%3===1)x+=x>8?1:-1
          }
        }
        if(id==='poppy'||id==='aster'){
          rect(8,6,1,10,'#4d9a37')
          rect(6,3,5,4,id==='poppy'?c4[0]:'#edeaff')
          rect(7,2,3,6,id==='poppy'?'#ff565f':'#fff3f3')
          rect(7,4,3,2,c4[2])
        }
        break
      default:
        for(let k=0;k<100;k++){
          const x=Math.floor(rand()*16),y=Math.floor(rand()*16),grass=['grass','leaves','moss'].includes(id)
          const tint=rand()>.52?(grass?'#f3f76242':'#fff5c832'):(grass?'#022a331f':'#190b2b1d')
          rect(x,y,rand()>.4?2:1,rand()>.6?2:1,tint)
        }
        if(id.endsWith('Wall'))for(let x=0;x<16;x++){
          const h=4+Math.floor(rand()*4)
          rect(x,0,1,h,colors[id.replace('Wall','')]);rect(x,0,1,2,'#ffefac22')
          pixel(x,h,'#33222c55')
        }
    }
    c.restore()
  }
  const tex=new T.CanvasTexture(canvas)
  tex.colorSpace=T.SRGBColorSpace
  tex.magFilter=T.NearestFilter
  tex.minFilter=T.NearestMipmapLinearFilter
  tex.anisotropy=2
  return tex
}

const faces=[
  [[1,0,0],[0,0,-1],[0,1,0],.86],
  [[-1,0,0],[0,0,1],[0,1,0],.72],
  [[0,1,0],[1,0,0],[0,0,-1],1],
  [[0,-1,0],[1,0,0],[0,0,1],.6],
  [[0,0,1],[1,0,0],[0,1,0],.92],
  [[0,0,-1],[-1,0,0],[0,1,0],.81]
]
const uvSigns=[[-1,-1],[1,-1],[1,1],[-1,1]]
const walls={[B.wood]:index('logTop'),[B.grass]:index('grassWall'),[B.snow]:index('snowWall'),[B.moss]:index('mossWall')}
function tile(b,side){
  if(b===B.wood)return side===2||side===3?walls[b]:b
  return !walls[b]||side===2?b:side===3?B.dirt:walls[b]
}
const texUV=ids.map((_,i)=>uvSigns.map(([a,b])=>[(i%atlasW+.5+a*.467)/atlasW,1-(Math.floor(i/atlasW)+.5-b*.467)/atlasH]))
function batch(){return {p:[],n:[],c:[],uv:[],indices:[]}}
function finish(data,material){
  const g=new T.BufferGeometry()
  for(const [key,name,size] of [['p','position',3],['c','color',3],['n','normal',3],['uv','uv',2]])
    g.setAttribute(name,new T.Float32BufferAttribute(data[key],size))
  g.setIndex(data.indices)
  g.computeBoundingSphere()
  return new T.Mesh(g,material)
}
function quad(data) {
  const i=data.p.length/3
  data.indices.push(i,i+1,i+2,i+2,i+3,i)
}
function flowers(data,x,y,z,t){
  const f=hash(x,z)
  if(f>.21)return
  const tile=f<.018?index('poppy'):f<.035?index('aster'):f<.13?index('fern'):index('grassTuft')
  const h=t===B.moss?.95:.72
  for(const s of [-1,1]){
    quad(data)
    for(let i=0;i<4;i++){
      const [a,b]=uvSigns[i]
      data.p.push(x+.5+a*.36,y+1+h*(b+1)/2,z+.5+s*a*.36)
      data.n.push(0,1,0)
      data.c.push(1,1,1)
      data.uv.push(...texUV[tile][i])
    }
  }
}

const cs=16
export function landscape(scene,world) {
  const map=atlas()
  const materials=[
    new T.MeshLambertMaterial({map,vertexColors:true}),
    new T.MeshLambertMaterial({map,vertexColors:true,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false,forceSinglePass:true}),
    new T.MeshBasicMaterial({map,vertexColors:true,alphaTest:.45,side:T.DoubleSide})
  ]
  const chunks=new Map()
  const {get,solid}=world
  function chunk(cx,cz){
    if(cx < -worldRadius||cx>=worldRadius||cz < -worldRadius||cz>=worldRadius)return
    const key=cx+','+cz
    if(chunks.has(key))for(const m of chunks.get(key)){scene.remove(m);m.geometry.dispose()}
    const batches=[batch(),batch(),batch()]
    const torches=[]
    for(let z=cz;z<cz+cs;z++)for(let x=cx;x<cx+cs;x++){
      const variation=hash(z,x)*.18+.88
      const forest=mapTile(x,z).zone===2
      for(let y=0;y<high;y++){
        const b=get(x,y,z)
        if(!b)continue
        const glow=b===B.crystal||b===B.torch
        const data=batches[glow?2:cutouts.has(b)?1:0]
        const torch=b===B.torch
        if(torch)torches.push(new T.Vector3(x+.5,y+.81,z+.5))
        if((b===B.grass||b===B.moss)&&!get(x,y+1,z))flowers(batches[2],x,y,z,b)
        for(let face=0;face<6;face++){
          const [n,u,v,shading]=faces[face]
          const ax=x+n[0],ay=y+n[1],az=z+n[2]
          const near=get(ax,ay,az)
          if(!torch&&(near===b||near&&!cutouts.has(near)||ay<0))continue
          const uv=texUV[tile(b,face)]
          quad(data)
          for(let i=0;i<4;i++){
            const [a,c]=uvSigns[i]
            const ux=u[0]*a,uy=u[1]*a,uz=u[2]*a,vx=v[0]*c,vy=v[1]*c,vz=v[2]*c
            const sx=n[0]+ux+vx,sy=n[1]+uy+vy,sz=n[2]+uz+vz
            const r=torch?.115:.5
            data.p.push(x+.5+r*sx,y+(sy+1)*(torch?.37:b===B.water&&!get(x,y+1,z)?.44:.5),z+.5+r*sz)
            data.n.push(...n)
            const side1=solid(ax+ux,ay+uy,az+uz),side2=solid(ax+vx,ay+vy,az+vz)
            const corner=side1&&side2||solid(ax+ux+vx,ay+uy+vy,az+uz+vz)
            const ao=1-(+side1 + +side2 + +corner)*.16
            const light=glow?shading*1.45:variation*shading*ao
            if(forest&&b===B.leaves)data.c.push(light*.65,light*1.02,light*1.5)
            else data.c.push(light,light,light)
            data.uv.push(...uv[i])
          }
        }
      }
    }
    const meshes=[]
    meshes.cx=cx+cs/2;meshes.cz=cz+cs/2;meshes.torches=torches
    batches.forEach((data,i)=>{
      if(!data.indices.length)return
      const m=finish(data,materials[i])
      scene.add(m);meshes.push(m)
    })
    chunks.set(key,meshes)
  }
  // A shared additive halo batch makes all torches visible. Only the nearest
  // torch casts a real light, keeping the mobile shader independent of builds.
  const spot=new T.PointLight(0xff9931,0,6,1.57)
  scene.add(spot)
  const fade=document.createElement('canvas')
  fade.width=64;fade.height=64
  const ctx=fade.getContext('2d')
  const glow=ctx.createRadialGradient(32,32,0,32,32,32)
  glow.addColorStop(0,'#ffdd84')
  glow.addColorStop(.2,'#ffb645bb')
  glow.addColorStop(.53,'#ff902d55')
  glow.addColorStop(1,'#ff842000')
  ctx.fillStyle=glow
  ctx.fillRect(0,0,64,64)
  const glows=new T.BufferGeometry()
  const points=new T.BufferAttribute(new Float32Array(3*160),3)
  glows.setAttribute('position',points)
  const halos=new T.Points(glows,new T.PointsMaterial({map:new T.CanvasTexture(fade),size:2.8,transparent:true,blending:T.AdditiveBlending,opacity:.74,depthWrite:false}))
  halos.frustumCulled=false;halos.renderOrder=4
  scene.add(halos)
  const pending=[]
  for(let z=-worldRadius;z<worldRadius;z+=cs)for(let x=-worldRadius;x<worldRadius;x+=cs){
    if(Math.abs(x+8)<=24&&Math.abs(z+8)<=24) chunk(x,z)
    else pending.push([x,z])
  }
  pending.sort(([x,z],[u,v])=> Math.hypot(u+8,v+8)-Math.hypot(x+8,z+8))
  return {
    tick(p,low){
      const start=performance.now()
      if(pending.length&&!chunks.has(Math.floor(p.x/cs)*cs+','+Math.floor(p.z/cs)*cs)){
        pending.sort(([x,z],[u,v])=>Math.hypot(u+8-p.x,v+8-p.z)-Math.hypot(x+8-p.x,z+8-p.z))
      }
      while(pending.length&&performance.now()-start<7){
        const [x,z]=pending.pop()
        if(!chunks.has(x+','+z))chunk(x,z)
      }
      const far=low?66:98
      let count=0,best=11
      spot.intensity=0
      for(const meshes of chunks.values()){
        const dx=meshes.cx-p.x,dz=meshes.cz-p.z
        const visible=dx*dx+dz*dz<far*far
        for(const m of meshes)m.visible=visible
        if(visible)for(const light of meshes.torches){
          if(count<160)points.setXYZ(count++,light.x,light.y,light.z)
          const d=Math.hypot(p.x-light.x,p.y+1-light.y,p.z-light.z)
          if(d<best){
            best=d
            spot.position.copy(light)
            spot.intensity=7.2+Math.sin(performance.now()*.013)*.6
          }
        }
      }
      points.needsUpdate=true
      glows.setDrawRange(0,count)
    },
    refresh(x,z){
      const dirty=new Set()
      for(let u=x-1;u<=x+1;u++)for(let v=z-1;v<=z+1;v++){
        const a=Math.floor(u/cs)*cs,c=Math.floor(v/cs)*cs
        if(!dirty.has(a+','+c))chunk(a,c)
        dirty.add(a+','+c)
      }
    },
    dispose(){
      for(const m of materials)m.dispose()
      map.dispose()
    }
  }
}
