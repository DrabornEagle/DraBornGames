export function rng(seed = 5) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
}
export const clamp = (x,a,b) => Math.max(a,Math.min(b,x))
export const mix = (a,b,t) => a+(b-a)*t
export const smooth = v => v*v*(3-2*v)
export const dist = (a,b) => Math.hypot(a.x-b.x,a.z-b.z)
export function hash(x,z) {
  let h = Math.imul(x, 123456789) ^ Math.imul(z, 301117) ^ 137297
  h = Math.imul(h^(h>>>16),0x7feb352d)
  return ((h^(h>>>15))>>>0)/4294967296
}
export function noise(x,z,s) {
  x /= s
  z /= s
  const i=Math.floor(x),j=Math.floor(z),u=smooth(x-i),v=smooth(z-j)
  return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)
}
