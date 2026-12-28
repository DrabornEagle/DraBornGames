import {clamp} from './math.js'

export function controls(canvas,p,trigger) {
  const ac=new AbortController()
  const on=(node,event,f)=>node.addEventListener(event,f,{signal:ac.signal})
  const keys=new Set(),state={}
  let paused=false,sensitivity=1
  function reset(){
    keys.clear()
    Object.assign(state,{move:[0,0],jump:false,hit:false,place:false,down:false,use:false,fly:false})
  }
  reset()
  function input(k,v){
    if(paused)return
    if(k==='move')state.move=v
    else if(k==='look'){
      p.yaw-=v[0]*.0032*sensitivity
      p.pitch=clamp(p.pitch-v[1]*.0032*sensitivity,-1.53,1.53)
    } else {
      const pressed=v&&!state[k]
      state[k]=v
      if(pressed)trigger(k)
    }
  }
  const binds={Space:'jump',KeyC:'down',KeyE:'use',KeyF:'fly'}
  on(window,'keydown',e=>{
    if(paused||e.target?.matches?.('input,textarea,[contenteditable=true]')||e.ctrlKey||e.metaKey||e.altKey)return
    if(binds[e.code]||['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()
    keys.add(e.code)
    if(binds[e.code])input(binds[e.code],true)
  })
  on(window,'keyup',e=>{
    keys.delete(e.code)
    if(binds[e.code])input(binds[e.code],false)
  })
  on(window,'blur',reset)
  // A dialog may open while the browser is still processing the lock request.
  on(document,'pointerlockchange',()=>{
    if(paused&&document.pointerLockElement===canvas)document.exitPointerLock()
  })
  on(canvas,'contextmenu',e=>e.preventDefault())
  on(canvas,'pointerdown',e=>{
    if(paused||e.pointerType==='touch')return
    if(document.pointerLockElement!==canvas&&canvas.requestPointerLock){
      try{canvas.requestPointerLock()?.catch(()=>{})}catch{}
    }
    if(e.button===0||e.button===2)input(e.button===0?'hit':'place',true)
  })
  on(window,'pointerup',e=>{
    if(e.pointerType==='touch')return
    if(e.button===0||e.button===2)input(e.button===0?'hit':'place',false)
  })
  on(window,'mousemove',e=>{
    if(document.pointerLockElement===canvas||e.target===canvas&&e.buttons)input('look',[e.movementX,e.movementY])
  })
  function pause(v){
    paused=!!v
    reset()
    if(paused&&document.pointerLockElement===canvas)document.exitPointerLock()
  }
  function update(){
    return {
      ...state,
      right:clamp(state.move[0]+keys.has('KeyD')-keys.has('KeyA'),-1,1),
      forward:clamp(state.move[1]+keys.has('KeyW')-keys.has('KeyS'),-1,1),
      yaw:keys.has('ArrowLeft')-keys.has('ArrowRight'),
      pitch:keys.has('ArrowUp')-keys.has('ArrowDown'),
      sprint:keys.has('ShiftLeft')||keys.has('ShiftRight')
    }
  }
  return {
    pause,input,update,setSensitivity:v=>{sensitivity=clamp(v,.1,4)},
    dispose(){pause(true);ac.abort()}
  }
}
