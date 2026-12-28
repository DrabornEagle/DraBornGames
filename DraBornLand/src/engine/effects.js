import * as T from 'three'
import {rng} from './math.js'
import {label} from './models.js'

export function effects(scene,world,p,hurt){
  const rand=rng(82)
  const capacity=144
  const particles=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),capacity)
  const pool=[],missiles=[],numbers=[]
  const dummy=new T.Object3D()
  scene.add(particles)
  particles.count=0
  particles.frustumCulled=false
  function sparks(x,y,z,color,count=12){
    for(let i=0;i<count;i++){
      pool.push({x,y,z,color:new T.Color(i%3===0?0xffea97:color),
        vx:rand()*5-2.5,vy:rand()*5,vz:rand()*5-2.5,life:.23+rand()*.34,s:.044+rand()*.097})
    }
    if(pool.length>capacity)pool.splice(0,pool.length-capacity)
  }
  function missile(x,y,z,tx,ty,tz,color,damage){
    const mesh=new T.Mesh(new T.OctahedronGeometry(.39),new T.MeshBasicMaterial({color}))
    mesh.position.set(x,y,z)
    scene.add(mesh)
    const dir=new T.Vector3(tx-x,ty-y,tz-z).normalize()
    missiles.push({mesh,dir,color,damage,life:4})
  }
  function hit(x,y,z,n){
    const sprite=label(String(n))
    sprite.position.set(x,y,z)
    sprite.scale.multiplyScalar(.86)
    scene.add(sprite)
    numbers.push({sprite,life:.75})
  }
  function tick(dt){
    for(let i=missiles.length-1;i>=0;i--){
      const m=missiles[i]
      const point=m.mesh.position
      point.addScaledVector(m.dir,dt*8.3)
      m.mesh.rotation.x+=dt*4
      m.mesh.rotation.y+=dt*7
      m.life-=dt
      const {x,y,z}=point
      const impact=Math.hypot(x-p.x,y-p.y-.88,z-p.z)<1.24
      if(m.life<=0||impact||world.solid(Math.floor(x),Math.floor(y),Math.floor(z))){
        if(impact)hurt(m.damage,m.dir)
        sparks(x,y,z,m.color,19)
        scene.remove(m.mesh);m.mesh.geometry.dispose();m.mesh.material.dispose()
        missiles.splice(i,1)
      } else if(rand()<.6)sparks(x,y,z,m.color,1)
    }
    for(let i=numbers.length-1;i>=0;i--){
      const item=numbers[i]
      item.life-=dt
      item.sprite.position.y+=dt*1.81
      item.sprite.material.opacity=Math.min(1,item.life*3)
      if(item.life<=0){
        scene.remove(item.sprite)
        item.sprite.material.map.dispose()
        item.sprite.material.dispose()
        numbers.splice(i,1)
      }
    }
    let n=0
    for(let i=pool.length-1;i>=0;i--){
      const q=pool[i]
      q.life-=dt
      if(q.life<=0){pool.splice(i,1);continue}
      q.vy-=dt*12
      q.x+=dt*q.vx;q.y+=dt*q.vy;q.z+=dt*q.vz
      dummy.position.set(q.x,q.y,q.z)
      dummy.scale.setScalar(q.s*Math.min(1,q.life*5))
      dummy.rotation.set(q.life*9,q.vx*q.life,q.vz*q.life)
      dummy.updateMatrix()
      particles.setMatrixAt(n,dummy.matrix)
      particles.setColorAt(n,q.color)
      n++
    }
    particles.count=n
    if(n){
      particles.instanceMatrix.needsUpdate=true
      particles.instanceColor.needsUpdate=true
    }
  }
  return {tick,sparks,hurt,hit,missile}
}
