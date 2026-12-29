let ctx
export let enabled = localStorage.getItem('dbr.sound') !== 'off'
const tracks = ['dawn', 'hunt'].map((n) => {
  const a = new Audio('./' + n + '.mp3')
  a.loop = true
  a.preload = 'none'
  a.volume = 0.45
  return a
})
let current = 0,
  started = false
export function begin() {
  if (!enabled) return
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    if (!started) {
      started = true
      tracks[current].play().catch(() => (started = false))
    }
  } catch {}
}
export function music(boss) {
  const i = boss ? 1 : 0
  if (i !== current) {
    tracks[current].pause()
    current = i
    tracks[current].currentTime = 0
    started = false
    begin()
  }
}
export function mute() {
  enabled = !enabled
  localStorage.setItem('dbr.sound', enabled ? 'on' : 'off')
  if (enabled) begin()
  else {
    tracks[current].pause()
    started = false
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    tracks[current].pause()
    started = false
  } else if (ctx) begin()
})
export function sfx(kind) {
  if (!enabled || !ctx) return
  const [hz, end, length] = {
    gem: [910, 1680, 0.16],
    key: [440, 1760, 0.26],
    jump: [268, 637, 0.15],
    death: [240, 47, 0.36],
    dash: [725, 89, 0.16],
    save: [496, 997, 0.27],
    finish: [350, 1390, 0.53],
    zone: [320, 896, 0.52],
  }[kind] || [478, 612, 0.065]
  const osc = ctx.createOscillator(),
    gain = ctx.createGain(),
    t = ctx.currentTime
  osc.frequency.setValueAtTime(hz, t)
  osc.frequency.exponentialRampToValueAtTime(end, t + length)
  osc.type = kind === 'death' ? 'sawtooth' : 'sine'
  gain.gain.setValueAtTime(0.001, t)
  gain.gain.linearRampToValueAtTime(0.085, t + 0.007)
  gain.gain.exponentialRampToValueAtTime(0.001, t + length)
  osc.connect(gain).connect(ctx.destination)
  osc.start()
  osc.stop(t + length + 0.01)
}
