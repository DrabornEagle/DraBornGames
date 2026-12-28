import {createEngine} from './engine/index.js'
import {colors} from './engine/terrain.js'
import {createMap} from './map.js'
import {player,damage,gear,blocks,label,recipes,craftable,craft,food,classes,portrait,nicks,quests,modes,bosses,progress,quest,addItem,experience,nextXp} from './rpg.js'
import {online} from './online.js'
import {music,settings,hitSound} from './sound.js'
import {$,button,tool,icon,esc,notify,load,save} from './ui.js'
import './game.css'

const short=n=>Math.round(n*1000)/1000
const keyFor=b=>b.slice(0,3).join(',')
function itemSymbol(id){
  if(blocks[id])return `<svg class="cube" viewBox="0 0 24 24" style="color:${colors[id]}"><path fill="currentColor" d="M1 6l11-5 11 5v12l-11 5-11-5Z"/><path d="M1 6l11 5 11-5-11-5Z" fill="#ffffff55"/><path d="M12 11l11-5v12l-11 5Z" fill="#0004"/><path fill="#0002" d="M3 9l3 1.4v2L3 11zm12 5 4-2v3l-4 2zM6 16l4 2v2l-4-2Z"/></svg>`
  return id?icon(gear[id]?.[1]):''
}
const clock=t=>[Math.floor(t*24)%24,Math.floor(t*1440)%60].map(n=>String(n).padStart(2,'0')).join(':')
export async function enter({net,room,avatar,mode,name,modal,open,close,quit,reconnect}){
  const canvas=$('#world'), hud=$('#hud')
  const creative=mode==='creative'
  const key=net?'room.'+name+'.'+room.code:'save.'+mode
  const stored=room?.progress||load(key)
  const p=stored?.p||player(creative)
  if(!stored&&!creative&&avatar===3)p.inv.bow=1
  if(!stored&&!creative&&avatar===2)p.inv.staff=1
  const edits=new Map((room?.blocks||stored?.blocks||[]).map(b=>[keyFor(b),b]))
  const players=new Map(),messages=[]
  let host=room?.host??true,paused=false,dead=false,disconnected=false,invulnerable=0,destroyed=false
  const controller=new AbortController()
  const listen=(node,type,fn)=>node.addEventListener(type,fn,{signal:controller.signal})
  const bound=(k,txt,symbol)=>`<button aria-label="${txt}" title="${txt}" data-control="${k}" class="square">${icon(symbol)}</button>`
  hud.innerHTML=`
    <div id="hurt"></div><div id="aim"></div><div id="hitnum"></div>
    <button id="vitals" data-do="bag" aria-label="Karakter ve çanta">
      <span id="profile">${portrait(avatar)}<b id="lvl"></b></span>
      <span id="stats">
        <b id="playerName">${esc(name)}</b>
        <span class="meter health"><i></i><em></em></span>
        <span class="meter food"><i></i></span>
        <span class="meter xp"><i></i></span>
      </span>
    </button>
    <div id="quickbar">
      ${tool('bag','Çanta ve üretim (B)','Backpack')}${tool('journal','Görevler (J)','ScrollText')}
      ${creative?tool('bosses','Boss çağır','Skull'):''}${net?tool('chat','Sohbet (T)','MessageCircle'):''}
      ${tool('menu','Oyun menüsü (Esc)','Pause')}
    </div>
    <button id="minimap" data-do="map" aria-label="Harita (M)"><canvas id="mini" width="200" height="200"></canvas></button>
    <div id="climate"></div><div id="marker"></div>
    <div id="boss" hidden><strong></strong><span class="meter"><i></i></span></div>
    <button id="objective" class="bare" data-do="journal"></button>
    <div id="hint"></div>
    <div id="slots"></div>
    <div id="touch"><div id="joystick"><i></i></div><div id="pad">
      ${bound('hit','Vur veya kaz','Sword')}${bound('place','Blok koy','Box')}${bound('jump','Zıpla','ArrowUp')}${bound('use','Konuş','Hand')}
      ${creative?bound('fly','Uçuş','Feather')+bound('down','Alçal','ArrowDown'):''}
    </div></div>
    <button id="eat" hidden data-do="eat">${icon('Apple')} Kullan</button>`
  const engine=await createEngine(canvas,{mode,avatar,name,blocks:[...edits.values()],host,online:net,onEvent})
  if(room?.snapshot||stored?.snapshot)engine.sync(room?.snapshot||stored.snapshot)
  if(stored?.position)engine.teleport(stored.position.x,stored.position.z)
  const map=createMap({engine,players,p,mode,modal,close})
  const mini=$('#mini')
  const active=()=>p.belt[p.slot]
  let lastLevel=p.level
  function update(){
    if(lastLevel!==p.level){notify('Seviye '+p.level+' · Can ve tokluk yenilendi!');lastLevel=p.level}
    engine.setItem(active()||'empty',damage(p,avatar))
    $('#lvl').textContent=p.level
    $('#slots').innerHTML=p.belt.map((id,i)=>`<button aria-label="${label(id)}" title="${label(id)}" class="${i===p.slot?'selected':''}" data-do="slot:${i}"><small>${i+1}</small>${itemSymbol(id)}<b>${id&&(p.inv[id]>1||blocks[id])?(creative?'∞':p.inv[id]):''}</b></button>`).join('')
    $('#eat').hidden=!food[active()]
    const n=quests.findIndex((q,i)=>p.quests[i]!==undefined&&p.quests[i]!=='done')
    const q=quests[n]
    $('#objective').textContent=q?q.title+' · '+Math.min(progress(p,n),q.need)+'/'+q.need:!creative&&!Object.keys(p.quests).length?'Lina ile konuş':''
    $('#objective').hidden=!$('#objective').textContent
    vitals()
  }
  function vitals(){
    $('.health i').style.width=p.hp+'%'
    $('.health em').textContent=creative?'Yaratıcı':Math.ceil(p.hp)+' / 100'
    $('.food i').style.width=p.hunger+'%'
    $('.xp i').style.width=(100*p.xp/nextXp(p))+'%'
  }
  function configure(){
    engine.setQuality(settings.quality)
    engine.setSensitivity(settings.look/100)
    hud.classList.toggle('mobile',settings.touch)
    $('#touch').hidden=!settings.touch
  }
  function persist(){
    if(destroyed||!engine)return
    const {x,z}=engine.getState()
    const progress={p,position:{x,z}}
    if(net&&!disconnected&&!online.saveProgress(room.code,progress))notify('Buluta ulaşılamadı. Cihaza kaydedildi.')
    save(key,net?progress:{...progress,blocks:[...edits.values()],snapshot:engine.snapshot()})
  }
  function eat(id){
    if(!food[id]||!p.inv[id])return
    const [h,hp]=food[id]
    if(p.hp>=100&&(!h||p.hunger>=100))return notify('Canın ve tokluğun yeterli.')
    p.hp=Math.min(100,p.hp+hp);p.hunger=Math.min(100,p.hunger+h)
    if(!creative)addItem(p,id,-1)
    update();notify(label(id)+' kullandın.')
  }
  function death(){
    dead=true
    modal('death','Yenildin','Skull',`<p>Üssünde yeniden doğabilirsin. Eşyaların sende kalır. Bu seviyedeki deneyiminin %15’ini kaybedersin.</p>${button('respawn','Üsse dön','House','gold')}${button('quit','Ana menü','DoorOpen')}`,null)
  }
  function hurt(n){
    if(dead||creative||Date.now()<invulnerable||disconnected)return
    p.hp=Math.max(0,p.hp-Math.max(1,Math.round(n*(avatar===1?.75:1)*(p.inv.armor?.68:1))))
    $('#hurt').animate([{opacity:1},{opacity:0}],450)
    if(p.hp===0)death()
    vitals()
  }
  function reward(data){
    p.kills[data.kind]=(p.kills[data.kind]||0)+1
    const xp=data.boss?210:25
    const loot=data.boss?'crystal':data.kind==='spider'?'fiber':'apple'
    addItem(p,loot,data.boss?4:1)
    notify(data.name+' yenildi · +'+xp+' XP · '+label(loot))
    experience(p,xp)
    update()
  }
  function onEvent(type,data){
    if(destroyed)return
    switch(type){
      case 'block':
        if(net)online.send('block',data)
        else edits.set(keyFor(data),data)
        break
      case 'mine':
        if(!creative){
          addItem(p,data)
          if(data==='leaves'&&Math.random()<.28)addItem(p,'apple')
          experience(p,2)
          notify('+1 '+label(data),900)
          update()
        }
        break
      case 'place': if(!creative){addItem(p,data,-1);update()}break
      case 'damage':hurt(data);break
      case 'use':if(food[active()])eat(active());break
      case 'npc':if(!dead&&!open())npc(data);break
      case 'tip':notify(data);break
      case 'hit':{
        hitSound()
        const n=$('#hitnum')
        n.textContent='−'+Math.round(data)
        n.animate([{opacity:1,transform:'translateY(0) scale(1.16)'},{opacity:0,transform:'translateY(-3em) scale(.88)'}],620)
        $('#aim').animate([{transform:'rotate(45deg) scale(1.7)'},{transform:'none'}],200)
        break
      }
      case 'strike':online.send('strike',data);break
      case 'kill':
        if(data.killer&&data.killer!==name)online.send('kill',data)
        else reward(data)
        break
    }
  }
  function pause(){
    paused=true
    engine.pause(true)
    $('#joystick i').style.transform=''
  }
  function resume(){
    paused=false
    engine.pause(false)
    canvas.focus()
  }
  function menu(){
    if(dead)return death()
    if(disconnected)return lost()
    modal('menu','Oyun menüsü','Pause',`
      <div class="entry"><div>${modes[mode]} · Sv. ${p.level}<small>${net?'Dünya '+esc(room.code)+' · '+(players.size+1)+'/5 oyuncu':'Tek oyunculu · Otomatik kayıt'}</small></div>${net?tool('copy','Kodu kopyala','Copy'):icon('Globe')}</div>
      ${button('back','Devam et','Play','gold')}
      <div class="two">
        ${button('map','Harita','Map')}${button('home','Üsse dön','House')}
        ${button('guide','Yardım','BookOpen')}${button('settings','Ayarlar','Settings')}
      </div>
      ${button('quit','Kaydet ve çık','LogOut')}`)
  }
  function npc(id){
    const i=quests.findIndex((q,j)=>q.npc===id&&p.quests[j]!=='done')
    const q=quests[i],taken=p.quests[i]!==undefined
    modal('npc',nicks[id],'UserRound',i<0?'<p>Yardımın için teşekkürler, gezgin. Geçit artık daha güvenli!</p>':`
      <h3>${q.title}</h3><p>${q.copy}</p>
      <div class="entry"><div>${taken?'İlerleme · '+Math.min(progress(p,i),q.need)+' / '+q.need:'Ödül · '+q.xp+' XP'}<small>${Object.entries(q.reward).map(([k,n])=>n+' × '+label(k)).join(' · ')}</small></div>${icon('Star')}</div>
      ${button('quest:'+i,taken?'Görevi tamamla':'Görevi kabul et','Check','gold',taken&&progress(p,i)<q.need)}`)
  }
  function journal(){
    modal('journal','Görevler','ScrollText',quests.map((q,i)=>{
      const accepted=p.quests[i]!==undefined,done=p.quests[i]==='done'
      return `<div class="entry"><div><strong>${q.title}</strong> · ${nicks[q.npc]}<small>${done?'Tamamlandı':accepted?q.copy+' ('+Math.min(q.need,progress(p,i))+'/'+q.need+')':'Görev verenle konuş'} · ${q.xp} XP</small></div>${done?icon('CheckCheck'):tool('track:'+q.npc,'Haritada işaretle','MapPin')}</div>`
    }).join(''))
  }
  let category='all'
  function bag(tab='items',keep=false){
    const scroll=keep?$('#panel .body')?.scrollTop:0
    const tabs=`<div class="tabs">${button('bag:items','Çanta','Backpack',tab==='items'?'on':'')}${button('bag:craft','Üret','Hammer',tab==='craft'?'on':'')}${button('bag:hero','Karakter','UserRound',tab==='hero'?'on':'')}</div>`
    const itemTab=tab==='items'
    const list=itemTab?Object.keys(p.inv):recipes.map(a=>a[0])
    const display=(id)=>category==='all'||(category==='block'?blocks[id]:category==='food'?food[id]:gear[id]&&!food[id])
    const filters=Object.entries({all:'Tümü',block:'Bloklar',gear:'Ekipman',food:'Yiyecek'}).map(([k,label])=>button('filter:'+tab+':'+k,label,'','chip '+(category===k?'on':''))).join('')
    const hero=`<div class="entry"><div>${esc(name)} · ${classes[avatar].name}<small>${classes[avatar].trait}</small></div><b>Sv. ${p.level}</b></div>
      <div class="two"><div class="entry">Can<strong>${Math.ceil(p.hp)}</strong></div><div class="entry">Tokluk<strong>%${Math.round(p.hunger)}</strong></div>
      <div class="entry">Deneyim<strong>${p.xp}/${nextXp(p)}</strong></div><div class="entry">Hasar<strong>${damage(p,avatar)}</strong></div></div>
      <p>${p.inv.armor?'Demir zırhın gelen hasarı %32 azaltıyor. ':'Demir zırh üretirsen daha az hasar alırsın. '}${p.inv.crest?'Ay tılsımı canını yeniliyor.':'Ay tılsımı can yeniler.'}</p>`
    const content=tab==='hero'?hero:`<div class="row filters">${filters}</div>
      <small>${itemTab?'Seçtiğin eşya '+(p.slot+1)+'. yuvaya yerleşir. Yiyecek ve iksirler hemen kullanılır.':creative?'Yaratıcı modda tüm eşyalar açık.':'Malzemeleri topla ve tarife dokun. Her üretim 8 XP verir.'}</small>
      <div class="${itemTab?'items':'recipes'}">${list.map((id,i)=>{
        if(!display(id))return ''
        if(itemTab)return button('equip:'+id,`${itemSymbol(id)}<span>${label(id)}</span><b>${creative?'∞':'×'+p.inv[id]}</b>`,null,active()===id?'chosen':'')
        const [out,num,cost]=recipes[i]
        return button('craft:'+i,`${itemSymbol(out)}<span><b>${label(out)} ×${num}</b><small>${Object.entries(cost).map(([k,n])=>`<span class="${p.inv[k]>=n?'ok':'bad'}">${label(k)} ${p.inv[k]||0}/${n}</span>`).join(' · ')}</small></span>`,null,'recipe',creative||!craftable(p,recipes[i]))
      }).join('')||'<small>Bu grupta eşyan yok.</small>'}</div>`
    modal('bag',creative?'Yaratıcı çanta':'Eşya ve üretim','Backpack',tabs+content,close,true)
    if(scroll)$('#panel .body').scrollTop=scroll
  }
  function summonMenu(){
    if(!creative)return
    modal('bosses','Boss çağır','Skull',`<div class="two">${Object.entries(bosses).map(([id,title],i)=>button('summon:'+id,title,['Skull','Crown','MountainSnow','Moon'][i],'choice')).join('')}</div>
      <h3>Günün saati</h3><div class="row">${button('time:0.36','Sabah','Sun')}${button('time:0.76','Gece','Moon')}</div>`)
  }
  function chat(){
    if(!net)return
    modal('chat','Sohbet · '+esc(room.code),'MessageCircle',`<div class="between"><small>${[name,...players.keys()].map(esc).join(' · ')}</small>${tool('copy','Kodu kopyala','Copy')}</div>
      <div id="messages"></div><form id="say"><div class="row"><input name="msg" required maxlength="180" placeholder="Mesaj yaz" aria-label="Mesaj" autocomplete="off"><button class="small gold" type="submit" aria-label="Gönder">${icon('Send')}</button></div></form>`)
    drawChat()
    $('#say input').focus()
  }
  function drawChat(){
    const box=$('#messages')
    if(!box)return
    box.innerHTML=messages.map(([from,msg])=>`<div><strong>${esc(from)}</strong> ${esc(msg)}</div>`).join('')||'<small>İlk mesajı sen yaz.</small>'
    box.scrollTop=box.scrollHeight
  }
  function appendMessage(from,msg){
    messages.push([from,msg]);if(messages.length>60)messages.shift()
    if(open()==='chat')drawChat()
    else notify(from+' · '+msg)
  }
  function submit(id,data){
    if(id==='say'&&net&&data.msg.trim()&&online.send('chat',data.msg.trim())){
      appendMessage(name,data.msg.trim())
      $('#say input').value='';$('#say input').focus()
    }
  }
  function action(a,x,y){
    switch(a){
      case 'bag':category='all';bag(x);break
      case 'filter':category=y;bag(x);break
      case 'menu':menu();break
      case 'map':map.open();break
      case 'journal':journal();break
      case 'bosses':summonMenu();break
      case 'chat':chat();break
      case 'copy':return navigator.clipboard.writeText(room.code).then(()=>notify('Dünya kodu kopyalandı.')).catch(()=>notify(room.code))
      case 'track':{
        const t=engine.getState().entities.find(e=>e.kind==='npc'&&e.id===x)
        if(t)p.waypoint={x:t.x,z:t.z,name:t.name}
        map.open();break
      }
      case 'summon':case 'time':
        if(!creative)return
        if(!host)online.send(a,a==='time'?Number(x):x)
        else if(a==='time')engine.setTime(Number(x))
        else engine.summon(x)
        close();break
      case 'quest':{
        const result=quest(p,Number(x),creative)
        if(result)notify(result==='accepted'?'Görev alındı · '+quests[x].title:'Görev tamamlandı · +'+quests[x].xp+' XP')
        update();close();break
      }
      case 'craft':
        if(!creative&&craft(p,Number(x))){
          notify(label(recipes[x][0])+' üretildi.',1400);update();bag('craft',true)
        }
        break
      case 'equip':
        if(food[x])eat(x)
        else if(['armor','crest'].includes(x))return bag('hero')
        else if(p.inv[x]){
          const old=p.belt.indexOf(x)
          if(old>=0)p.belt[old]=p.belt[p.slot]
          p.belt[p.slot]=x
          update()
          notify(label(x))
        }
        close();break
      case 'slot':
        if(Number(x)===p.slot&&food[active()])eat(active())
        else{p.slot=Number(x);update();notify(label(active()),800)}
        break
      case 'eat':eat(active());break
      case 'respawn':
        dead=false;p.xp=Math.floor(p.xp*.85);p.hp=p.hunger=100;invulnerable=Date.now()+5000
        update()
        // Respawn and return both use the personal base.
      case 'home':engine.teleport(p.base.x,p.base.z);close();break
      case 'reconnect':return reconnect()
    }
  }
  function keyboard(e){
    const a={KeyB:'bag',KeyI:'bag',KeyM:'map',KeyT:'chat',KeyJ:'journal',KeyG:'bosses',KeyP:'menu',KeyR:'eat'}[e.code]
    if(a)action(a)
    if(/^Digit[1-6]$/.test(e.code))action('slot',e.code.slice(-1)-1)
  }
  function lost(){
    modal('lost','Bağlantı kesildi','Globe',`<p>${esc(disconnected)} · ${esc(room.code)}</p>${button('reconnect','Tekrar bağlan','RotateCw','gold')}${button('quit','Ana menü','DoorOpen')}`,null)
  }
  function receive(type,data,from){
    if(destroyed)return
    switch(type){
      case 'state':
        if(!players.has(from))notify(from+' dünyaya katıldı.')
        players.set(from,{...data,name:from,id:from})
        engine.setPlayers([...players.values()]);break
      case 'leave':
        players.delete(data);engine.setPlayers([...players.values()]);notify(data+' ayrıldı.');break
      case 'host':host=data;engine.setHost(data);break
      case 'chat':appendMessage(from,data);break
      case 'snapshot':if(!host)engine.sync(data);break
      case 'block':engine.remote('block',data);break
      case 'strike':engine.remote('strike',{...data,from});break
      case 'summon':engine.remote('summon',{kind:data,from});break
      case 'time':engine.setTime(data);break
      case 'progressFailed':notify('Bulut kaydı başarısız. Cihaz yedeği korundu.');break
      case 'kill':if(data.killer===name)reward(data);break
      case 'disconnect':disconnected=data||'Bağlantı kesildi';lost();break
    }
  }
  let previous='',tick=0
  function loop(){
    if(destroyed||disconnected)return
    const state=engine.getState()
    const {x,y,z,pitch,yaw,time,biome,boss,weather,target}=state
    tick++
    if(net){
      const info={x:short(x),y:short(y),z:short(z),pitch:short(pitch),yaw:short(yaw),avatar,level:p.level}
      const str=JSON.stringify(info)
      if(str!==previous||tick%10===0){online.send('state',info);previous=str}
      if(host&&tick%2===0)online.send('snapshot',engine.snapshot())
    }
    if(tick%10===0&&!creative&&!dead&&(!paused||net)){
      p.hunger=Math.max(0,p.hunger-(state.moving?.25:.13))
      if(!p.hunger)hurt(2)
      else if(p.hunger>72||p.inv.crest)p.hp=Math.min(100,p.hp+(p.inv.crest?1.6:.6))
      vitals()
    }
    if(tick%2===0){
      map.draw(mini)
      $('#climate').textContent=biome+' · '+clock(time)+(weather&&weather!=='Açık'?' · '+weather:'')
      const waypoint=p.waypoint
      $('#marker').textContent=waypoint?waypoint.name+' · '+Math.round(Math.hypot(x-waypoint.x,z-waypoint.z))+' m':''
      $('#hint').textContent=target||''
      if(creative)$('[data-control="fly"]').classList.toggle('selected',!!state.flying)
      $('#boss').hidden=!boss
      if(boss){
        $('#boss strong').textContent=boss.name+' · '+Math.ceil(boss.hp)
        $('#boss i').style.width=(boss.hp/boss.max*100)+'%'
      }
      music(boss?'titan':'wilds')
    }
  }
  listen(document,'pointerlockchange',()=>{
    if(!document.pointerLockElement&&!paused&&!open()&&!destroyed)menu()
  })
  listen(canvas,'wheel',e=>{
    if(!open()){p.slot=(p.slot+(e.deltaY>0?1:5))%6;update()}
  })
  let view
  listen(canvas,'pointerdown',e=>{
    if(e.pointerType!=='touch'||view)return
    canvas.setPointerCapture(e.pointerId)
    view={id:e.pointerId,x:e.clientX,y:e.clientY}
  })
  listen(canvas,'pointermove',e=>{
    if(view?.id!==e.pointerId)return
    engine.input('look',[(e.clientX-view.x)*1.65,(e.clientY-view.y)*1.65])
    view.x=e.clientX;view.y=e.clientY
  })
  listen(canvas,'lostpointercapture',e=>{if(view?.id===e.pointerId)view=null})
  const stick=$('#joystick')
  function move(e){
    if(!stick.hasPointerCapture(e.pointerId))return
    const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
    const max=r.width*.36,d=Math.max(max,Math.hypot(x,y))
    stick.firstChild.style.transform=`translate(${max*x/d}px,${max*y/d}px)`
    engine.input('move',[x/d,-y/d])
  }
  listen(stick,'pointerdown',e=>{stick.setPointerCapture(e.pointerId);move(e)})
  listen(stick,'pointermove',move)
  listen(stick,'lostpointercapture',()=>{stick.firstChild.style.transform='';engine.input('move',[0,0])})
  for(const b of hud.querySelectorAll('[data-control]')){
    listen(b,'pointerdown',e=>{
      e.preventDefault();b.setPointerCapture(e.pointerId);engine.input(b.dataset.control,true)
    })
    listen(b,'lostpointercapture',()=>engine.input(b.dataset.control,false))
  }
  const interval=setInterval(loop,100),backup=setInterval(persist,8000)
  function destroy(){
    persist();destroyed=true
    clearInterval(interval);clearInterval(backup)
    controller.abort();engine.destroy()
    hud.className=''
  }
  if(p.hp<=0){p.hp=100;p.hunger=100;engine.teleport(p.base.x,p.base.z)}
  configure();update();loop();music('wilds')
  if(net)notify('Dünya kodu · '+room.code)
  return {pause,resume,menu,keyboard,action,submit,receive,save:persist,configure,destroy}
}
