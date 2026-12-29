export const apk =
  'https://github.com/DrabornEagle/DraBornRunner/releases/latest/download/DraBornRunner.apk'
export function download() {
  location.assign(apk)
}
export async function updater(toast, manual = false) {
  if (
    !import.meta.env.PROD ||
    !('serviceWorker' in navigator) ||
    location.hostname === 'appassets.androidplatform.net'
  ) {
    if (manual) toast('Güncellemeler açılışta denetlenir.')
    return
  }
  try {
    const reg = await navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
    await navigator.serviceWorker.ready
    const channel = new MessageChannel()
    channel.port1.onmessage = (e) => {
      if (e.data === 'ready') {
        if (document.querySelector('#game').hidden) location.reload()
        else toast('Güncelleme hazır. Sonraki açılışta yüklenecek.')
      } else if (manual)
        toast(e.data === 'ok' ? 'En güncel sürümdesin.' : 'Güncelleme sunucusuna ulaşılamadı.')
    }
    const worker = reg.active || navigator.serviceWorker.controller
    worker?.postMessage({ action: 'check' }, [channel.port2])
  } catch {
    if (manual) toast('Güncelleme bağlantısı kurulamadı.')
  }
}
