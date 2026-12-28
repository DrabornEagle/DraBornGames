import * as T from 'three'
import {clamp,dist} from './math.js'
import {B,names,mapTile,makeWorld} from './world.js'
import {landscape,colors} from './terrain.js'
import {creatures} from './creatures.js'
import {controls} from './controls.js'
import {mover,voxelRay,overlaps} from './physics.js'
import {sky} from './sky.js'
import {hand,clearModelCache} from './models.js'
import {effects} from './effects.js'

export {worldRadius,mapTile,names,npcs,caves} from './world.js'
export {bosses} from './creatures.js'
const tr=['Hava','Çim','Toprak','Taş','Odun','Yaprak','Kum','Kar','Buz','Tahta','Tuğla','Cam','Kristal','Kömür','Demir','Altın','Meşale','Obsidyen','Mermer','Su','Yosun','Kiremit','Kaktüs','Ana kaya']

export function createEngine(canvas,options={}){
  const emit=options.onEvent||function(){}
  const creative=options.mode==='creative'
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(69,1,.043,210)
  scene.add(camera)
  const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'})
  let low=matchMedia('(pointer: coarse)').matches
  function resize(){
    const w=canvas.clientWidth||window.innerWidth,h=canvas.clientHeight||window.innerHeight
    camera.aspect=w/h
    camera.fov=clamp(74-camera.aspect*3.1,60,76)
    camera.updateProjectionMatrix()
    const scale=Math.min(window.devicePixelRatio||1,low?1.13:1.76,Math.sqrt((low?850000:2600000)/(w*h)))
    renderer.setPixelRatio(scale)
    renderer.setSize(w,h,false)
  }
  resize()
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  const world=makeWorld(options.blocks)
  const terrain=landscape(scene,world)
  const air=sky(scene,camera)
  air.quality(low)
  const p={x:.5,y:15,z:4.5,yaw:0,pitch:.173,stepOffset:0,moving:false,bob:0,flying:false}
  let paused=false,dead=false,clock=.37,t=0,frame=0,last=performance.now()
  let item='sword',damage=8,held=hand(item),swing=0,cooldown=0,shake=0
  let hover='',weather='Güneşli',freeze=0
  camera.add(held)
  const movement=mover(p,world,creative,hurt)
  movement.teleport(.5,4.5)
  const fx=effects(scene,world,p,hurt)
  const units=creatures(scene,world,p,{...options,onEvent:emit},fx)
  const ctrl=controls(canvas,p,trigger)
  const direction=new T.Vector3(),ray=new T.Ray()
  const bounds=new T.Box3(),intersection=new T.Vector3()
  const outline=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.008,1.008,1.008)),new T.LineBasicMaterial({color:0xffedab,transparent:true,opacity:.82}))
  scene.add(outline)
  outline.visible=false

  function hurt(amount,dir){
    if(creative||dead)return
    shake=.116
    if(dir)movement.push(dir)
    emit('damage',amount)
  }
  function setItem(id,value){
    damage=clamp(Number(value)||3,1,200)
    if(item===id)return
    camera.remove(held)
    held.material.dispose()
    held=hand(id)
    camera.add(held)
    item=id
  }
  function cameraPose(){
    const q=shake*.26
    camera.position.set(p.x+Math.sin(t*183)*q,p.y+1.571+Math.sin(p.bob)*.038-p.stepOffset,p.z)
    camera.rotation.set(p.pitch+Math.cos(t*194)*q,p.yaw+Math.sin(t*117)*q,Math.sin(t*201)*q,'YXZ')
    const stroke=swing>0?Math.sin(Math.PI*(1-swing)):0
    const offset=Math.min(.471,camera.aspect*.284)
    held.position.set(offset-stroke*.363,-.343+Math.sin(p.bob)*.022+Math.sin(t*1.8)*.007-.077*stroke,-.593-.166*stroke)
    held.rotation.set(-.61-.809*stroke,.317,.053-1.436*stroke+.021*Math.sin(t*1.8))
    held.scale.setScalar(Math.min(.613,.43+camera.aspect*.12))
  }
  function target(){
    camera.getWorldDirection(direction)
    ray.set(camera.position,direction)
    const ranged=/bow|staff/i.test(item)
    const reach=ranged?45:creative?8:4.75
    const block=voxelRay(world,camera.position,direction,reach,creative)
    let best=block?.t??reach
    let mob=null,npc=null
    const check=(m,h,r)=>{
      bounds.min.set(m.x-r,m.y-.04,m.z-r)
      bounds.max.set(m.x+r,m.y+h,m.z+r)
      if(!ray.intersectBox(bounds,intersection))return false
      const d=intersection.distanceTo(camera.position)
      if(d>best)return false
      best=d
      return true
    }
    for(const m of units.mobs.values())if(check(m,m.def.h,m.def.r+.135))mob=m
    for(const v of units.villagers)if(dist(v,p)<4.92&&check(v,2.27,.549))npc=v
    hover=npc?npc.name+' · Konuş':mob?mob.def.name+' · '+Math.ceil(mob.hp)+' CP':block&&block.t<=8?tr[block.b]:''
    outline.visible=!!(block&&!mob&&!npc&&block.t<=(creative?8:4.75))
    if(outline.visible)outline.position.set(block.x+.5,block.y+.5,block.z+.5)
    return {npc,mob,block,ranged}
  }
  function edit(data,local=false){
    const [x,y,z,b]=data
    if(!world.inside(x,y,z)||!Object.hasOwn(B,b)||y<=0)return
    world.set(x,y,z,B[b])
    terrain.refresh(x,z)
    if(local)emit('block',data)
    else if(b!=='air'&&overlaps(p,x,y,z))movement.teleport(p.x,p.z)
  }
  function interact(mode){
    if(dead||paused||cooldown>0&&mode!=='use')return
    cameraPose()
    const {block,mob,npc,ranged}=target()
    const nearby=npc||units.villagers.filter(v=>dist(v,p)<4.75&&Math.abs(v.y-p.y)<3).sort((a,b)=>dist(a,p)-dist(b,p))[0]
    if(mode==='place'&&['apple','stew','potion'].includes(item)){
      cooldown=.57;emit('use',item);return
    }
    if(mode==='use'||npc){
      if(nearby)emit('npc',nearby.id)
      else emit('tip','Konuşmak için bir görevliye yaklaş.')
      return
    }
    if(mode==='hit'){
      cooldown=creative?.195:ranged?.52:.339
      swing=1
      emit('swing',item)
      if(mob){
        const n=clamp(Math.round(damage*(p.flying?1:1+(Math.random()<.14?.54:0))),1,200)
        const y=mob.y+mob.def.h*.61
        fx.sparks(mob.x,y,mob.z,0xff7f37,16)
        fx.hit(mob.x,y+.45,mob.z,n)
        if(ranged){
          for(let i=0;i<14;i++){
            const f=i/14
            fx.sparks(p.x+(mob.x-p.x)*f,p.y+1.31+(y-p.y-1.31)*f,p.z+(mob.z-p.z)*f,0x5ffbf5,1)
          }
        }
        shake=.067
        freeze=.052
        emit('hit',n)
        units.attack(mob,n)
        return
      }
    } else cooldown=.241
    if(!block||block.t>(creative?8:4.75))return
    const {x,y,z,b,px,py,pz}=block
    if(mode==='hit'){
      if(b===B.bedrock)return
      const id=names[b]
      const fast=/pick/i.test(item)&&/stone|crystal|coal|gold|iron|marble|obsidian|brick/.test(id)||/axe/i.test(item)&&/wood|plank|leaves/.test(id)
      cooldown=creative?.16:fast?.238:.523
      edit([x,y,z,'air'],true)
      fx.sparks(x+.5,y+.5,z+.5,colors[id],11)
      emit('mine',id)
    } else if(mode==='place'){
      if(!Object.hasOwn(B,item)||item==='air'||item==='bedrock'){
        if(nearby)emit('npc',nearby.id)
        else emit('use',item)
        return
      }
      if(!world.inside(px,py,pz)||py<=0||overlaps(p,px,py,pz)||world.solid(px,py,pz))return
      if(units.villagers.some(v=>overlaps(v,px,py,pz)))return
      swing=1
      edit([px,py,pz,item],true)
      emit('place',item)
    }
  }
  function trigger(action){
    switch(action){
      case 'jump': movement.jump();break
      case 'fly':
        if(creative){
          p.flying=!p.flying
          emit('tip',p.flying?'Uçuş açık':'Uçuş kapalı')
        }else emit('tip','Uçuş yalnızca yaratıcı modda açık.')
        break
      case 'hit':case 'place':case 'use':interact(action);break
    }
  }
  function draw(now){
    if(dead)return
    frame=requestAnimationFrame(draw)
    let dt=clamp((now-last)/1000,0,.12)
    last=now
    terrain.tick(p,low)
    if(paused&&!options.online)return
    if(freeze>0){freeze-=dt;dt*=.22}
    const input=ctrl.update()
    t+=dt
    clock=(clock+dt/480)%1
    cooldown=Math.max(0,cooldown-dt)
    swing=Math.max(0,swing-dt*3.95)
    shake=Math.max(0,shake-dt*.78)
    if(!paused){
      movement.tick(dt,input)
      if(input.hit||input.place)interact(input.hit?'hit':'place')
    }
    cameraPose()
    units.tick(dt,t,clock)
    fx.tick(dt)
    target()
    const x=Math.floor(p.x),z=Math.floor(p.z)
    const tile=mapTile(x,z)
    const wet=world.get(x,Math.floor(camera.position.y),z)===B.water
    const underground=p.y<tile.height-1
    air.tick(p,t,clock,tile.zone,wet,underground)
    weather=wet?'Su altında':underground?'Mağara':tile.zone===1?'Kar':tile.zone===2||tile.zone===0&&clock>.56&&clock<.64?'Yağmur':tile.zone===3?'Kum rüzgârı':clock>.75||clock<.25?'Gece':'Güneşli'
    if(!dead)renderer.render(scene,camera)
  }
  function getState(){
    const {x,y,z,yaw,pitch,moving,flying}=p
    return {x,y,z,yaw,pitch,moving,flying,time:clock,weather,biome:mapTile(x,z).biome,target:hover,boss:units.boss(),entities:units.getEntities()}
  }
  function setTime(fraction){
    if(Number.isFinite(fraction))clock=clamp(fraction,0,.999999)
  }
  function remote(type,data){
    if(type==='block')edit(data)
    if(type==='strike')units.strike(data)
    if(type==='summon'&&creative)units.summon(data)
    if(type==='time'&&creative)setTime(data)
  }
  function destroy(){
    if(dead)return
    dead=true
    cancelAnimationFrame(frame)
    observer.disconnect()
    ctrl.dispose()
    units.dispose()
    terrain.dispose()
    scene.traverse(obj=>{
      obj.geometry?.dispose()
      obj.material?.map?.dispose()
      obj.material?.dispose()
      if(obj.isInstancedMesh)obj.dispose()
    })
    clearModelCache()
    renderer.dispose()
  }
  draw(last)
  return {
    destroy,pause(v){paused=!!v;ctrl.pause(paused)},
    input:ctrl.input,setSensitivity:ctrl.setSensitivity,
    setQuality(v){low=v==='low';air.quality(low);resize()},
    setItem,setTime,getState,remote,snapshot:()=>units.snapshot(clock),
    sync(data){if(data){setTime(data.t);units.sync(data)}},
    summon:units.summon,setPlayers:units.setPlayers,setHost:units.setHost,
    teleport:movement.teleport,surface:world.surface,get:(x,y,z)=>names[world.get(x,y,z)]
  }
}
