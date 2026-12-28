import * as T from 'three'
import {npcs,caves,mapTile} from './world.js'
import {character,traits} from './models.js'
import {clamp,dist,mix,rng} from './math.js'

const round=n=>Math.round(n*100)/100
const wrap=r=>Math.atan2(Math.sin(r),Math.cos(r))
const inside=x=>clamp(x,-79,79)
const moonNight=clock=>clock>=.75||clock<.25
export const bosses=Object.keys(traits).filter(k=>traits[k].boss)
export function creatures(scene,world,player,options,fx){
  const {onEvent:emit}=options
  let host=options.host!==false
  let next=0,wasNight=false,spawnTimer=7,hurtTimeout=0
  const rand=rng(2117)
  const mobs=new Map(),players=new Map()
  const villagers=npcs.map(info=>{
    const actor=character(scene,'npc',info.skin,info.name)
    const y=world.surface(info.x,info.z)
    return {...info,y,actor,kind:'npc'}
  })
  function spawn(kind,x,z,y,id=String(++next)){
    const def=traits[kind], actor=character(scene,kind)
    const mob={id,kind,def,actor,x,y,z,yaw:0,hp:def.hp,flash:0,vx:0,vz:0,vy:0,run:0,attackDelay:1+rand()*2}
    actor.root.position.set(x,y,z)
    mobs.set(id,mob)
    return mob
  }
  function ground(x,z){
    const h=mapTile(x,z).height
    return Math.max(h+1,11)
  }
  function initial(){
    for(const [x,z,kind] of [[-49,-52,'frost'],[48,46,'dune'],[50,-43,'rift']]){
      spawn(kind,x,z,world.surface(x,z)+1)
    }
    for(let i=0;i<23;i++){
      const angle=(i+.15)*2.4,d=i<7?16+rand()*11:32+rand()*39
      const x=Math.floor(Math.cos(angle)*d)+.5,z=Math.floor(Math.sin(angle)*d)+.5
      spawn(i%2?'zombie':'spider',x,z,world.surface(x,z))
    }
    for(const {x,z} of caves)spawn('spider',x+.5,z-8.5,6)
  }
  if(host)initial()
  function remove(mob){
    mob.actor.dispose()
    mobs.delete(mob.id)
  }
  function setPlayers(list){
    const seen=new Set()
    for(const peer of list){
      const key=peer.id??peer.name
      if(!key||peer.name===options.name||![peer.x,peer.y,peer.z].every(Number.isFinite))continue
      seen.add(key)
      if(players.has(key)&&players.get(key).avatar!==peer.avatar){
        players.get(key).actor.dispose()
        players.delete(key)
      }
      if(!players.has(key)){
        const actor=character(scene,'player',peer.avatar,peer.name)
        actor.root.position.set(peer.x,peer.y,peer.z)
        players.set(key,{actor})
      }
      Object.assign(players.get(key),peer)
    }
    for(const [id,remote] of players)if(!seen.has(id)){
      remote.actor.dispose()
      players.delete(id)
    }
  }
  function strike({id,damage,from},local=false){
    if(!host||!mobs.has(id))return
    const mob=mobs.get(id)
    const attacker=from?[...players.values()].find(p=>p.name===from):player
    if(!attacker||dist(attacker,mob)>49+mob.def.r)return
    const d=Math.max(.01,dist(attacker,mob))
    const push=mob.def.boss?1.7:8.3
    mob.vx=(mob.x-attacker.x)/d*push
    mob.vz=(mob.z-attacker.z)/d*push
    mob.vy=mob.def.boss?0:3.1
    mob.hp-=clamp(damage,0,200)
    mob.flash=1
    if(!local)fx.sparks(mob.x,mob.y+mob.def.h*.5,mob.z,0xf17649,8)
    if(mob.hp<=0){
      fx.sparks(mob.x,mob.y+mob.def.h*.5,mob.z,mob.def.boss?0xfdd343:0x8aefee,23)
      remove(mob)
      emit('kill',{name:mob.def.name,kind:mob.kind,boss:!!mob.def.boss,killer:from||options.name})
    }
  }
  function attack(mob,damage){
    if(host)strike({id:mob.id,damage},true)
    else emit('strike',{id:mob.id,damage})
  }
  function summon(request){
    const kind=typeof request==='object'?request?.kind:request
    const source=[...players.values()].find(p=>p.name===request?.from)||player
    if(!host||!bosses.includes(kind))return
    for(const m of mobs.values())if(m.kind===kind)remove(m)
    const d=kind==='moon'?20:13
    const x=inside(source.x-Math.sin(source.yaw)*d),z=inside(source.z-Math.cos(source.yaw)*d)
    const y=kind==='moon'?source.y+5:world.surface(x,z)
    const m=spawn(kind,x,z,y)
    m.yaw=Math.atan2(source.x-x,source.z-z)
    m.called=true
    m.actor.root.rotation.y=m.yaw
    emit('tip',m.def.name+' çağrıldı!')
  }
  function snapshot(time){
    return {t:time,m:[...mobs.values()].map(m=>[m.id,m.kind,round(m.x),round(m.y),round(m.z),round(m.yaw),m.hp,round(m.flash)])}
  }
  function sync(data){
    if(!data||!Array.isArray(data.m))return
    const seen=new Set()
    for(const [id,kind,x,y,z,yaw,hp,flash] of data.m){
      if(!Object.hasOwn(traits,kind)||![x,y,z,yaw,hp,flash].every(Number.isFinite))continue
      seen.add(id)
      if(mobs.has(id)&&mobs.get(id).kind!==kind)remove(mobs.get(id))
      if(!mobs.has(id))spawn(kind,x,z,y,id)
      const mob=mobs.get(id)
      if(hp<mob.hp)fx.sparks(x,y+mob.def.h*.46,z,0xf39852,6)
      Object.assign(mob,{x,y,z,yaw,hp,flash})
      next=Math.max(next,Number(id)||0)
    }
    for(const [id,m] of mobs)if(!seen.has(id))remove(m)
    wasNight=moonNight(data.t)
  }

  function spawnNight(clock,dt){
    const night=moonNight(clock)
    if(night&&!wasNight&&!Array.from(mobs.values()).some(m=>m.kind==='moon')){
      const x=inside(player.x-Math.sin(player.yaw)*44)
      const z=inside(player.z-Math.cos(player.yaw)*44)
      spawn('moon',x,z,player.y+22)
      emit('tip','Ay Canavarı uyanıyor. Şafağa kadar dayan!')
    }
    if(!night&&wasNight){
      for(const m of mobs.values())if(m.kind==='moon')remove(m)
      emit('tip','Şafak söktü. Ay ufukta kayboldu.')
    }
    wasNight=night
    spawnTimer-=dt
    if(spawnTimer<=0&&mobs.size<(night?42:27)){
      const a=rand()*Math.PI*2,d=17+rand()*12
      const x=inside(player.x+Math.cos(a)*d),z=inside(player.z+Math.sin(a)*d)
      if(Math.hypot(x,z)>9){
        spawn(rand()<.45?'zombie':'spider',x,z,world.surface(x,z))
        spawnTimer=night?5:13
      }
    }
  }

  function approach(m,dt,t,clock){
    let target=player,d=dist(m,player)
    for(const p of players.values())if(dist(m,p)<d){target=p;d=dist(m,p)}
    const {def,kind}=m
    const moon=kind==='moon',boss=!!def.boss
    const range=moon?180:boss?31:moonNight(clock)?21:12
    const active=d<range
    if(active)m.yaw=Math.atan2(target.x-m.x,target.z-m.z)
    const age=(clock+.25)%1
    let stop=moon?Math.max(9,44-age*79):boss?def.r+1.3:1.1
    if(moon&&(!moonNight(clock)||m.called))stop=10
    const speed=active&&d>stop&&m.flash<.46?def.speed:0
    m.run=+!!speed
    const turn=m.turn||0
    const nx=inside(m.x+dt*(Math.sin(m.yaw+turn)*speed+m.vx))
    const nz=inside(m.z+dt*(Math.cos(m.yaw+turn)*speed+m.vz))
    m.vx*=Math.exp(-8*dt);m.vz*=Math.exp(-8*dt)
    if(boss){
      m.x=nx;m.z=nz
      let floor=ground(m.x,m.z)
      if(moon)floor=Math.max(floor+1,target.y+(m.called?4:moonNight(clock)?20-clamp(age*37,0,17):4))
      if(kind==='frost')floor+=1.4+Math.sin(t*.93)*.6
      m.y=mix(m.y,floor,Math.min(1,dt*(moon?.38:3)))
      return
    }
    const x=Math.floor(nx),z=Math.floor(nz)
    let floor=Math.floor(m.y+.11)
    function blocked(y){return world.solid(x,y,z)||def.h>1&&world.solid(x,y+1,z)}
    if(blocked(floor)){
      if(!blocked(floor+1))m.y=floor+1
      else {
        if(t>(m.turnAt||0)){
          m.turn=rand()>.5?1.261:-1.261
          m.turnAt=t+1.16
        }
        return
      }
    }
    if(t>m.turnAt)m.turn=0
    m.x=nx;m.z=nz
    m.vy=Math.max(-14,m.vy-dt*18)
    const ny=m.y+m.vy*dt
    if(m.vy<0&&world.solid(x,Math.floor(ny),z)){
      m.y=Math.floor(ny)+1;m.vy=0
    } else if(m.vy>0&&blocked(Math.floor(ny)))m.vy=0
    else m.y=Math.max(1,ny)
  }

  function threaten(m,dt){
    if(options.mode==='creative')return
    const {def,kind}=m,d=dist(m,player)
    const projectile=def.boss&&kind!=='dune'
    const reach=projectile?22:def.r+1.14
    const gap=Math.abs(player.y+.9-(m.y+def.h*.5))
    if(d>reach||gap>(projectile?16:def.h*.5+1.07))return
    m.attackDelay-=dt
    if(m.attackDelay>0||m.flash>.18||hurtTimeout>0)return
    m.attackDelay=projectile?3.752:def.boss?2.039:1.653
    const dir=new T.Vector3(player.x-m.x,player.y+1-m.y-def.h*.5,player.z-m.z)
    const len=dir.length()
    dir.normalize()
    for(let i=.3;i<len;i+=.43){
      if(world.solid(Math.floor(m.x+dir.x*i),Math.floor(m.y+def.h*.5+dir.y*i),Math.floor(m.z+dir.z*i)))return
    }
    if(projectile){
      const col=kind==='moon'?0xff7d42:kind==='rift'?0xb67cff:0x67eaff
      fx.missile(m.x,m.y+def.h*.5,m.z,player.x,player.y+.81,player.z,col,def.attack)
      return
    }
    hurtTimeout=.61
    fx.hurt(def.attack,dir)
  }
  function tick(dt,t,clock){
    const follow=1-Math.exp(-13*dt)
    hurtTimeout-=dt
    if(host)spawnNight(clock,dt)
    for(const m of mobs.values()){
      if(host)approach(m,dt,t,clock)
      const model=m.actor.root
      const run=host?m.run:Math.min(1,dist(model.position,m)*6)
      model.position.x=mix(model.position.x,m.x,host?1:follow)
      model.position.y=mix(model.position.y,m.y,host?Math.min(1,dt*18):follow)
      model.position.z=mix(model.position.z,m.z,host?1:follow)
      model.rotation.y+=wrap(m.yaw-model.rotation.y)*follow
      m.actor.shadow.position.set(m.x,Math.min(m.y,world.surface(m.x,m.z))+.017,m.z)
      m.actor.update(t,run,m.flash)
      m.flash=Math.max(0,m.flash-dt*5.7)
      threaten(m,dt)
    }
    for(const v of villagers){
      const {actor,x,z,id}=v
      const gx=Math.floor(x),gz=Math.floor(z)
      // Keep quest givers reachable if a player removes their floor.
      if(v.y>1&&!world.solid(gx,Math.floor(v.y-.001),gz))v.y=Math.max(1,v.y-dt*5)
      if(world.solid(gx,Math.floor(v.y),gz))v.y=Math.ceil(v.y)
      const y=v.y
      actor.root.visible=dist(v,player)>.495||Math.abs(y-player.y)>1.83
      actor.root.position.set(x,y,z)
      actor.root.rotation.y=Math.atan2(player.x-x,player.z-z)
      actor.shadow.position.set(x,y+.017,z)
      actor.update(t+(id==='lina'?0:1.7),0)
    }
    for(const p of players.values()){
      const model=p.actor.root
      const run=Math.min(1,dist(model.position,p)*4)
      model.position.x=mix(model.position.x,p.x,follow)
      model.position.y=mix(model.position.y,p.y,follow)
      model.position.z=mix(model.position.z,p.z,follow)
      model.rotation.y+=wrap(p.yaw+Math.PI-model.rotation.y)*follow
      // Players share a spawn point. Don't draw a peer's head around the camera.
      model.visible=dist(model.position,player)>.686||Math.abs(model.position.y-player.y)>1.64
      p.actor.shadow.position.set(p.x,Math.min(p.y,world.surface(p.x,p.z))+.017,p.z)
      p.actor.update(t,run)
    }
  }
  function getEntities(){
    return [
      ...caves,...villagers.map(({x,z,name,id,kind})=>({x,z,name,id,kind})),
      ...Array.from(mobs.values(),m=>({x:m.x,z:m.z,id:m.id,kind:m.def.boss?'boss':'mob',type:m.kind,name:m.def.name}))
    ]
  }
  function boss(){
    let best=null,d=29
    for(const m of mobs.values())if(m.def.boss&&dist(m,player)<d){
      best={name:m.def.name,hp:m.hp,max:m.def.hp}
      d=dist(m,player)
    }
    return best
  }
  function dispose(){
    for(const {actor} of [...villagers,...players.values(),...mobs.values()])actor.dispose()
  }
  return {setPlayers,sync,snapshot,setHost:v=>{host=v},summon,strike,attack,tick,getEntities,boss,villagers,mobs,dispose}
}
