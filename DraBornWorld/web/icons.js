const list = {
  group:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1c0-7 14-7 14 0v1zM16 5a3 3 0 0 1 0 6m2 3q5 1 4 6h-3"/>',
  person: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2c0-7 16-7 16 0v2Z"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  guide: '<path d="M3 4q4-2 9 1 5-3 9-1v15q-5-2-9 1-5-3-9-1zM12 5v15"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  full: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  sound: '<path d="M3 9h4l5-5v16l-5-5H3zM16 8q3 4 0 8m3-11q6 7 0 14"/>',
  mute: '<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
  settings:
    '<path d="m10 2 4 .1.7 2.5 2 .9 2.3-1.1 2.3 3.2-1.5 2.1.3 2.4 2 1.6-1.4 3.8-2.6-.1-1.7 1.6-.2 2.5-4 .7-1.2-2.3-2.4-.7-2.1 1.4-3-2.7.9-2.4-.6-2.2-2.2-1.3 1-4 2.6-.3L7 6.1l-.1-2.5z"/><circle cx="12" cy="12" r="3.4"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  jump: '<path d="M12 21V4M4 12l8-8 8 8"/>',
  down: '<path d="M12 3v17M4 12l8 8 8-8"/>',
  dig: '<path d="M4 20 16 8m-8-5q13 0 13 13l-6-6zM3 19l2 2"/>',
  put: '<path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10"/>',
  bag: '<rect x="4" y="6" width="16" height="15" rx="4"/><path d="M9 6V3h6v3M8 21v-7h8v7M9 10h6"/>',
  chat: '<path d="M3 4h18v13H9l-6 4zM8 9h8m-8 4h5"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  sword: '<path d="M6 13l5 5M8 15l-5 6M9 10 18 2h4l-1 5-8 8z"/>',
  map: '<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16H3V3h12v1"/>',
}
export function svg(k) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">' +
    list[k] +
    '</svg>'
  )
}
