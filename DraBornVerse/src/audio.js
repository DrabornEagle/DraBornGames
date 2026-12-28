import { settings } from './ui.js'
let audio,
  track = 'dawn',
  ctx,
  unlocked = false
export function music(k = track) {
  track = k
  if (!settings.sound || !unlocked) {
    audio?.pause()
    return
  }
  if (audio?.dataset.track !== k) {
    let old = audio
    audio = new Audio(import.meta.env.BASE_URL + 'audio/' + k + '.mp3')
    audio.loop = true
    audio.dataset.track = k
    audio.volume = 0
    const current = audio
    const handle = setInterval(() => {
      if (old) {
        old.volume = Math.max(0, old.volume - 0.04)
        if (!old.volume) old.pause()
      }
      if (current === audio) current.volume = Math.min(settings.volume, current.volume + 0.025)
      if ((!old || !old.volume) && (current !== audio || current.volume >= settings.volume))
        clearInterval(handle)
    }, 45)
  } else audio.volume = settings.volume
  audio.play().catch(() => {})
}
export function unlock() {
  unlocked = true
  if (window.AudioContext) {
    ctx ??= new AudioContext()
    ctx.resume().catch(() => {})
  }
  music()
}
export function effect(kind) {
  if (!ctx || !settings.sound) return
  const t = ctx.currentTime,
    hit = kind === 'hit' || kind === 'mine',
    length = hit ? 0.2 : kind === 'swing' ? 0.27 : 0.1
  const b = ctx.createBuffer(1, ctx.sampleRate * length, ctx.sampleRate),
    data = b.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const source = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    gain = ctx.createGain()
  source.buffer = b
  source.connect(filter).connect(gain).connect(ctx.destination)
  filter.type = kind === 'swing' ? 'bandpass' : 'lowpass'
  filter.frequency.value = hit ? 2500 : kind === 'swing' ? 240 : 900
  filter.frequency.exponentialRampToValueAtTime(kind === 'swing' ? 2100 : 65, t + length)
  gain.gain.setValueAtTime(0.001, t)
  gain.gain.linearRampToValueAtTime(
    (hit ? 0.99 : 0.34) * settings.volume,
    t + (kind === 'swing' ? 0.105 : 0.008),
  )
  gain.gain.exponentialRampToValueAtTime(0.001, t + length)
  source.start()
  if (hit) navigator.vibrate?.(26)
}
document.addEventListener('visibilitychange', () => (document.hidden ? audio?.pause() : music()))
