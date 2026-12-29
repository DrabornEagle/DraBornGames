let context,
  music,
  current = '',
  muted = localStorage.dbpMute === '1',
  volume = Number(localStorage.dbpVolume ?? 0.42)
export const quiet = () => muted
export const gain = () => volume
export const adjust = (n) => {
  volume = n
  localStorage.dbpVolume = n
  if (music) music.volume = n
}
export function sound(enabled) {
  muted = !enabled
  localStorage.dbpMute = muted ? '1' : '0'
  if (muted) music?.pause()
  else play(current || 'sky')
}
export function play(which = 'sky') {
  if (!context && window.AudioContext) context = new AudioContext()
  context?.resume().catch(() => {})
  if (current !== which) {
    music?.pause()
    current = which
    music = new Audio('./sound/' + which + '.mp3')
    music.loop = true
    music.volume = volume
  }
  if (!muted && music.paused) music.play().catch(() => {})
}
export function effect(type) {
  if (muted || !context) return
  const tones = {
    jump: [280, 590, 0.14],
    click: [600, 380, 0.07],
    gem: [880, 1600, 0.18],
    fall: [340, 68, 0.4],
    flag: [460, 1120, 0.32],
    spring: [180, 1550, 0.42],
    roar: [114, 27, 1.6],
    win: [530, 2070, 0.52]
  }
  const [a, b, t] = tones[type],
    o = context.createOscillator(),
    g = context.createGain(),
    now = context.currentTime
  o.type = type === 'roar' ? 'sawtooth' : 'sine'
  o.frequency.setValueAtTime(a, now)
  o.frequency.exponentialRampToValueAtTime(b, now + t)
  g.gain.setValueAtTime(0.001, now)
  g.gain.linearRampToValueAtTime((type === 'roar' ? 0.26 : 0.1) * Math.sqrt(volume) + 0.0001, now + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, now + t)
  o.connect(g).connect(context.destination)
  o.start(now)
  o.stop(now + t + 0.01)
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) music?.pause()
  else if (current) play(current)
})
window.addEventListener('pointerdown', () => play(), { once: true })
