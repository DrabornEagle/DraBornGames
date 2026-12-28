import './map.css'
import {mapTile,biomes,worldRadius as R} from './engine/world.js'
import {clamp,dist,hash} from './engine/math.js'
import {esc,icon} from './ui.js'

const diameter = R*2
const symbols = {
  base:['House','#ffdb62'],player:['UserRound','#43fff2'],boss:['Crown','#ff7859'],
  npc:['ScrollText','#fff3bc'],cave:['Mountain','#f1beff'],mob:['Skull','#ff6d97'],
  fort:['Castle','#f6cb80'],gate:['Diamond','#9fdeff'],biome:['TreePine','#b5ed9b'],
  point:['Flag','#ffef58']
}
const categories = [
  ['all','Tümü','Map'],['player','Oyuncular'],['boss','Bosslar'],
  ['npc','Görev verenler'],['places','Yerler','Mountain'],['mob','Düşmanlar']
]
const zones = [[-44,48],[-23,-58],[38,-58],[38,53]].map(([x,z],i)=>({
  x,z,id:'zone'+i,name:biomes[i],kind:'biome'
}))
const places = [
  {x:-13.5,z:-20.5,id:'fort',kind:'fort',name:'Ay Kalesi'},
  {x:5.5,z:-30.5,id:'gate',kind:'gate',name:'Kırık Geçit'},...zones
]
const colors = {
  grass:0x88bd5a, dirt:0x967245, moss:0x2d986e, snow:0xcbdfee, ice:0x83d7ed, sand:0xeab964,
  wood:0x936442, plank:0xc79753, roof:0xbb4931, brick:0x776e6e, torch:0xffda4a,
  glass:0x9ff9ed, crystal:0x00ecfc, coal:0x444c54, iron:0xbca18d, gold:0xffb42f,
  obsidian:0x432750, marble:0xf6edd4, stone:0x8c9294, cactus:0x4d913f
}
const icons = {}
for (const [k,[name,color]] of Object.entries(symbols)) {
  const image = new Image()
  let svg=icon(name).replace('currentColor',color).replace(/(width|height)="24"/g,'$1="48"')
  if(!svg.includes('xmlns='))svg=svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')
  image.src='data:image/svg+xml,'+encodeURIComponent(svg)
  icons[k] = image
}

// One pixel per column. Refresh a few rows per HUD tick to include newly built structures.
function relief(engine) {
  const layer = document.createElement('canvas')
  layer.width = layer.height = diameter
  const ctx = layer.getContext('2d')
  const image = ctx.createImageData(diameter,diameter)
  const heights = new Uint8Array(diameter*diameter)
  let row = 0
  return function refresh(full=false) {
    const start = full ? 0 : row
    const end = full ? diameter : Math.min(diameter,start+8)
    for (let j=start;j<end;j++) for(let i=0;i<diameter;i++) {
      const x=i-R,z=j-R,n=i+j*diameter
      const tile=mapTile(x,z), y=engine.surface(x,z)-1, block=engine.get(x,y,z)
      heights[n]=y
      const shade = clamp((i ? y-heights[n-1] : 0)+(j ? y-heights[n-diameter] : 0),-3,3)
      let color=colors[block] || 0x798487
      if (block==='water') color=tile.height>8?0x36bec7:tile.height>6?0x238eba:0x166da4
      if (block==='leaves') color=tile.zone===2?0x14664d:0x4a883e
      const light = 1 + shade*.085 + (hash(x,z)-.5)*.09 + clamp((y-15)*.005,-.05,.08)
      image.data[n*4]=(color>>16)*light
      image.data[n*4+1]=(color>>8&255)*light
      image.data[n*4+2]=(color&255)*light
      image.data[n*4+3]=255
    }
    ctx.putImageData(image,0,0,0,start,diameter,end-start)
    row=end%diameter
    return layer
  }
}

const round = Math.floor
const coords = v=>'X '+round(v.x)+'  ·  Z '+round(v.z)
const key = v=>v.kind+':'+v.id
const paintText = (ctx,s,x,y,size,color='#fff')=>{
  ctx.font='1000 '+size+'px "Nunito Variable",sans-serif'
  ctx.textAlign='center'
  ctx.lineJoin='round'
  ctx.lineWidth=size*.29
  ctx.strokeStyle='#0a1e2dea'
  ctx.strokeText(s,x,y)
  ctx.fillStyle=color
  ctx.fillText(s,x,y)
}
function pin(ctx,kind,x,y,r) {
  const [,color]=symbols[kind]
  ctx.fillStyle='#0c2033'
  ctx.strokeStyle=color
  ctx.lineWidth=r<5?1.2:1.8
  ctx.beginPath()
  ctx.arc(x,y,r,0,Math.PI*2)
  ctx.fill()
  ctx.stroke()
  if (r>=6 && icons[kind]?.naturalWidth) {
    const a=r*.71
    ctx.drawImage(icons[kind],x-a,y-a,2*a,2*a)
  } else if (kind==='mob') {
    ctx.fillStyle=color
    ctx.fill()
  }
}

function self(ctx,x,y,yaw,mini) {
  ctx.save()
  ctx.translate(x,y)
  ctx.rotate(-yaw)
  const r=mini?7:10
  const cone=ctx.createRadialGradient(0,0,0,0,0,r*4)
  cone.addColorStop(0,'#ffed8ccc')
  cone.addColorStop(1,'#fffd9900')
  ctx.fillStyle=cone
  ctx.beginPath()
  ctx.moveTo(0,0)
  ctx.arc(0,0,r*4,-2.23,-.91)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(0,-r*1.3)
  ctx.lineTo(r*.86,r)
  ctx.lineTo(0,r*.6)
  ctx.lineTo(-r*.86,r)
  ctx.closePath()
  ctx.lineJoin='round'
  ctx.lineWidth=2
  ctx.strokeStyle='#07172b'
  ctx.stroke()
  ctx.fillStyle='#fff'
  ctx.fill()
  ctx.restore()
}

const tool=(action,label,symbol,css='')=>`<button data-map="${action}" aria-label="${label}" title="${label}" class="${css}">${icon(symbol)}</button>`

export function createMap({engine,players,p,mode,modal,close}) {
  const refresh=relief(engine)
  const terrain=refresh(true)
  const camera={x:0,z:0,zoom:1}
  let selection='all'
  function markers(s) {
    const all=[
      ...s.entities.map(e=>e.kind==='cave'?{...e,name:'Mağara '+(Number(e.id.slice(1))+1)}:e),
      ...places,
      {kind:'base',id:'base',name:'Ana üs',...(p.base||{x:.5,z:4.5})},
      ...Array.from(players,([name,v])=>({...v,id:name,name,kind:'player'}))
    ]
    const w=p.waypoint
    if (w) {
      const live=all.find(e=>key(e)===w.ref || e.kind==='player'&&e.name===w.track)
      if (live) Object.assign(w,{x:live.x,z:live.z})
    }
    return all
  }
  const visible=e=>selection==='all'||e.kind===selection||selection==='places'&&['cave','base','gate','fort','biome'].includes(e.kind)
  function render(canvas,s,all,mini) {
    const size=mini?100:canvas.clientWidth
    if (!size) return
    if (!mini && canvas.width!==size*2) canvas.width=canvas.height=size*2
    const ctx=canvas.getContext('2d')
    const ratio=canvas.width/size
    ctx.setTransform(ratio,0,0,ratio,0,0)
    ctx.imageSmoothingEnabled=false
    ctx.fillStyle='#071d2e'
    ctx.fillRect(0,0,size,size)
    const mid=size/2
    const view=mini?s:camera
    const scale=mini?size/52:size/diameter*camera.zoom
    const X=v=>mid+(v-view.x)*scale
    const Z=v=>mid+(v-view.z)*scale
    ctx.drawImage(terrain,X(-R),Z(-R),diameter*scale,diameter*scale)
    const reserved=[[0,0,104,33],[size-35,0,size,34],[0,size-36,78,size],[size-162,size-47,size,size]]
    if (!mini) {
      ctx.lineWidth=.85
      ctx.strokeStyle='#0c2b4030'
      ctx.beginPath()
      for(let v=-R;v<=R;v+=20){
        ctx.moveTo(X(v),0);ctx.lineTo(X(v),size)
        ctx.moveTo(0,Z(v));ctx.lineTo(size,Z(v))
      }
      ctx.stroke()
      for (const zone of zones) {
        const font=clamp(size*.033,9,17)
        const x=X(zone.x),y=Z(zone.z)
        if (x<0 || x>size || y<0 || y>size) continue
        paintText(ctx,zone.name.toLocaleUpperCase('tr'),x,y,font,'#fff5d4')
        const half=ctx.measureText(zone.name.toLocaleUpperCase('tr')).width/2
        reserved.push([x-half,y-font,x+half,y+2])
      }
    }
    const px=X(s.x),py=Z(s.z)
    const w=p.waypoint
    if (w) {
      ctx.beginPath()
      ctx.moveTo(px,py);ctx.lineTo(X(w.x),Z(w.z))
      ctx.strokeStyle='#182435af'
      ctx.lineWidth=mini?2:4
      ctx.stroke()
      ctx.setLineDash(mini?[2,2]:[6,5])
      ctx.lineWidth=mini?1:2
      ctx.strokeStyle='#fff672'
      ctx.stroke()
      ctx.setLineDash([])
    }
    const labels=[]
    reserved.push([px-10,py-10,px+10,py+10])
    for(const e of all) {
      if (e.kind==='biome') continue
      if (!mini&&!visible(e))continue
      const x=X(e.x),y=Z(e.z), d=dist(s,e)*scale
      if (mini && d>46) {
        if (e.kind==='player') pin(ctx,'player',mid+(x-mid)*44/d,mid+(y-mid)*44/d,3)
        continue
      }
      const r=e.kind==='mob'?(mini?1.5:3):mini?5:clamp(size*.025,8,13)
      if (x< -r || y< -r || x>size+r || y>size+r) continue
      pin(ctx,e.kind,x,y,r)
      if(!mini && e.kind!=='mob') {
        reserved.push([x-r,y-r,x+r,y+r])
        if (e.kind==='player'||e.kind==='boss'||camera.zoom>=2||selection!=='all') {
          labels.push({e,x,y,r})
        }
      }
    }
    if (w) {
      const d=dist(s,w)*scale
      const fraction=mini&&d>41?41/d:1
      pin(ctx,'point',mid+(X(w.x)-mid)*fraction,mid+(Z(w.z)-mid)*fraction,mini?6:12)
    }
    self(ctx,px,py,s.yaw,mini)
    // Choose a free side of each marker. Crowded groups keep their names in the index.
    for (const {e,x,y,r} of labels) {
      const font=clamp(size*.026,10,14)
      ctx.font='1000 '+font+'px "Nunito Variable",sans-serif'
      const half=ctx.measureText(e.name).width/2+2
      const left=clamp(x,half+4,size-half-4)
      for (const [a,b] of [[left,y-r-5],[left,y+r+font+4],[x+r+half+3,y+font/3],[x-r-half-3,y+font/3]]) {
        if (a-half<1||a+half>size-1||b-font<1||b>size-1)continue
        if (reserved.some(([x0,y0,x1,y1])=>x0<a+half&&x1>a-half&&y0<b+3&&y1>b-font-2))continue
        paintText(ctx,e.name,a,b,font,symbols[e.kind][1])
        reserved.push([a-half,b-font,a+half,b+3])
        break
      }
    }
    if (mini) paintText(ctx,'K',mid,10,8)
    else {
      paintText(ctx,'▲',size-20,19,14,'#ffe081')
      paintText(ctx,'K',size-20,32,12)
      const units=[1,2,5,10,20,40].filter(n=>n*scale<=size*.18).pop()||1
      const w=units*scale
      ctx.fillStyle='#102637cc'
      ctx.fillRect(9,size-35,Math.max(65,w+16),27)
      ctx.fillStyle='#ffe28f'
      ctx.fillRect(17,size-15,w,2)
      paintText(ctx,units+' blok',9+Math.max(65,w+16)/2,size-19,11)
    }
  }

  function draw(canvas) {
    const s=engine.getState()
    refresh()
    render(canvas,s,markers(s),true)
  }

  function open() {
    modal('map','Ay Kırığı','Map',`
      <div class="atlas">
        <section class="map-view">
          <canvas id="mapcanvas" width="720" height="720" aria-label="Dünya haritası"></canvas>
          <div class="map-location"></div>
          <div class="map-tools">${tool('base','Üssü buraya taşı','House')}${tool('center','Konumuma git','LocateFixed')}${tool('out','Uzaklaştır','Minus')}${tool('in','Yakınlaştır','Plus')}</div>
        </section>
        <aside><div class="map-index">
          <nav class="map-icons" aria-label="Harita katmanları">${categories.map(([id,title,glyph])=>tool(id,title,glyph||symbols[id][0])).join('')}</nav>
          <div class="map-caption"><strong></strong><small></small></div>
          <div class="map-list"></div>
          <div class="map-focus"></div>
        </div></aside>
      </div>`,close,true)
    const canvas=document.querySelector('#mapcanvas')
    const root=canvas.closest('.atlas')
    const find=selector=>root.querySelector(selector)
    const list=find('.map-list')
    const info=find('.map-focus')
    let s,all,rows=[],lastKeys='',hasPin,moveBase=false
    const scale=()=>canvas.clientWidth/diameter*camera.zoom
    function update() {
      s=engine.getState()
      all=markers(s)
      const items=all.filter(visible)
      const keys=items.map(e=>key(e)+e.name).join('|')
      if(keys!==lastKeys || !rows.length) {
        lastKeys=keys
        const importance={player:0,base:1,boss:2,npc:3,fort:4,gate:4,cave:5,biome:6,mob:7}
        rows=items.slice().sort((a,b)=>importance[a.kind]-importance[b.kind] || dist(s,a)-dist(s,b)).map(key)
        list.innerHTML=rows.map(id=>{
          const item=items.find(e=>key(e)===id)
          const [glyph,color]=symbols[item.kind]
          return `<button data-map="pin" data-ref="${esc(id)}" style="--pin:${color}">${icon(glyph)}<span>${esc(item.name)}</span><small></small></button>`
        }).join('')||`<small class="map-empty">${selection==='player'?'Başka oyuncu yok.':'Yakında işaret yok.'}</small>`
      }
      const w=p.waypoint
      for (const btn of list.querySelectorAll('button')) {
        const e=items.find(e=>key(e)===btn.dataset.ref)
        btn.setAttribute('aria-pressed',String(key(e)===w?.ref))
        btn.querySelector('small').textContent=(e.level?'Sv. '+e.level+' · ':'')+Math.round(dist(e,s))+' m'
      }
      find('.map-location').textContent=coords(s)
      find('.map-caption strong').textContent=categories.find(([id])=>id===selection)[1]+' · '+items.length
      find('.map-caption small').textContent=mapTile(s.x,s.z).biome
      for (const btn of root.querySelectorAll('.map-icons button')) {
        btn.setAttribute('aria-pressed',String(btn.dataset.map===selection))
        btn.style.setProperty('--pin',symbols[btn.dataset.map]?.[1]||'#ddeff7')
      }
      const focus=moveBase?'base':w?'target':'idle'
      if (hasPin!==focus) {
        hasPin=focus
        info.innerHTML=icon(moveBase?'House':'Flag')+'<span><b></b><small></small></span>'+(moveBase?
          tool('confirm','Onayla','Check','gold')+tool('cancel','Vazgeç','X'):w?
          (mode==='creative'?tool('warp','Işınlan','WandSparkles','gold'):'')+tool('clear','Hedefi temizle','X'):'')
      }
      const stale=w?.track&&!players.has(w.track)
      info.querySelector('b').textContent=moveBase?'Üssü buraya taşı':w?w.name+' · '+Math.round(dist(s,w))+' m':'Bir hedef seç'
      info.querySelector('small').textContent=moveBase?coords(s):w?(stale?'Son konum · ':'')+coords(w):'Haritaya veya listeye dokun.'
      render(canvas,s,all,false)
    }
    function constrain(){
      const limit=R-R/camera.zoom
      camera.x=clamp(camera.x,-limit,limit)
      camera.z=clamp(camera.z,-limit,limit)
    }
    function zoom(factor,x=0,z=0) {
      const before=scale()
      camera.zoom=clamp(camera.zoom*factor,1,6)
      camera.x+=x*(1/before-1/scale())
      camera.z+=z*(1/before-1/scale())
      constrain()
      render(canvas,s,all,false)
    }
    function target(e,move=true) {
      moveBase=false
      p.waypoint={name:e.name,x:e.x,z:e.z,ref:key(e),track:e.kind==='player'?e.name:undefined}
      if (move) {
        camera.x=e.x;camera.z=e.z
        camera.zoom=Math.max(2,camera.zoom)
        constrain()
      }
      update()
    }
    root.addEventListener('click',event=>{
      const btn=event.target.closest('[data-map]')
      if(!btn)return
      const action=btn.dataset.map
      if(action==='pin') {
        const e=all.find(e=>key(e)===btn.dataset.ref)
        if(e)target(e)
      } else if(action==='in'||action==='out') zoom(action==='in'?1.55:1/1.55)
      else if(action==='center'){
        camera.x=s.x;camera.z=s.z
        camera.zoom=Math.max(2,camera.zoom)
        constrain();update()
      } else if(action==='base'||action==='cancel'){moveBase=action==='base';update()}
      else if(action==='confirm'&&moveBase){
        p.base={x:s.x,z:s.z}
        target({...p.base,name:'Ana üs',id:'base',kind:'base'},false)
      }
      else if(action==='clear'){p.waypoint=null;update()}
      else if(action==='warp'&&mode==='creative'&&p.waypoint){
        engine.teleport(p.waypoint.x,p.waypoint.z)
        close()
      } else {
        selection=action
        list.scrollTop=0
        update()
      }
    })
    const position=e=>{
      const b=canvas.getBoundingClientRect()
      return {x:e.clientX-b.left-b.width/2,z:e.clientY-b.top-b.height/2}
    }
    const pointers=new Map()
    let start,drag
    canvas.onwheel=e=>{
      e.preventDefault()
      const v=position(e)
      zoom(Math.exp(-e.deltaY*.0018),v.x,v.z)
    }
    canvas.onpointerdown=e=>{
      canvas.setPointerCapture(e.pointerId)
      start=position(e)
      pointers.set(e.pointerId,start)
      drag=pointers.size>1
    }
    canvas.onpointermove=e=>{
      const current=pointers.get(e.pointerId)
      if (!current) return
      const next=position(e)
      pointers.set(e.pointerId,next)
      if (!drag && dist(start,next)<5) return
      drag=true
      if (pointers.size>1) {
        const other=[...pointers.values()].find(v=>v!==next)
        zoom(dist(next,other)/Math.max(1,dist(current,other)),(other.x+next.x)/2,(other.z+next.z)/2)
        return
      }
      camera.x+=(current.x-next.x)/scale()
      camera.z+=(current.z-next.z)/scale()
      constrain()
      render(canvas,s,all,false)
    }
    canvas.onpointerup=e=>{
      pointers.delete(e.pointerId)
      if (drag)return
      const v=position(e)
      const at={x:clamp(camera.x+v.x/scale(),-79.5,79.5),z:clamp(camera.z+v.z/scale(),-79.5,79.5)}
      const nearest=all.filter(o=>o.kind!=='biome'&&o.kind!=='mob').sort((a,b)=>dist(a,at)-dist(b,at))[0]
      if(nearest && dist(nearest,at)*scale()<=13)target(nearest,false)
      else target({...at,kind:'point',id:'pin',name:mapTile(at.x,at.z).biome},false)
    }
    canvas.onpointercancel=e=>pointers.delete(e.pointerId)
    refresh(true)
    update()
    const ticker=setInterval(()=>{
      if(!canvas.isConnected){clearInterval(ticker);return}
      update()
    },280)
  }
  return {open,draw}
}
