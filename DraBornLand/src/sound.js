import {load,save} from './ui.js'
export const settings=Object.assign({music:44,fx:76,muted:false,look:100,quality:matchMedia('(pointer: coarse)').matches?'low':'high',touch:navigator.maxTouchPoints>0},load('settings'))
const tracks=new Map()
let active='dawn', unlocked=false
const hits=Array.from({length:4},()=>new Audio('./music/hit.mp3'))
let h=0
export function hitSound(){
  if(!settings.muted){
    const hit=hits[h++%hits.length]
    hit.volume=settings.fx/100
    hit.currentTime=0
    hit.play().catch(()=>{})
    navigator.vibrate?.(23)
  }
}
export function music(name=active){
  active=name
  if(!unlocked||document.hidden||settings.muted||!settings.music){
    for(const clip of tracks.values())clip.pause()
    return
  }
  if(!tracks.has(name)){
    const clip=new Audio('./music/'+name+'.mp3')
    clip.volume=0
    clip.loop=true
    tracks.set(name,clip)
  }
  const clip=tracks.get(name)
  if(clip.paused)clip.play().catch(()=>{unlocked=false})
}
export function applyAudio(){save('settings',settings);music()}
setInterval(()=>{
  for(const [name,clip] of tracks){
    if(clip.paused)continue
    const target=name===active?settings.music/100:0
    clip.volume=Math.max(0,Math.min(1,clip.volume+Math.max(-.045,Math.min(.045,target-clip.volume))))
    if(!clip.volume&&!target)clip.pause()
  }
},55)
document.addEventListener('visibilitychange',()=>music())
function unlock(){if(!unlocked){unlocked=true;music()}}
document.addEventListener('pointerdown',unlock)
document.addEventListener('keydown',unlock)
