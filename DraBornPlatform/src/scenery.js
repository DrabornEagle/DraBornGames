import * as T from 'three'
import { landmark } from './landmarks'
import { blocks, group, lighting, glow } from './models'
import { levels, offset, heightAt } from './levels'

const mat = (color, emissive = 0) => new T.MeshStandardMaterial({ color, emissive, roughness: 0.68 })
function mesh(p, geo, m, x, y, z) {
  const q = new T.Mesh(geo, m)
  q.position.set(x, y, z)
  p.add(q)
  return q
}
function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
const tint = (color, n) => new T.Color(color).multiplyScalar(n)
function tile(theme, top, rand) {
  const cn = document.createElement('canvas'),
    size = 512
  cn.width = cn.height = size
  const g = cn.getContext('2d')
  const base = new T.Color(top ? theme.grass : theme.soil)
  function rect(x, y, w, h, c) {
    g.fillStyle = '#' + c.getHexString()
    g.fillRect(x, y, w, h)
  }
  const patch = (x, y, w, h, color, lo = 0.8, hi = 1.12) =>
    rect(x, y, w, h, tint(color, lo + rand() * (hi - lo)))
  for (let x = 0; x < 32; x++)
    for (let y = 0; y < 32; y++) {
      const c = !top && y < 5 + Math.floor(rand() * 4) ? theme.grass : base
      patch(x * 16, y * 16, 16, 16, c, top ? 0.88 : 0.71, 1.11)
    }
  for (let i = 0; i < 1250; i++) {
    const x = Math.floor(rand() * 128) * 4,
      y = Math.floor(rand() * 128) * 4
    patch(x, y, rand() > 0.55 ? 8 : 4, 4, !top && y < 102 ? theme.grass : base, 0.71, 1.24)
  }
  if (top) {
    for (let i = 0; i < 82; i++) {
      const x = Math.floor(rand() * 64) * 8,
        y = Math.floor(rand() * 64) * 8
      patch(x, y, 8, 16, base, 0.5, 0.78)
      patch(x + 8, y + 8, 8, 8, base, 0.65, 0.86)
    }
    for (let i = 0; i < 4; i++) {
      g.save()
      g.translate(256, 256)
      g.rotate((i * Math.PI) / 2)
      g.translate(-256, -256)
      rect(0, 0, 512, 7, tint(base, 1.42))
      rect(0, 7, 512, 5, tint(base, 1.22))
      g.restore()
    }
  } else {
    for (let i = 0; i < 32; i++) {
      const x = i * 16,
        y = 84 + Math.floor(rand() * 4) * 16
      patch(x, 34, 16, y - 34, theme.grass, 0.68, 0.94)
      patch(x, y, 16, 12, base, 0.26, 0.53)
    }
    const grad = g.createLinearGradient(0, 0, 0, 512)
    grad.addColorStop(0, '#32285600')
    grad.addColorStop(0.78, '#28133f44')
    grad.addColorStop(1, '#1a0c3988')
    g.fillStyle = grad
    g.fillRect(0, 0, 512, 512)
  }
  const tex = new T.CanvasTexture(cn)
  tex.colorSpace = T.SRGBColorSpace
  tex.magFilter = T.NearestFilter
  tex.anisotropy = 4
  return new T.MeshStandardMaterial({ map: tex, roughness: 1 })
}
function backdrop(scene, theme, last, rand, index) {
  const sky = mesh(
    scene,
    new T.SphereGeometry(205, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { top: { value: new T.Color(theme.sky) }, base: { value: new T.Color(theme.fog) } },
      vertexShader:
        'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform vec3 top;uniform vec3 base;varying vec3 v;
  void main(){vec3 d=normalize(v);float a=clamp(.52+d.y*.74,0.,1.);
  vec3 c=mix(base,top,smoothstep(0.,.85,a));float s=max(0.,dot(d,normalize(vec3(-.56,.23,-1.))));
  c+=vec3(1.,.75,.36)*(pow(s,48.)*.27+pow(s,420.)*1.4);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`
    }),
    0,
    0,
    0
  )
  const b = blocks(scene),
    cloud = blocks(scene, false, false),
    propellers = []
  function tree(x, y, z, n) {
    const wood = index === 3 ? 0x848797 : 0x965136
    b(x, y + 1.36 * n, z, 0.65 * n, 2.8 * n, 0.65 * n, wood)
    for (let i = 0; i < 7; i++) {
      const a = i * 1.047
      b(
        x + Math.cos(a) * 1.09 * n,
        y + (2.5 + rand() * 0.97) * n,
        z + Math.sin(a) * 1.09 * n,
        n * 2,
        n * 1.7,
        n * 2,
        tint(theme.leaf, 0.65 + rand() * 0.48)
      )
    }
    b(x, y + 4.1 * n, z, 2.44 * n, 1.38 * n, 2.52 * n, tint(theme.leaf, 1.25))
    b(x + 0.48 * n, y + 4.94 * n, z, 1.46 * n, 0.53 * n, 1.53 * n, tint(theme.leaf, 1.1))
    if (index === 3) b(x + 0.48 * n, y + 5.21 * n, z, 1.49 * n, 0.1 * n, 1.55 * n, 0xffffff)
  }
  for (let i = 0; i < 43; i++) {
    const si = i % 2 === 0 ? 1 : -1,
      x = si * (13 + rand() * 28),
      z = 18 - rand() * (last + 72),
      y = rand() * 18 - 13,
      w = 4 + rand() * 8
    b(x, y - 1.75, z, w, 3.22, w * 0.8, theme.soil)
    b(x, y - 0.24, z, w + 0.1, 0.58, w * 0.8 + 0.1, theme.grass)
    for (let j = 0; j < 14; j++) {
      const dx = (rand() - 0.5) * w * 0.76,
        dz = (rand() - 0.5) * w * 0.56
      b(x + dx, y - 3.4, z + dz, 0.24 * w, rand() * 8 + 1, 0.24 * w, tint(theme.soil, rand() * 0.65 + 0.36))
    }
    for (let j = 0; j < 8; j++)
      b(x + (rand() - 0.5) * w, y - 0.58, z + w * 0.4, 0.68, rand() + 0.25, 0.33, theme.grass)
    if (index && i % 3 !== 0) landmark(b, theme, index, x, y, z, i)
    else if (i % 3 !== 2) tree(x, y, z, 0.65 + rand() * 0.95)
    if (i % 3 === 0 && ![8, 9, 10].includes(index)) {
      const c = index === 4 ? 0xff7a25 : 0x27c8f7
      b(x - 1, y - 13, z + w * 0.4 + 0.29, 1.83, 26.45, 1.04, c)
      b(x - 0.84, y - 10, z + w * 0.4 + 0.81, 0.285, 20, 0.12, tint(c, 1.4))
      b(x - 1.61, y - 12, z + w * 0.4 + 0.83, 0.16, 24, 0.1, 0xacffff)
    }
    if (index === 0 && i % 4 === 2) {
      b(x, y + 2.27, z, 2.8, 4.55, 2.77, 0xffe1b1)
      b(x, y + 1, z + 1.42, 0.95, 2.2, 0.14, 0x69505c)
      for (let j = 0; j < 4; j++)
        b(x, y + 4.72 + j * 0.52, z, 3.82 - j * 0.91, 0.58, 3.82 - j * 0.91, theme.accent)
      const wheel = group(scene, x, y + 3.7, z + 1.91),
        fan = blocks(wheel)
      for (let k = 0; k < 4; k++) {
        const a = (Math.PI * k) / 2
        fan(1.9 * Math.cos(a), 1.9 * Math.sin(a), 0, 3.85, 0.23, 0.21, 0x7e3a29, a)
        fan(2.45 * Math.cos(a), 2.45 * Math.sin(a), 0.12, 2.51, 0.78, 0.09, 0xfff1d4, a)
      }
      fan(0, 0, 0.25, 0.6, 0.6, 0.44, theme.accent)
      fan.bake(false)
      propellers.push(wheel)
    }
  }
  for (let i = 0; i < 92; i++) {
    const x = (rand() - 0.5) * 150,
      z = 40 - rand() * (last + 136),
      y = rand() < 0.35 ? 16 + rand() * 17 : -16 - rand() * 15,
      w = 3 + rand() * 9
    for (let j = 0; j < 6; j++)
      cloud(
        x + (rand() - 0.5) * w * 2,
        y + rand() * w * 0.38,
        z + rand() * w * 0.6,
        w * 0.86,
        rand() * w * 0.44 + 0.94,
        w * 0.65,
        j % 3 === 0 ? 0xe3f6ff : 0xf7fcff
      )
  }
  for (let i = 0; i < (index < 2 ? 9 : 0); i++) {
    const x = (i % 2 ? 1 : -1) * (11 + rand() * 17),
      y = 9 + rand() * 10,
      z = -rand() * (last + 45)
    const red = [0xfa4332, 0xffab28, 0xf7418d][i % 3]
    for (let j = -3; j <= 3; j++) {
      const r = 4.24 - Math.pow(Math.abs(j) / 3, 2) * 2.13
      b(x, y + j * 0.68, z, r, 0.71, r, red)
      b(x, y + j * 0.68, z, r * 0.26, 0.71, r + 0.07, 0xffe8b2)
      b(x, y + j * 0.68, z, r + 0.07, 0.71, r * 0.26, 0xffe8b2)
    }
    b(x, y - 4.04, z, 1.64, 1.02, 1.65, 0x914431)
    for (const d of [-1, 1]) b(x + d * 0.68, y - 3, z, 0.096, 1.29, 0.096, 0x584059)
  }
  const islands = b.bake(false)
  const clouds = cloud.bake(false)
  const stars = blocks(scene, false, false)
  for (let i = 0; i < 630; i++)
    stars((rand() - 0.5) * 148, rand() * 59 - 9, 25 - rand() * (last + 105), 0.091, 0.09, 0.092, 0xffe9cf)
  const points = stars.bake(false)
  points.visible = false
  return { sky, clouds, islands, points, propellers }
}

function portal(p) {
  const q = group(p, 0, 1.88, -0.81)
  const arch = blocks(q, true)
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8
    arch(
      Math.cos(a) * 2.1,
      Math.sin(a) * 2.1,
      0,
      0.86,
      0.46,
      0.81,
      i % 2 ? 0xffbf2e : 0xffe37a,
      a + Math.PI / 2
    )
    if (i % 4 === 0) arch(Math.cos(a) * 2.11, Math.sin(a) * 2.11, 0.45, 0.35, 0.35, 0.14, 0x14dafa, 0.79)
  }
  arch.bake()
  mesh(q, new T.TorusGeometry(1.84, 0.076, 8, 48), new T.MeshBasicMaterial({ color: 0xa9ffff }), 0, 0, 0)
  const gate = mesh(
    q,
    new T.CircleGeometry(1.822, 48),
    new T.MeshBasicMaterial({ color: 0x0af2ff, transparent: true, opacity: 0.55, side: T.DoubleSide }),
    0,
    0,
    0
  )
  for (let i = 0; i < 7; i++)
    mesh(
      gate,
      new T.TorusGeometry(0.58 + 0.159 * i, 0.032, 6, 36, Math.PI * 0.88),
      new T.MeshBasicMaterial({ color: 0xd3ffff }),
      0,
      0,
      0.07
    ).rotation.z = i * 0.61
  return gate
}
export function scenery(scene, index, path, high) {
  const theme = levels[index],
    rand = random(index + 13),
    last = path.at(-1).s
  const lights = lighting(scene),
    { sun, hemi, rim } = lights
  if (high) {
    sun.castShadow = true
    Object.assign(sun.shadow.camera, { left: -14, right: 14, bottom: -19, top: 19, near: 0.1, far: 68 })
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.normalBias = 0.035
    sun.shadow.bias = -0.0003
  }
  scene.fog = new T.Fog(theme.fog, 24, 98)
  const { sky, clouds, islands, points, propellers } = backdrop(scene, theme, last, rand, index)
  const skyColor = new T.Color(theme.sky),
    fogColor = new T.Color(theme.fog),
    nightColor = new T.Color(theme.night ?? 0x0b083b),
    nightFog = new T.Color(theme.mist ?? (index === 4 ? 0x9e193a : 0x453392))
  const top = tile(theme, true, rand),
    side = tile(theme, false, rand),
    bottom = mat(0x593f53)
  const base = new T.BoxGeometry(1, 1, 1),
    surface = new T.MeshStandardMaterial({ color: 0x87eaff, metalness: 0.16, roughness: 0.18 })
  let gate
  const gemGeometry = new T.OctahedronGeometry(0.46),
    gemMaterial = new T.MeshStandardMaterial({
      color: 0xd238fc,
      emissive: 0x7205ac,
      roughness: 0.14,
      flatShading: true
    })
  for (const p of path) {
    const g = (p.node = group(scene, p.x, p.y, -p.s)),
      decor = blocks(g),
      w = p.w,
      d = p.d
    const block = mesh(g, base, [side, side, p.type === 'i' ? surface : top, bottom, side, side], 0, -1.18, 0)
    block.scale.set(w, 2.36, d)
    block.receiveShadow = true
    block.castShadow = true
    for (let j = 0; j < 13; j++) {
      const col = rand() < 0.57 ? theme.soil : 0x6a5867
      decor(
        (rand() - 0.5) * w * 0.71,
        -2.33,
        (rand() - 0.5) * d * 0.7,
        0.98,
        rand() * 3.2 + 1,
        0.97,
        tint(col, rand() * 0.5 + 0.48)
      )
    }
    for (let j = 0; j < 11; j++) {
      const x = (rand() - 0.5) * w * 0.92
      decor(
        x,
        -0.345,
        d / 2,
        0.23 + rand() * 0.19,
        0.4 + rand() * 0.54,
        0.12,
        tint(theme.grass, 0.54 + rand() * 0.52)
      )
      if (j % 4 === 1) decor(x, -1.63, d / 2, 0.165, 1.92 + rand() * 1.32, 0.07, tint(theme.leaf, 0.77))
    }
    if ('ncf'.includes(p.type)) {
      for (let j = 0; j < 26; j++) {
        const x = (j % 2 ? 1 : -1) * (w / 2 - rand() * 0.46),
          z = (rand() - 0.5) * d * 0.94
        decor(
          x,
          0.05,
          z,
          0.074,
          0.19 + rand() * 0.22,
          0.093,
          tint(theme.leaf, 0.7 + rand() * 0.59),
          rand() - 0.5
        )
        if (j % 4 === 0) {
          const c = [0xffffff, theme.accent, 0xff5181, 0xffec43][Math.floor(rand() * 4)]
          decor(x, 0.29, z, 0.24, 0.124, 0.23, c)
          decor(x, 0.363, z, 0.112, 0.058, 0.107, 0xffcc41)
        }
      }
    }
    if (p.type === 'c') {
      decor(-2.01, 1.44, 0, 0.117, 2.95, 0.117, 0xf5d798)
      decor(-2.01, 2.97, 0, 0.26, 0.26, 0.26, 0xffbd27)
      decor(-1.396, 2.38, 0, 1.13, 0.75, 0.11, 0xff4361)
      decor(-1.396, 2.39, 0.065, 0.377, 0.377, 0.054, 0xffffff, Math.PI / 4)
      decor(0, 0.01, 0, w, 0.022, 0.34, 0xffdf3c)
    }
    if (!p.i || 'mbrivqjzk'.includes(p.type)) {
      const c =
        {
          m: 0x19f1fb,
          b: 0x0ebdfe,
          r: 0xf77126,
          i: 0xf2ffff,
          v: 0xffc226,
          q: 0xe38b32,
          j: 0xff2688,
          z: 0x24ff90,
          k: 0xffca0b
        }[p.type] || 0xffc513
      if (p.i) {
        decor(0, 0.015, 0, w - 0.19, 0.048, d - 0.2, c)
        decor(0, 0.04, 0, w - 0.42, 0.05, d - 0.46, tint(c, 0.71))
        decor(0, -0.71, 0, w + 0.08, 0.2, d + 0.08, c)
      }
      for (let j = 0; j < 2; j++)
        for (const sign of [-1, 1])
          decor(
            sign * 0.409,
            0.086,
            0.18 + j * 0.61 - 0.69,
            1,
            0.047,
            0.259,
            p.i ? 0xffffff : c,
            0,
            -sign * 0.55
          )
    }
    if (p.type === 'v') {
      for (const d of [-1, 1]) {
        decor(d * 1.66, 0.54, 0, 0.12, 1.13, 0.12, 0x432344)
        decor(d * 1.66, 1.12, 0, 0.36, 0.54, 0.36, 0xff6031)
        for (const y of [0.82, 1.42]) decor(d * 1.66, y, 0, 0.42, 0.08, 0.42, 0x52264d)
        decor(d * 1.66, 1.12, 0.19, 0.21, 0.36, 0.047, 0xffea63)
      }
    }
    if (p.type === 'q' || p.type === 'j' || p.type === 'k') {
      const ring = mesh(
        g,
        new T.TorusGeometry(1.18, 0.075, 5, p.type === 'k' ? 6 : 24),
        new T.MeshBasicMaterial({ color: p.type === 'j' ? 0xffdfef : 0xfff591 }),
        0,
        0.119,
        0
      )
      ring.rotation.x = -Math.PI / 2
      if (p.type === 'k') {
        p.shield = mesh(g, new T.IcosahedronGeometry(0.44), mat(0x5bfff9, 0x169bbf), 0, 1.16, 0)
        glow(p.shield, 0x70ffff, 0, 0, 0, 2, 0.6)
      }
      if (p.type === 'q')
        for (let i = 0; i < 15; i++)
          decor(Math.sin(i * 3) * 1.57, 0.126, Math.cos(i * 3) * 1.51, 0.17, 0.09, 0.13, 0xffcc70)
      if (p.type === 'j')
        for (const d of [-1, 1])
          for (const x of [-1, 1]) decor(d * 1.4, 0.1, x * 1.48, 0.47, 0.23, 0.47, 0xff82d9)
    }
    if (p.type === 'z')
      for (const d of [-1, 1]) {
        decor(d * 1.5, 0.096, 0, 0.135, 0.093, p.d, 0x92ffff)
        decor(d * 1.5, -0.35, p.d / 2, 0.288, 0.486, 0.39, 0x184e8f)
      }
    if (p.type === 'h') {
      p.rotor = group(g, 0, 0.29, 0)
      const q = blocks(p.rotor, true)
      q(0, 0, 0, w, 0.2, 0.265, 0xff261d)
      for (let a = -2; a <= 2; a++) q(a, 0, 0, 0.295, 0.29, 0.3, 0xffb721)
      q.bake()
    }
    if (p.gem) {
      p.crystal = mesh(g, gemGeometry, gemMaterial, 0, 1.21, 0)
      p.crystal.scale.y = 1.39
      glow(p.crystal, 0xf15cff, 0, 0, 0, 2.25, 0.55)
      const shine = blocks(p.crystal, false, false)
      shine(0.135, 0.167, 0.174, 0.087, 0.1, 0.079, 0xfffaff, 0.62)
      shine(0.407, 0.342, 0.0, 0.041, 0.16, 0.061, 0xfffaff)
      shine(0.407, 0.342, 0.0, 0.158, 0.041, 0.061, 0xfffaff)
      shine.bake(false)
    }
    if (p.type === 'f') {
      gate = portal(g)
      glow(g, 0x36efff, 0, 1.93, -0.67, 6, 0.43)
    }
    decor.bake()
  }
  function animate(time, camera, night, s) {
    sky.position.copy(camera.position)
    sky.material.uniforms.top.value.copy(skyColor).lerp(nightColor, night)
    const fog = scene.fog.color.copy(fogColor).lerp(nightFog, night)
    sky.material.uniforms.base.value.copy(fog)
    clouds.material.color.set(0xffffff).lerp(nightFog, night * 0.81)
    islands.material.color.set(0xffffff).lerp(nightFog, night * 0.45)
    points.visible = night > 0.24 || index === 5 || index === 10
    hemi.intensity = 1.91 - night * 0.61
    sun.intensity = 2.28 - night * 1.07
    rim.intensity = 1.29 + night * 0.4
    sun.position.set(-12, 22, 6 - s)
    sun.target.position.set(0, 0, -s - 8)
    for (const wheel of propellers) wheel.rotation.z = time * 0.58
    gate.rotation.z = -time * 1.7
    for (const p of path) {
      p.node.position.x = p.x + offset(p, time)
      p.node.position.y = heightAt(p, time) - Math.min(18, (p.fallen || 0) ** 2 * 17)
      p.node.rotation.z = p.crack ? Math.sin(p.crack * 61) * 0.043 : 0
      p.node.visible = p.fallen < 1 || !p.fallen
      if (p.shield) {
        p.shield.visible = !p.spent
        p.shield.rotation.y = time * 2.3
      }
      if (p.rotor) p.rotor.rotation.y = time * 2.4
      if (p.crystal) {
        p.crystal.visible = !p.picked
        p.crystal.rotation.y = time * 2.1
        p.crystal.position.y = 1.29 + Math.sin(time * 3 + p.i) * 0.16
      }
    }
  }
  return { animate }
}
