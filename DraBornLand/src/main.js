import '@fontsource-variable/nunito'
import '@fontsource/bungee/latin-400.css'
import './style.css'
import {initLogo, $, button, tool, icon, esc, notify, load, save} from './ui.js'
initLogo()
import {settings,applyAudio,music} from './sound.js'
import {online} from './online.js'
import {classes,portrait,modes} from './rpg.js'

let account, avatar=load('avatar',0), mode='survival', game, busy=false, back, route='', lastRelease
const native=navigator.userAgent.includes('DraBornLand/')
const releases='https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornLand.apk'
const version='0.1'
const launcher=$('#launcher'), field=$('#playfield'), shade=$('#shade'), panel=$('#panel')
const actions={}
function close(){
  if(busy)return
  shade.hidden=true
  route=''
  panel.replaceChildren()
  game?.resume()
}
function modal(id,title,symbol,html,previous=close,wide=false){
  game?.pause()
  route=id
  back=previous
  panel.className=wide?'wide':''
  panel.innerHTML=`<header><h2 id="heading">${icon(symbol)}${title}</h2>${previous?tool('back','Kapat','X'):''}</header><div class="body">${html}</div>`
  shade.hidden=false
  panel.querySelector('.body').scrollTop=0
  panel.querySelector('button')?.focus({preventScroll:true})
}
function exitDialog(){
  if(!busy){
    if(route)back?.()
    else if(game)game.menu()
  }
}
// A touch can open a panel on pointerdown and then produce a synthetic click
// on the newly visible backdrop. Only close taps that started on the backdrop.
shade.addEventListener('pointerdown',e=>{if(e.target===shade){e.preventDefault();exitDialog()}})
window.addEventListener('draborn-back',exitDialog)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();exitDialog();return}
  if(route||!game||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return
  game.keyboard(e)
})
async function run(fn,control){
  if(busy)return
  try{
    const promise=fn()
    if(promise?.then){
      busy=true
      if(control)control.disabled=true
      await promise
    }
  }catch(err){
    console.error(err)
    notify(err.message||'İşlem tamamlanamadı.')
  }finally{
    busy=false
    if(control)control.disabled=false
  }
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-do]')
  if(!el||el.disabled)return
  const [action,...args]=el.dataset.do.split(':')
  run(()=>actions[action]?actions[action](...args):game?.action(action,...args),el)
})
document.addEventListener('submit',e=>{
  e.preventDefault()
  const form=e.target
  const data=Object.fromEntries(new FormData(form))
  run(()=>actions[form.id]?actions[form.id](data):game?.submit(form.id,data),form.querySelector('[type="submit"]'))
})
actions.back=exitDialog
function refreshSound(){
  $('[data-do="sound"]').innerHTML=icon(settings.muted?'VolumeX':'Volume2')
  $('[data-do="sound"]').setAttribute('aria-label',settings.muted?'Sesi aç':'Sesi kapat')
}
refreshSound()
actions.sound=()=>{settings.muted=!settings.muted;applyAudio();refreshSound()}
actions.settings=()=>{
  const slider=(label,k,min,max)=>`<label class="label"><span>${label} <strong id="n-${k}">%${settings[k]}</strong></span><input type="range" data-option="${k}" value="${settings[k]}" min="${min}" max="${max}"></label>`
  const toggle=(label,key,text)=>`<div class="between">${label}${button('toggle:'+key,text,'RotateCw','small')}</div>`
  modal('settings','Ayarlar','Settings',`
    ${slider('Müzik','music',0,100)}${slider('Vuruş sesi','fx',0,100)}${slider('Kamera hızı','look',25,200)}
    ${toggle('Görüntü kalitesi','quality',settings.quality==='high'?'Yüksek':'Akıcı')}
    ${toggle('Dokunmatik tuşlar','touch',settings.touch?'Açık':'Kapalı')}
    ${native||!document.fullscreenEnabled?'':toggle('Tam ekran','fullscreen',document.fullscreenElement?'Kapat':'Aç')}
    ${button('version','Sürüm ve güncellemeler','Download')}
    ${button('back','Tamam','Check','gold')}`,game?()=>game.menu():close)
}
document.addEventListener('input',e=>{
  const k=e.target.dataset.option
  if(!k)return
  settings[k]=Number(e.target.value)
  $('#n-'+k).textContent='%'+settings[k]
  if(k!=='look'){settings.muted=false;refreshSound()}
  applyAudio()
  game?.configure()
})
actions.toggle=async key=>{
  if(key==='fullscreen'){
    if(document.fullscreenElement)await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }else{
    settings[key]=key==='quality'?(settings.quality==='high'?'low':'high'):!settings[key]
    applyAudio()
    game?.configure()
  }
  actions.settings()
}
async function checkVersion(show){
  try{
    const r=await fetch('https://raw.githubusercontent.com/DrabornEagle/DraBornGames/main/downloads/DraBornLand.json',{cache:'no-store',signal:AbortSignal.timeout(8000)})
    if(!r.ok)throw Error()
    const release=await r.json()
    const tag=release.tag_name.replace(/^v/,'')
    if(!/^\d+\.\d+(\.\d+)?$/.test(tag))throw Error()
    const newer=tag.localeCompare(version,'en',{numeric:true})>0
    const apk=release.assets.find(a=>a.name.endsWith('.apk')&&!a.name.includes('unsigned'))?.browser_download_url
    lastRelease={tag,newer,apk:apk===releases?apk:null}
    if(newer){$('#update').hidden=false;$('#update').textContent='v'+tag+' · Güncelle'}
    if(show)actions.version()
  }catch{if(show)notify('Sürüm bilgisi alınamadı. GitHub sayfasını açabilirsin.')}
}
actions.check=()=>checkVersion(true)
actions.refresh=()=>location.reload()
actions.version=()=>{
  const r=lastRelease
  modal('version','DraBorn Land','Download',`
    <div class="entry"><div>Ay Kırığı · v${version}<small>${native?'Android · 1':'Web'} · DraBornEagle</small></div><img width="55" height="55" src="./icon.png" alt=""></div>
    <p>${r?(r.newer?'Yeni sürüm hazır. Android’de APK dosyasını indirip kurulumu onayla. Web sürümü için oyunu yeniden aç.':'En güncel sürümü kullanıyorsun.'):'Yeni sürümleri GitHub üzerinden kontrol edebilirsin.'}</p>
    ${!native&&r?.newer&&!game?button('refresh','Web sürümünü yenile','RotateCw','gold'):''}
    <a class="btn gold" href="${esc(r?.apk||releases)}" target="_blank" rel="noopener">${icon('Download')} ${r?.apk?'Android için indir · v'+r.tag:'Android APK indir'}</a>
    ${button('check','Güncellemeleri denetle','RotateCw')}`,game?actions.settings:close)
}
if(import.meta.env.PROD)checkVersion(false)
actions.guide=()=>{
  const cards=[
    ['İlk adımlar','Üssündeki Lina ile konuş. Ağaç kes, kazmayla taş çıkar ve çantandaki Üret sekmesinden yeni eşyalar yap. Açlığı gidermek için elma veya yahni kullan.'],
    ['Klavyeyle oyna','WASD ile yürü, Shift ile koş, boşlukla zıpla. E konuşur, sol tık vurur veya kazı yapar, sağ tık blok koyar. Fareyi yakalamak için dünyaya tıkla.'],
    ['Telefonda oyna','Sol çubukla yürü, sağda sürükleyerek etrafına bak. Kılıcı basılı tutarak kaz, el simgesiyle konuş. Alttaki yuvaya dokunarak eşya seç.'],
    ['Kısayollar','B çanta, M harita, J görevler, T sohbet, Esc menü. 1–6 eşya seçer. Yaratıcı modda F ile uç, boşlukla yüksel, C ile alçal.'],
    ['Ay Kırığı','Gece dişli ay yaklaşır. Gün doğumu seni kurtarabilir. Köprünün karşısındaki büyücü Arven ile konuş ve mağaralardan kristal topla.'],
    ['Birlikte keşfet','Çevrimiçi bir dünya aç ve kodunu paylaş. Arkadaşlar listenden çevrimiçi birine doğrudan katılabilirsin. Her dünya beş kişi alır.']
  ]
  modal('guide','Nasıl oynanır?','BookOpen',`<div class="guide">${cards.map(([title,copy])=>`<div class="entry"><h3>${title}</h3><p>${copy}</p></div>`).join('')}</div>`,game?()=>game.menu():close,true)
}
actions.online=async()=>{
  if(!account)account=await online.restore()
  if(account)return lobby()
  actions.auth('login')
}
actions.auth=(type='login')=>{
  const signup=type==='register'
  modal('auth','Çevrimiçi oyna','UsersRound',`
    <div class="tabs">${button('auth:login','Giriş yap','UserRound',signup?'':'on')}${button('auth:register','Kayıt ol','UserPlus',signup?'on':'')}</div>
    <form id="login">
      <input type="hidden" name="type" value="${type}">
      <label><span>Oyuncu adı</span><input name="name" required autocomplete="username" minlength="3" maxlength="20" autocapitalize="none" spellcheck="false" placeholder="Kahramanının adı"></label>
      <label><span>Parola</span><input name="password" type="password" autocomplete="${signup?'new':'current'}-password" required minlength="8" maxlength="128" placeholder="En az 8 karakter"></label>
      ${signup?'<small>Bu oyun için ayrı bir parola seç. v0.1’de parola kurtarma yok. Çevrimiçi ilerlemen hesabına kaydedilir.</small>':''}
      <button type="submit" class="gold">${icon(signup?'UserPlus':'Play')} ${signup?'Hesap oluştur':'Giriş yap'}</button>
    </form>`)
}
actions.login=async({type,name,password})=>{
  account=await online[type](name,password)
  await lobby()
}
actions.logout=async()=>{
  account=null
  try{await online.logout()}finally{actions.auth()}
}
const tabs=(section)=>`<div class="tabs">${button('lobby','Dünyalar','Globe',section==='lobby'?'on':'')}${button('friends','Arkadaşlar','UsersRound',section==='friends'?'on':'')}</div>`
async function lobby(){
  let rooms
  try{rooms=await online.rooms()}catch(e){if(e.status===401){account=null;actions.auth()}throw e}
  modal('lobby',esc(account.name),'UserRound',`${tabs('lobby')}
    ${button('create','Yeni dünya oluştur','Plus','gold')}
    <form id="join"><div class="row"><input placeholder="Dünya kodu" aria-label="Dünya kodu" name="code" minlength="8" maxlength="8" autocomplete="off" autocapitalize="characters" required><button type="submit" class="small">${icon('Play')} Katıl</button></div></form>
    ${rooms.length?'<h3>Dünyalarım</h3>':''}
    ${rooms.map(r=>`<div class="entry"><div>${esc(r.code)}<small>${modes[r.mode]} · ${r.count}/5</small></div>${button('room:'+r.code,'Katıl','Play','small')}</div>`).join('')}
    <div class="between">${button('logout','Çıkış yap','LogOut','bare')}${button('account','Hesap','UserRound','bare')}${tool('lobby','Yenile','RotateCw','bare')}</div>`)
}
actions.account=()=>modal('account',esc(account.name),'UserRound',`
  <p>Çevrimiçi dünyaların, ilerlemen ve arkadaşların hesabına bağlıdır. Dünya kodunu yalnızca güvendiğin kişilerle paylaş.</p>
  <p>Hesabını silersen oluşturduğun dünyalar, arkadaşlarınla birlikte yaptığın yapılar ve çevrimiçi ilerlemen kalıcı olarak silinir. Tek oyunculu kayıtların bu cihazda kalır.</p>
  ${button('back','Dünyalara dön','ArrowLeft')}
  ${button('removeaccount','Hesabımı sil','Trash2','bare bad')}`,()=>run(lobby))
actions.removeaccount=()=>modal('removeaccount','Hesabı kalıcı olarak sil','Trash2',`
  <form id="deletion">
    <p>Bu işlem geri alınamaz. Onaylamak için adını ve parolanı gir.</p>
    <input name="name" required autocomplete="username" placeholder="Oyuncu adı" maxlength="20">
    <input name="password" required type="password" autocomplete="current-password" placeholder="Parola" maxlength="128">
    <button type="submit" class="bad">Hesabı ve dünyalarımı sil</button>
  </form>`,actions.account)
actions.deletion=async({name,password})=>{
  if(name!==account.name)throw Error('Oyuncu adını tam olarak yaz.')
  await online.closeAccount(name,password)
  account=null
  for(const key of Object.keys(localStorage)){
    if(key.startsWith('dbl.room.'+name+'.'))localStorage.removeItem(key)
  }
  actions.auth()
  notify('Hesap silindi.')
}
actions.lobby=lobby
actions.friends=async()=>{
  const friends=await online.friends()
  modal('friends',esc(account.name),'UsersRound',`${tabs('friends')}
    <form id="friend"><div class="row"><input name="name" required minlength="3" maxlength="20" placeholder="Oyuncu adı" aria-label="Oyuncu adı" autocomplete="off"><button class="small gold" type="submit">${icon('UserPlus')} Ekle</button></div></form>
    <div class="between"><h3>Arkadaşlar · ${friends.length}</h3>${tool('friends','Yenile','RotateCw','bare')}</div>
    ${!friends.length?'<p>Arkadaşını oyuncu adıyla ekle. Aynı dünyaya girmek için isteğin kabul edildiğinde Katıl’a dokun.</p>':''}
    ${friends.map(({name,status,room})=>`<div class="entry"><div>${esc(name)}<small>${status==='sent'?'İstek gönderildi':status==='received'?'Arkadaşlık isteği':room?'Oyunda · '+esc(room):'Çevrimdışı'}</small></div>
    ${room?button('room:'+room,'Katıl','Play','gold small'):status==='received'?button('accept:'+name,'Kabul et','Check','small'):''}
    ${tool('remove:'+name,'Kaldır','X','bare')}</div>`).join('')}`)
}
actions.friend=async({name})=>{await online.add(name);await actions.friends()}
actions.accept=async name=>{await online.accept(name);await actions.friends()}
actions.remove=name=>modal('remove','Arkadaşlar','Users',`<p>${esc(name)} listenden kaldırılsın mı?</p>${button('confirmremove:'+name,'Kaldır','Trash2')}`,()=>run(actions.friends))
actions.confirmremove=async name=>{await online.remove(name);await actions.friends()}
let setup
actions.solo=()=>choose('solo')
actions.create=()=>choose('create')
actions.join=({code})=>choose('room',code.trim().toUpperCase())
actions.room=code=>choose('room',code)
actions.avatar=n=>{avatar=Number(n);save('avatar',avatar);choose(...setup)}
actions.mode=m=>{mode=m;choose(...setup)}
function choose(type,code){
  setup=[type,code]
  const existing=type==='solo'&&load('save.'+mode)
  modal('setup',type==='solo'?'Tek oyunculu':type==='create'?'Yeni dünya':'Dünya · '+esc(code),'Globe',`
  <div class="avatar-list">${classes.map((hero,i)=>button('avatar:'+i,portrait(i)+hero.name,null,avatar===i?'chosen':'')).join('')}</div>
  <small>${classes[avatar].trait}</small>
  ${type==='room'?'':`<div class="two">${Object.entries(modes).map(([id,label])=>button('mode:'+id,label,id==='survival'?'Sword':'Blocks','choice '+(id===mode?'chosen':''))).join('')}</div>
  <small>${existing?'Kayıtlı dünya · Seviye '+existing.p.level:mode==='survival'?'Kaynak topla, üret ve gece hayatta kal.':'Sınırsız eşya, uçuş ve boss çağırma.'}</small>`}
  ${button('start',existing?'Devam et':type==='room'?'Dünyaya katıl':'Maceraya başla','Play','gold')}
  ${existing?button('reset','Kaydı sıfırla',null,'bare small'):''}`,type==='solo'?close:()=>run(lobby))
}
actions.reset=()=>modal('reset','Kaydı sıfırla','Trash2',`<p>Bu cihazdaki ${modes[mode]} dünyası ve karakterin kalıcı olarak silinecek.</p>${button('confirmreset','Dünyayı sil','Trash2')}`,actions.solo)
actions.confirmreset=()=>{localStorage.removeItem('dbl.save.'+mode);actions.solo()}
async function start(type,code){
  modal('loading','Ay Kırığı','Compass',`<div class="loading">${icon('RotateCw')}<p>${type==='solo'?'Dünya hazırlanıyor…':'Dünyaya bağlanılıyor…'}</p></div>`,null)
  try{
    const {enter}=await import('./game.js')
    const net=type!=='solo'
    if(type==='create')code=await online.create(mode)
    const queue=[]
    const room=net?await online.join(code,(...args)=>game?game.receive(...args):queue.push(args)):null
    launcher.hidden=true
    field.hidden=false
    await new Promise(resolve=>requestAnimationFrame(resolve))
    game=await enter({net,room,avatar,mode:room?.mode||mode,name:net?account.name:classes[avatar].name,modal,close,quit,open:()=>route,reconnect:()=>{quit();return start('room',room.code)}})
    route='';shade.hidden=true;panel.replaceChildren()
    game.resume()
    for(const args of queue)game.receive(...args)
  }catch(e){
    quit()
    modal('error','Dünya açılamadı','Globe',`<p>${esc(e.message)}</p>${button(type==='solo'?'solo':'lobby','Geri dön','ArrowLeft')}`)
    console.error(e)
  }
}
actions.start=()=>start(...setup)
actions.quit=()=>quit()
function quit(){
  game?.destroy()
  game=null
  online.leave()
  field.hidden=true
  $('#hud').replaceChildren()
  launcher.hidden=false
  shade.hidden=true
  route=''
  music('dawn')
}
window.addEventListener('pagehide',()=>game?.save())
document.addEventListener('visibilitychange',()=>{if(document.hidden){game?.save();if(game&&!route)game.menu()}})
