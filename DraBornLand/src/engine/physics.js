import {clamp,mix} from './math.js'
import {worldRadius,high,B} from './world.js'

const radius=.294,height=1.79
export function overlaps(p,x,y,z){
  return p.x+radius>x&&p.x-radius<x+1&&p.y+height>y&&p.y<y+1&&p.z+radius>z&&p.z-radius<z+1
}

export function mover(p,world,creative,hurt){
  let vx=0,vy=0,vz=0,grounded=false,swimming=false,jumpBuffer=0,coyote=0
  const blocked=(x,y,z)=>{
    for(let u=Math.floor(x-radius);u<=Math.floor(x+radius);u++)
      for(let v=Math.floor(z-radius);v<=Math.floor(z+radius);v++)
        for(let h=Math.floor(y+.0001);h<=Math.floor(y+height);h++)if(world.solid(u,h,v))return true
    return false
  }
  function teleport(x,z){
    p.x=clamp(x,-79.5,79.5);p.z=clamp(z,-79.5,79.5)
    p.y=world.surface(p.x,p.z)+.02
    vx=vy=vz=0
  }
  function push(dir){
    vx+=dir.x*6;vz+=dir.z*6;vy+=2.4
  }
  function jump(){jumpBuffer=.16}
  function step(dt,input){
    const {right,forward,yaw,pitch,down,sprint}=input
    p.yaw+=yaw*dt*2.1
    p.pitch=clamp(p.pitch+pitch*dt*2.1,-1.53,1.53)
    const cx=Math.floor(p.x),cz=Math.floor(p.z)
    swimming=world.get(cx,Math.floor(p.y+.72),cz)===B.water
    const speed=p.flying?(sprint?13:8):swimming?3:sprint?6.82:4.37
    const len=Math.max(1,Math.hypot(right,forward))
    const cs=Math.cos(p.yaw),sn=Math.sin(p.yaw)
    const accel=1-Math.exp(-dt*(grounded||p.flying?21:7))
    vx=mix(vx,(right*cs-forward*sn)*speed/len,accel)
    vz=mix(vz,(-right*sn-forward*cs)*speed/len,accel)
    if(p.flying)vy=((+input.jump)-(+down))*speed*.85
    else if(swimming){
      vy=input.jump?5.22:down?-4:Math.max(-1.56,vy-dt*5)
      grounded=false
    } else {
      if((grounded||coyote>0)&&(input.jump||jumpBuffer>0)){
        jumpBuffer=coyote=0;vy=7.87;grounded=false
      }
      vy=Math.max(-27,vy-dt*21.7)
    }
    jumpBuffer-=dt;coyote-=dt
    const oldX=p.x,oldZ=p.z
    function axis(key,d){
      const x=key==='x'?p.x+d:p.x,z=key==='z'?p.z+d:p.z
      if(!blocked(x,p.y,z))p[key]+=d
      else if((grounded||swimming)&&!p.flying&&!blocked(x,p.y+1,z)&&!blocked(p.x,p.y+1,p.z)){
        p.y=Math.floor(p.y+1.002)
        p[key]+=d
        p.stepOffset=.74
      }
      p[key]=clamp(p[key],-worldRadius+.34,worldRadius-.34)
    }
    if(Math.abs(vx)>.001)axis('x',vx*dt)
    if(Math.abs(vz)>.001)axis('z',vz*dt)
    const y=p.y+vy*dt
    if(blocked(p.x,y,p.z)){
      if(vy<0){
        p.y=Math.floor(y)+1
        if(vy< -14.25&&!creative&&!swimming)hurt(Math.floor((-vy-13)*2.45))
        grounded=true;coyote=.092
      }
      vy=0
    } else {
      grounded=false
      p.y=clamp(y,1,high+.01)
    }
    p.stepOffset*=Math.exp(-dt*15.22)
    p.moving=Math.abs(p.x-oldX)+Math.abs(p.z-oldZ)>dt*.35
    p.bob=p.moving&&grounded?p.bob+dt*speed*2.11:0
  }
  function tick(dt,input){
    // Keep a single substep below a third of a voxel even during a fall.
    while(dt>0){
      const d=Math.min(dt,1/90)
      step(d,input)
      dt-=d
    }
  }
  return {tick,teleport,push,jump}
}

// Integer grid traversal returns the exact face entered, including thin edges.
export function voxelRay(world,o,d,reach,water=false){
  let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z)
  const sx=d.x>0?1:-1,sy=d.y>0?1:-1,sz=d.z>0?1:-1
  const dx=1/Math.abs(d.x||1e-10),dy=1/Math.abs(d.y||1e-10),dz=1/Math.abs(d.z||1e-10)
  let tx=(sx>0?x+1-o.x:o.x-x)*dx,ty=(sy>0?y+1-o.y:o.y-y)*dy,tz=(sz>0?z+1-o.z:o.z-z)*dz
  let px=x,py=y,pz=z,t=0
  while(t<reach){
    const b=world.get(x,y,z)
    if(b&&(b!==B.water||water))return {x,y,z,b,t,px,py,pz}
    px=x;py=y;pz=z
    if(tx<=ty&&tx<=tz){x+=sx;t=tx;tx+=dx}
    else if(ty<=tz){y+=sy;t=ty;ty+=dy}
    else{z+=sz;t=tz;tz+=dz}
  }
  return null
}
