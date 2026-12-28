import {
  createIcons,
  Swords,
  Sword,
  Pickaxe,
  BowArrow,
  WandSparkles,
  Axe,
  Box,
  Backpack,
  Menu,
  ChevronRight,
  ChevronDown,
  Volume2,
  VolumeX,
  Settings,
  ShieldUser,
  UsersRound,
  Download,
  UserRound,
  LogIn,
  LogOut,
  ScrollText,
  Map,
  Hammer,
  ArrowUp,
  ArrowDown,
  Feather,
  X,
  Globe,
  WifiOff,
  Leaf,
  Sparkles,
  Layers,
  BrickWall,
  Lamp,
  Soup,
  HeartPulse,
  Orbit,
  UserPlus,
  Play,
  RefreshCw,
  Camera,
  House,
  Skull,
  Mountain,
  ArrowLeft,
  Check,
  Copy,
  Gamepad2,
  Sun,
  Moon,
  Compass,
  Plus,
  Minus,
  LocateFixed,
  BookOpen,
  Shield,
  CloudRain,
  Flame,
  Crosshair,
  Package,
  Apple,
  Footprints,
  Crown,
  Pause,
  MapPin,
} from 'lucide'
import { classes } from './content.js'
const icons = {
  Swords,
  Sword,
  Pickaxe,
  Bow: BowArrow,
  WandSparkles,
  Axe,
  Box,
  Backpack,
  Menu,
  ChevronRight,
  ChevronDown,
  Volume2,
  VolumeX,
  Settings,
  ShieldUser,
  UsersRound,
  Download,
  UserRound,
  LogIn,
  LogOut,
  ScrollText,
  Map,
  Hammer,
  ArrowUp,
  ArrowDown,
  Feather,
  X,
  Globe,
  WifiOff,
  Leaf,
  Sparkles,
  Layers,
  BrickWall,
  Lamp,
  Soup,
  HeartPulse,
  Orbit,
  UserPlus,
  Play,
  RefreshCw,
  Camera,
  House,
  Skull,
  Mountain,
  ArrowLeft,
  Check,
  Copy,
  Gamepad2,
  Sun,
  Moon,
  Compass,
  Plus,
  Minus,
  LocateFixed,
  BookOpen,
  Shield,
  CloudRain,
  Flame,
  Crosshair,
  Package,
  Apple,
  Footprints,
  Crown,
  Pause,
  MapPin,
}
export const $ = (q) => document.querySelector(q)
export const icon = (k) => '<i data-lucide="' + k + '"></i>'
export const drawIcons = (root = document) => createIcons({ icons, root })
export const load = (k, f) => {
  try {
    return JSON.parse(localStorage.getItem('dv:' + k)) ?? f
  } catch {
    return f
  }
}
export function save(k, v) {
  try {
    localStorage.setItem('dv:' + k, JSON.stringify(v))
  } catch {
    toast('Cihazda kayıt alanı yetersiz.')
  }
}
export const mobile = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0
export const settings = load('settings', {
  sound: true,
  volume: 0.35,
  look: 1,
  quality: mobile ? 0 : 1,
  type: 0,
  third: false,
  auto: true,
})
if (!Number.isFinite(settings.fov)) settings.fov = 69
export function remember() {
  save('settings', settings)
}
export function face(i = 0) {
  const c = classes[i],
    col = (n) => '#' + n.toString(16).padStart(6, '0')
  return `<svg class="face" viewBox="0 0 32 32" shape-rendering="crispEdges"><rect width="32" height="32" fill="#214355"/><path fill="${col(c.steel)}" d="M0 32v-5l9-4h14l9 4v5z"/><path fill="#ebb25e" d="M0 27h7v2H0zm25 0h7v2h-7"/><path fill="${col(c.skin)}" d="M7 8h18v16H7z"/><path fill="${col(c.hair)}" d="M4 19V8h3V5h6V2h7v2h6v4h2v11h-4v-6h-3v-3h-3v3h-7v-2H9v8z"/><path fill="#271d31" d="M9 14h5v2H9zm9 0h5v2h-5z"/><path fill="#fff" d="M9 16h5v3H9zm9 0h5v3h-5z"/><path fill="#192130" d="M12 16h2v3h-2zm6 0h2v3h-2z"/><path fill="${col(c.cloth)}" d="M5 21h9v2h7v-2h6v5l-8 2v4h-6v-4l-8-2z"/><path fill="#07132244" d="M16 2h4v2h6v4h2v11h-3v10h-9z"/></svg>`
}
let timer
export function toast(text, d = 2800) {
  $('#toast').textContent = text
  $('#toast').classList.add('show')
  clearTimeout(timer)
  timer = setTimeout(() => $('#toast').classList.remove('show'), d)
}
export const pane = $('#dialog')
let dispose
export function cleanup(fn) {
  dispose = fn
}
export function close() {
  dispose?.()
  dispose = null
  $('#overlay').hidden = true
  pane.innerHTML = ''
}
export function modal(title, body, { tag = 'DraBornVerse', wide = false, lock = false } = {}) {
  close()
  if (document.pointerLockElement) document.exitPointerLock()
  pane.className = wide ? 'wide' : ''
  pane.innerHTML =
    (lock ? '' : '<button aria-label="Kapat" data-act="close" class="close">' + icon('x') + '</button>') +
    '<div class="tag">' +
    tag +
    '</div><h2>' +
    title +
    '</h2>' +
    body
  pane.dataset.lock = lock ? '1' : ''
  $('#overlay').hidden = false
  pane.scrollTop = 0
  drawIcons(pane)
}
export const choice = (act, ic, name, desc = '', sel = false) =>
  `<button class="choice ${sel ? 'sel' : ''}" data-act="${act}">${icon(ic)}<span>${name}${desc ? '<small>' + desc + '</small>' : ''}</span>${icon(sel ? 'check' : 'chevron-right')}</button>`
export const btn = (act, title, ic = '', cl = 'ghost') =>
  `<button class="${cl}" data-act="${act}">${ic ? icon(ic) : ''}${title}</button>`
