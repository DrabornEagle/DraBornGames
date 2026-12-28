import {clamp, hash, noise, rng, mix, smooth} from './math.js'

export const worldRadius=80, sea=10, high=56
const N=worldRadius*2, W=worldRadius
export const names = ['air','grass','dirt','stone','wood','leaves','sand','snow','ice','plank','brick','glass','crystal','coal','iron','gold','torch','obsidian','marble','water','moss','roof','cactus','bedrock']
export const B=Object.fromEntries(names.map((s,i)=>[s,i]))
export const biomes=['Güneş Ovası','Kırağı Dağları','Yağmur Ormanı','Kızıl Kumlar']
export const npcs=[
  {id:'lina',name:'Lina',x:-1.5,z:0.5,skin:0},
  {id:'boran',name:'Boran',x:-8.5,z:3.5,skin:1},
  {id:'arven',name:'Arven',x:0.5,z:-18.5,skin:2}
]
export const caves=[[12,5],[-33,-30],[39,-22],[26,34],[-28,37]].map(([x,z],i)=>({x,z,id:'c'+i,name:'Mağara',kind:'cave'}))

export function mapTile(x,z) {
  const i = Math.floor(x)+W+(Math.floor(z)+W)*N
  return terrain[i] ?? createTile(x,z)
}
function createTile(x,z) {
  const east = x-16+noise(x,z,15)*10
  const south = z+12+noise(x,z,17)*12
  const zone=east>0?(south>0?3:2):(south>0?0:1)
  const h = noise(x,z,29)*15+noise(x,z,11)*6+noise(x,z,4)*2
  const mountain = smooth(clamp((-z-10)/26,0,1))
  let y= Math.min(33,4+h+mountain*(9+Math.sin(x*.23)*3))
  const river= Math.abs(z+11+Math.sin(x*.17)*2+Math.sin(x*.04)*6)
  if(river<8) y=mix(7+river*.6,y,smooth(river/8))
  const base = Math.max(Math.abs(x)-12, Math.abs(z-3)-8)
  y=mix(14,y,smooth(clamp(base/8,0,1)))
  const keep = Math.max(Math.abs(x+12)-12, Math.abs(z+23)-7)
  y=mix(15,y,smooth(clamp(keep/6,0,1)))
  const valley=Math.max(Math.abs(x-4)-12,Math.abs(z+33)-12)
  y=mix(15+noise(x,z,14)*2,y,smooth(clamp(valley/12,0,1)))
  for(const c of caves){
    const u=Math.abs(x-c.x), v=z-c.z
    if(u<5&&Math.abs(v)<15) {
      const slope= v>0?14:Math.max(9,14-v*.6)
      y=mix(slope,y,smooth(clamp(Math.max((u-2)/3,(-v-9)/6,(v-1)/6),0,1)))
    }
  }
  y= Math.round(y)
  const water = y<sea
  return {height:y,water,biome:biomes[zone],zone,
    color:water?(zone===1?'#9ddfed':'#2196b8'):['#84b955','#cbe2ee','#289271','#e1b569'][zone]}
}
const terrain=Array.from({length:N*N},(_,i)=>createTile(i%N-W,Math.floor(i/N)-W))

export function makeWorld(edits) {
  const voxels=new Uint8Array(N*N*high)
  const idx=(x,y,z)=>x+W+(z+W)*N+y*N*N
  const inside=(x,y,z)=> x>=-W&&x<W&&z>=-W&&z<W&&y>=0&&y<high
  function get(x,y,z) {return inside(x,y,z)?voxels[idx(x,y,z)]:0}
  function set(x,y,z,b) {if(inside(x,y,z)) voxels[idx(x,y,z)]=b}
  function solid(x,y,z) {const b=get(x,y,z);return b!==0&&b!==B.water&&b!==B.torch}
  function surface(x,z){
    x=Math.floor(x); z=Math.floor(z)
    for(let y=high-1;y>=0;y--) if(solid(x,y,z)||get(x,y,z)===B.water) return y+1
    return 1
  }
  function box(x,y,z,w,h,d,b) {
    for(let i=x;i<x+w;i++) for(let j=y;j<y+h;j++) for(let k=z;k<z+d;k++) set(i,j,k,b)
  }
  const rand=rng()
  for(let z=-W;z<W;z++)for(let x=-W;x<W;x++) {
    const {height:h,zone}=mapTile(x,z)
    const shore=h<=sea&&zone!==1
    const tunnel = Math.abs(noise(x,z,18)-.5)<.12
    const deep=3+Math.round(3*noise(x,z,13))
    for(let y=0;y<=h;y++) {
      let b
      if(y===0) b=B.bedrock
      else if(y===h) b=shore?B.sand:[B.grass,B.snow,B.moss,B.sand][zone]
      else if(tunnel&&y+2<h&&y<=deep&&y>=deep-2) b=B.air
      else if(y>=h-2) b=(shore||zone===3)?B.sand:B.dirt
      else {
        const ore=rand()
        b=ore<.011?B.crystal:ore<.023?B.gold:ore<.061?B.iron:ore<.122?B.coal:B.stone
      }
      set(x,y,z,b)
    }
    for(let y=h+1;y<=sea;y++) set(x,y,z,zone===1&&y===sea?B.ice:B.water)
  }
  // Carve walkable descending stairs through the surface into the cave system.
  for(const {x,z} of caves) {
    for(let s=0;s<=14;s++){
      const y=Math.max(3,14-s)
      const radius=s<8?1:2
      box(x-radius,y+1,z-s,radius*2+1,s>9?5:4,1,B.air)
      box(x-radius,y,z-s,radius*2+1,1,1,B.stone)
      if(s%4===0) set(x-radius-1,y+2,z-s,B.crystal)
      if(s%4===2) set(x+radius+1,y+1,z-s,B.iron)
      if(s===11) set(x-1,y+1,z-s,B.gold)
    }
    box(x-2,14,z,1,4,1,B.wood)
    box(x+2,14,z,1,4,1,B.wood)
    box(x-2,18,z,5,1,1,B.plank)
    set(x,18,z,B.crystal)
  }
  for(let z=-W+2;z<W-2;z++)for(let x=-W+2;x<W-2;x++) {
    const {zone,height:h}=mapTile(x,z)
    if(h<=sea||rand()>[.022,.032,.069,.011][zone])continue
    if(x>=-26&&x<6&&z>=-32&&z< -12 || Math.abs(x)<15&&z>-16&&z<12 || caves.some(c=>Math.abs(x-c.x)<5&&Math.abs(z-c.z+6)<10)) continue
    if(zone===3){
      box(x,h+1,z,1,3,1,B.cactus)
      box(x+1,h+2,z,1,2,1,B.cactus)
      continue
    }
    const t=4+Math.floor(rand()*3)+(zone===2?3:0)
    for(let j=-3;j<=(zone===1?3:1);j++) {
      const r=zone===1?Math.max(0,Math.floor((3-j)*.4)):j===1||j===-3?1:2
      for(let u=-r;u<=r;u++) for(let v=-r;v<=r;v++) {
        if(Math.abs(u)+Math.abs(v)===r*2&&r>0&&rand()<.75) continue
        set(x+u,h+t+j,z+v,zone===1&&(j>=2||Math.abs(u)===r||Math.abs(v)===r)?B.snow:B.leaves)
      }
    }
    box(x,h+1,z,1,t,1,B.wood)
  }
  // The Broken Gate. Floating keystones, blue runes and a matching broken bridge.
  for(let u=-8;u<=8;u++)for(let v=-8;v<=8;v++){
    const r=Math.hypot(u,v),a=Math.atan2(u,v)
    if(r>6&&r<8.2&&Math.cos(a*7)>-.86){
      box(u+5,v+28,-32,1,1,2,B.marble)
      set(u+5,v+28,-30,r<7&&Math.sin(a*7)>-.05?B.crystal:r>7.9?B.gold:B.brick)
    }
  }
  for(let i=0;i<27;i++) {
    const x=Math.round(rand()*24-7),y=Math.round(20+rand()*16)
    if(Math.hypot(x-5,y-28)>9) set(x,y,-32,rand()>.8?B.gold:B.brick)
  }
  for(let z=-19;z<=11;z++){
    const y=z< -13?15:14
    box(-1,y+1,z,3,4,1,B.air)
    for(let x=-1;x<=1;x++)set(x,y,z,z< -4&&z> -16?B.plank:rand()>.4?B.brick:B.marble)
    if(z< -4&&z> -16)for(const x of [-2,2]){
      box(x,14,z,1,z%2===0?2:1,1,B.wood)
      if(z%4===0){
        box(x,8,z,1,9,1,B.brick)
        set(x,17,z,B.torch)
      }
    }
  }
  function flag(x,y,z) {
    box(x,y,z,1,5,1,B.wood)
    box(x+1,y+3,z,3,2,1,B.roof)
    set(x+2,y+4,z,B.gold)
  }
  function tower(x,z,h,r=2) {
    for(let u=-r;u<=r;u++) for(let v=-r;v<=r;v++) {
      if((Math.abs(u)===r&&Math.abs(v)===r))continue
      for(let y=16;y<16+h;y++) {
        const window=(y-17)%4<2&&(u===0||v===0)
        set(x+u,y,z+v,window?B.crystal:y%4===0?B.brick:B.marble)
      }
    }
    box(x-r-1,h+16,z-r-1,r*2+3,1,r*2+3,B.brick)
    for(let j=r+1;j>=0;j--)box(x-j,17+h+(r+1-j)*2,z-j,2*j+1,2,2*j+1,B.roof)
    flag(x,17+h+(r+2)*2,z)
  }
  box(-21,16,-26,12,9,6,B.brick)
  box(-19,25,-25,10,2,5,B.marble)
  tower(-20,-20,10)
  tower(-13,-26,14)
  tower(-9,-20,7,1)
  for(let i=-21;i<=-4;i++){
    box(i,15,-17,1,4,1,B.brick)
    if(i%2===0)set(i,19,-17,B.marble)
  }
  // A forge and a wayhouse, built from the same editable blocks as the terrain.
  function house(cx,cz) {
    box(cx-3,14,cz-2,7,1,5,B.brick)
    for(let x of [-3,3])for(let z of [-2,2]) box(cx+x,15,cz+z,1,4,1,B.wood)
    for(let x=-2;x<=2;x++){
      box(cx+x,15,cz-2,1,4,1,B.plank)
      if(x!==0)box(cx+x,15,cz+2,1,4,1,B.plank)
      if(Math.abs(x)===2) set(cx+x,16,cz+2,B.glass)
    }
    for(let x of [-3,3])box(cx+x,15,cz-1,1,4,3,B.plank)
    for(let x=-4;x<=4;x++){
      const pitch=4-Math.abs(x)
      if(pitch>0) box(cx+x,19,cz-2,1,pitch,5,B.wood)
      box(cx+x,19+pitch,cz-3,1,1,7,B.roof)
    }
    set(cx,18,cz+2,B.torch)
    // Skylights and a narrow cyan pennant on the walls facing the plaza.
    const sx=cx+Math.sign(-cx)*3
    for(let side of [-1,1])box(sx,16,cz+side,1,2,1,B.glass)
    box(sx,16,cz,1,2,1,B.brick)
    set(sx,18,cz,B.crystal)
    box(cx+2,20,cz,1,4,1,B.brick)
  }
  house(-10,-1)
  house(10,-3)
  for(let x of [-5,5])for(let z of [6,-2]) {
    box(x,15,z,1,2,1,B.wood)
    set(x,17,z,B.torch)
  }
  for(let x of [-6,6]){
    for(let z=0;z<=4;z++){
      set(x,15,z,B.leaves)
      if(z%2===0)set(x,16,z,B.leaves)
    }
    if(x>0)for(let z of [-6,-8]){
      box(x,10,z,1,9,1,B.wood)
      box(x-2,19,z-2,5,2,5,B.leaves)
      box(x-1,21,z-1,3,2,3,B.leaves)
    }
  }
  for(let i=0;i<6;i++) {
    const z=1+Math.floor(rand()*5)
    set(8,15,z,B.crystal)
  }
  if(Array.isArray(edits)) for(const [x,y,z,b] of edits) if(Object.hasOwn(B,b)&&y>0) set(x,y,z,B[b])
  return {get,set,inside,surface,solid}
}
