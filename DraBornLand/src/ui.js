import {createElement,UsersRound,UserRound,ChevronRight,ChevronLeft,BookOpen,Settings,Volume2,VolumeX,Play,LogOut,House,UserPlus,X,Globe,Plus,Copy,Check,RotateCw,Pickaxe,Sword,Shield,MountainSnow,Sun,Moon,Map,Backpack,ScrollText,ArrowUp,ArrowDown,Hand,MessageCircle,Pause,Heart,Apple,Box,Blocks,Flame,Skull,Crown,Navigation,Package,Axe,Target,WandSparkles,Beef,Carrot,Anvil,Gem,Feather,TreePine,LocateFixed,Wheat,MapPin,Coins,Compass,Flag,Download,Maximize,Minimize,Star,Lightbulb,Keyboard,Smartphone,Trash2,Send,CloudRain,ShieldCheck,Clock,Music,Volume1,Eye,Gamepad2,CheckCheck,DoorOpen,ArrowLeft,Construction,Hammer,SwatchBook,Users,Castle,Diamond,Mountain,Minus} from 'lucide'

const icons={UsersRound,UserRound,ChevronRight,ChevronLeft,BookOpen,Settings,Volume2,VolumeX,Play,LogOut,House,UserPlus,X,Globe,Plus,Copy,Check,RotateCw,Pickaxe,Sword,Shield,MountainSnow,Sun,Moon,Map,Backpack,ScrollText,ArrowUp,ArrowDown,Hand,MessageCircle,Pause,Heart,Apple,Box,Blocks,Flame,Skull,Crown,Navigation,Package,Axe,Target,WandSparkles,Beef,Carrot,Anvil,Gem,Feather,TreePine,LocateFixed,Wheat,MapPin,Coins,Compass,Flag,Download,Maximize,Minimize,Star,Lightbulb,Keyboard,Smartphone,Trash2,Send,CloudRain,ShieldCheck,Clock,Music,Volume1,Eye,Gamepad2,CheckCheck,DoorOpen,ArrowLeft,Construction,Hammer,SwatchBook,Users,Castle,Diamond,Mountain,Minus}
export const $=s=>document.querySelector(s)
export const icon=name=>createElement(icons[name]||Gem).outerHTML
export const esc=value=>String(value??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export function button(action,label,symbol,css='',disabled=false){
  return `<button data-do="${esc(action)}" class="${css}" ${disabled?'disabled':''}>${symbol?icon(symbol):''}${label}</button>`
}
export function tool(action,label,symbol,css='square'){
  return `<button class="${css}" data-do="${esc(action)}" title="${esc(label)}" aria-label="${esc(label)}">${icon(symbol)}</button>`
}
export function load(key,fallback=null){
  try{return JSON.parse(localStorage.getItem('dbl.'+key))??fallback}catch{return fallback}
}
export function save(key,data){
  try{localStorage.setItem('dbl.'+key,JSON.stringify(data))}catch{notify('Kayıt yapılamadı. Cihazda boş alan aç.')}
}
let timer
export function notify(msg,delay=2900){
  const t=$('#toast')
  t.textContent=msg
  t.classList.add('show')
  clearTimeout(timer)
  timer=setTimeout(()=>t.classList.remove('show'),delay)
}
export function initLogo(){
  document.querySelectorAll('[data-icon]').forEach(el=>el.replaceWith(createElement(icons[el.dataset.icon])))
  const letters=(word,y,size,gradient,shadow)=>{
    const layer=(dy,fill,stroke,width)=>`<text x="200" y="${y+dy}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" font-size="${size}" text-anchor="middle" textLength="367" lengthAdjust="spacingAndGlyphs">${word}</text>`
    return layer(10,'#040d19','#040d19',12)+layer(4,'#142640','#142640',11)+layer(0,'#0a1730','#0a1730',9)+layer(7,shadow,shadow,1)+layer(4,shadow,shadow,1)+layer(2,'#fba835','none',0)+layer(0,'url(#'+gradient+')','none',0)
  }
  $('#logo').insertAdjacentHTML('beforeend',`<g transform="skewY(-2.9) translate(0 8)">${letters('DRABORN',72,77,'cream','#886b50')}${letters('LAND',167,117,'sun','#ae4515')}</g>`)
  $('#motes').innerHTML=Array.from({length:60},()=>{
    const n=Math.random()*2.6+1
    return `<i style="width:${n}px;height:${n}px;left:${Math.random()*100}%;bottom:${Math.random()*85-8}%;animation-duration:${4+Math.random()*9}s;animation-delay:-${Math.random()*9}s"></i>`
  }).join('')
}
