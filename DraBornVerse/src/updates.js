import { $, modal, btn } from './ui.js'
const android = location.hostname === 'appassets.androidplatform.net'
const installed = import.meta.env.PROD ? __BUILD_ID__ : null
async function latest(signal) {
  const r = await fetch(
    (android ? 'https://raw.githubusercontent.com/DrabornEagle/DraBornGames/main/DraBornVerse/dist/' : './') + 'client.json?m=' +
      Math.floor(Date.now() / 60000),
    { cache: 'no-store', signal },
  )
  if (!r.ok) throw Error()
  const data = await r.json()
  if (!/^[a-f0-9]{40}$/.test(data.build) || !data.files?.['index.html']) throw Error()
  return data
}
async function download(signal) {
  if (android) {
    const r = await fetch('./check-update', { signal, cache: 'no-store' })
    if (r.status === 404) return 'legacy'
    if (!r.ok) throw Error()
    return r.text()
  }
  if (!navigator.serviceWorker?.controller) throw Error()
  const channel = new MessageChannel()
  return new Promise((resolve, reject) => {
    signal.addEventListener(
      'abort',
      () => {
        channel.port1.close()
        reject(Error())
      },
      { once: true },
    )
    channel.port1.onmessage = (e) => {
      channel.port1.close()
      if (e.data === 'ready') resolve('reload')
      else reject(Error())
    }
    navigator.serviceWorker.controller.postMessage('manual', [channel.port2])
  })
}
export async function checkUpdates() {
  modal(
    'Güncellemeler',
    '<div class="stack"><div id="patch" role="status">Oyun sürümü denetleniyor…</div><div class="loading"></div></div>',
    { tag: 'DraBornVerse • v0.1.1' },
  )
  const el = $('#patch')
  function result(title, detail, action) {
    if (el.isConnected)
      modal(title, '<p>' + detail + '</p><div class="stack">' + action + '</div>', {
        tag: 'DraBornVerse • v0.1.1',
      })
  }
  try {
    const signal = AbortSignal.timeout(60000)
    const data = await latest(signal)
    if (!el.isConnected) return
    if (!installed)
      return result(
        'Geliştirme sürümü',
        'Güncelleme bağlantısı doğrulandı. Güncellemeler yayımlanmış istemcide uygulanır.',
        btn('close', 'Tamam'),
      )
    if (data.build === installed)
      return result(
        'Oyun güncel',
        'En yeni oyun dosyaları bu cihazda yüklü.',
        btn('close', 'Tamam', 'check', 'gilded'),
      )
    el.textContent = 'Yeni sürüm bulundu. Dosyalar doğrulanıyor…'
    const status = await download(signal)
    if (status === 'reload')
      result(
        'Güncelleme hazır',
        'Yeni sürüme geçmek için oyunu yenile.',
        btn('reload', 'Şimdi yenile', 'refresh-cw', 'gilded'),
      )
    else if (status === 'ready')
      result('Güncelleme hazır', 'Dosyalar doğrulandı. Oyunu kapatıp yeniden aç.', btn('close', 'Tamam'))
    else if (status === 'legacy')
      result(
        'Yeni sürüm mevcut',
        'Uygulamayı kapatıp yeniden açarak indirmeyi başlat. Yeni Android paketini GitHub’dan da kurabilirsin.',
        btn('download', 'Android sürümünü indir', 'download'),
      )
    else throw Error()
  } catch {
    result(
      'Denetleme tamamlanamadı',
      'Bağlantı kurulamadı veya dosyalar henüz eşleşmiyor. Mevcut sürümü kullanmaya devam edebilirsin.',
      btn('update', 'Yeniden dene', 'refresh-cw', 'gilded'),
    )
  }
}
