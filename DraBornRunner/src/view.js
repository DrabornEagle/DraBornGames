import * as T from 'three'
import { Sculpt, character, terrain, boss, group, release, rng, landscape, darkStyle } from './art.js'
import { clamp, near } from './physics.js'
const vec = (...p) => new T.Vector3(...p)
const lerp = (a, b, f) => a + (b - a) * f
const day = new T.Color(0xaddafb),
  night = new T.Color(0x352e78)
const makeRenderer = (high) => {
  const renderer = new T.WebGLRenderer({
    antialias: high,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.shadowMap.enabled = high
  renderer.shadowMap.type = T.PCFSoftShadowMap
  return renderer
}
function lighting(scene) {
  const hemi = new T.HemisphereLight(0xfff8f4, 0xa0a4ee, 1.97)
  const sun = new T.DirectionalLight(0xffedce, 2.65)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 11, bottom: -11, near: 0.2, far: 48 })
  sun.shadow.normalBias = 0.036
  sun.shadow.bias = -0.00025
  const rim = new T.DirectionalLight(0xffb68e, 1.19)
  rim.position.set(-4, 2, -6)
  scene.add(hemi, sun, sun.target, rim)
  sun.position.set(6, 11, 4)
  return { hemi, sun, rim }
}
export function portrait(host, id) {
  const renderer = makeRenderer(true),
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.01, 20)
  host.appendChild(renderer.domElement)
  const hero = character(id)
  scene.add(hero)
  lighting(scene)
  camera.position.set(0, 1.21, 4.83)
  camera.lookAt(0, 1.1, 0)
  let raf,
    last = 0,
    rotation = 0,
    start
  host.onpointerdown = (e) => {
    start = e.clientX
    host.setPointerCapture(e.pointerId)
  }
  host.onpointermove = (e) => {
    if (start != null) {
      rotation += (e.clientX - start) * 0.016
      start = e.clientX
    }
  }
  host.onpointerup = host.onpointercancel = () => (start = null)
  function frame(now) {
    raf = requestAnimationFrame(frame)
    if (now - last < 32) return
    last = now
    const t = now / 1000
    if (camera.aspect !== host.clientWidth / host.clientHeight) {
      renderer.setPixelRatio(Math.min(2, devicePixelRatio))
      renderer.setSize(host.clientWidth, host.clientHeight)
      camera.aspect = host.clientWidth / host.clientHeight
      camera.updateProjectionMatrix()
    }
    hero.rotation.y = rotation + Math.sin(t * 0.96) * 0.48
    hero.animate(t, 0)
    renderer.render(scene, camera)
  }
  frame(0)
  return () => {
    cancelAnimationFrame(raf)
    release(scene)
    renderer.dispose()
    renderer.forceContextLoss()
  }
}
const skyVS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}'
const skyFS = `
varying vec2 vUv;
uniform sampler2D sky;
uniform float night, sunset, px, ratio;
float star(vec2 p){return fract(sin(dot(p,vec2(51.7,124.3)))*12451.28);}
void main(){
 vec2 uv=vUv;
 if(px>1.)uv=floor(uv*vec2(px*ratio,px))/vec2(px*ratio,px);
 uv.x=(uv.x-.5)*min(ratio/1.777,1.)+.5;
 vec3 c=texture2D(sky,uv).rgb;
 vec3 orange=mix(vec3(.16,.05,.24),vec3(1.,.26,.075),smoothstep(.1,.55,uv.y));
 orange=mix(orange,vec3(.07,.02,.24),smoothstep(.51,.96,uv.y));
 c=mix(c,c*orange+.34*orange,sunset);
 float b=star(floor(uv*360.));
 vec3 purple=vec3(.028,.01,.093)+vec3(.048,.029,.112)*(1.-uv.y);
 c=mix(c,c*vec3(.097,.056,.19)+purple+step(.998,b)*.68,night);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`
export class View {
  constructor(el, high) {
    this.el = el
    this.high = high
    this.renderer = makeRenderer(high)
    el.appendChild(this.renderer.domElement)
    this.camera = new T.PerspectiveCamera(48, 1, 0.1, 260)
    this.ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 260)
    this.focus = vec()
    this.eye = vec()
    this.sky = new T.TextureLoader().load('./islands.png')
    this.sky.colorSpace = T.SRGBColorSpace
    this.sky.minFilter = T.LinearFilter
    this.skyMat = new T.ShaderMaterial({
      uniforms: {
        sky: { value: this.sky },
        night: { value: 0 },
        sunset: { value: 0 },
        ratio: { value: 1 },
        px: { value: 0 },
      },
      vertexShader: skyVS,
      fragmentShader: skyFS,
      depthTest: false,
      depthWrite: false,
    })
    this.skyQuad = new T.Mesh(new T.PlaneGeometry(2, 2), this.skyMat)
    this.skyQuad.renderOrder = -5
    this.skyQuad.frustumCulled = false
    this.extras = new Map()
  }
  clear() {
    if (!this.scene) return
    this.skyQuad.removeFromParent()
    this.sun.shadow.dispose()
    release(this.scene)
    this.extras.clear()
    document.querySelector('#labels').replaceChildren()
    this.scene = null
  }
  dispose() {
    this.clear()
    this.sky.dispose()
    this.skyQuad.geometry.dispose()
    this.skyMat.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    this.renderer.domElement.remove()
  }
  load(run, characterId) {
    this.clear()
    const scene = (this.scene = new T.Scene())
    this.run = run
    this.overhead = false
    this.id = characterId
    const w = run.w
    scene.add(this.skyQuad)
    scene.fog = new T.FogExp2(day, 0.024)
    Object.assign(this, lighting(scene))
    this.actor = group(scene)
    this.skin = ''
    this.hero = null
    this.chase = w.boss ? boss(w.boss) : null
    if (this.chase) scene.add(this.chase)
    for (const [i, t] of w.tiles.entries()) t.obj = terrain(t, i, scene)
    if (w.exit && w.zones.at(-1)[1] !== 'rear') w.exit.obj.rotation.y = -0.92
    this.isles = group(scene)
    landscape(w, this.isles)
    this.items = w.items.map((i) => {
      const s = new Sculpt().add('gem', i.key ? 0xffac14 : 0x17e6f1, 0, 0, 0, 0.56, 0.94, 0.56)
      s.add('gem', i.key ? 0xffffb1 : 0xdaffff, 0, 0.124, 0.068, 0.376, 0.704, 0.437).add(
        'gem',
        0xffffff,
        0.035,
        0.21,
        0.191,
        0.121,
        0.205,
        0.129,
      )
      if (i.key) s.add('ring', 0xffdd44, 0, 0, 0, 1.23, 1.23, 1.23)
      return s.mesh(scene, false)
    })
    this.shadow = new T.Mesh(
      new T.CircleGeometry(0.47, 20),
      new T.MeshBasicMaterial({ color: 0x070d25, opacity: 0.34, transparent: true, depthWrite: false }),
    )
    this.shadow.rotation.x = -Math.PI / 2
    scene.add(this.shadow)
    this.sparks = []
    for (let i = 0; i < 25; i++) {
      const m = new Sculpt()
        .add('gem', i % 2 ? 0xffffff : 0x65ffff, 0, 0, 0, 0.136, 0.242, 0.13)
        .mesh(scene, true)
      m.visible = false
      this.sparks.push(m)
    }
    const points = [],
      rd = rng(w.index + 15)
    for (let i = 0; i < 500; i++) points.push(rd() * (w.exit.x + 24) - 12, rd() * 14 - 2, rd() * 30 - 15)
    const pg = new T.BufferGeometry()
    pg.setAttribute('position', new T.Float32BufferAttribute(points, 3))
    this.motes = new T.Points(
      pg,
      new T.PointsMaterial({ color: 0xfff5ae, size: 0.087, transparent: true, opacity: 0.81 }),
    )
    scene.add(this.motes)
    this.first = true
  }
  burst(count) {
    const p = this.run
    for (let i = 0; i < count; i++) {
      const m = this.sparks.find((s) => !s.visible)
      if (!m) return
      m.visible = true
      m.position.set(p.x, p.y + 0.3, p.z)
      m.life = 0.26 + Math.random() * 0.27
      m.v = vec((Math.random() - 0.5) * 5, Math.random() * 4, (Math.random() - 0.5) * 5)
    }
  }
  roster(team, id) {
    for (const [key, v] of this.extras)
      if (!team.some((m) => key === m.id)) {
        release(v.hero)
        v.label.remove()
        this.extras.delete(key)
      }
    for (const m of team)
      if (m.id !== id && !this.extras.has(m.id)) {
        const hero = character(m.character),
          label = document.createElement('span')
        label.textContent = m.name
        document.querySelector('#labels').append(label)
        this.scene.add(hero)
        this.extras.set(m.id, { hero, label, p: m.pos })
      }
  }
  pose(id, p) {
    const remote = this.extras.get(id)
    if (remote) remote.p = p
  }
  draw(dt) {
    const p = this.run,
      { w, time: t, zone } = p,
      [, mode, style] = zone
    const first = this.first
    this.first = false
    const ratio = this.el.clientWidth / this.el.clientHeight || 1
    const camera = this.camera
    const pixel = style === 'pixel'
    if (
      this.width !== this.el.clientWidth ||
      this.height !== this.el.clientHeight ||
      this.pixel !== pixel
    ) {
      this.width = this.el.clientWidth
      this.height = this.el.clientHeight
      this.pixel = pixel
      const scale = pixel
        ? Math.min(1, 265 / this.height)
        : Math.min(
            this.high ? 2 : 1,
            devicePixelRatio,
            (this.high ? 2370 : 1480) / Math.max(this.width, this.height),
          )
      this.renderer.setPixelRatio(scale)
      this.renderer.setSize(this.width, this.height, false)
      this.renderer.domElement.style.imageRendering = pixel ? 'pixelated' : 'auto'
      this.skyMat.uniforms.ratio.value = ratio
      this.skyMat.uniforms.px.value = pixel ? 265 : 0
    }
    const v = style === 'voxel' || pixel || style === 'brick'
    if (this.skin !== style) {
      if (this.hero?.parent) release(this.hero)
      this.hero = character(this.id, v)
      this.actor.add(this.hero)
      this.skin = style
    }
    const f = first ? 1 : 1 - Math.exp(-dt * 3.6)
    const sky = this.skyMat.uniforms
    const nightTarget =
      darkStyle(style) && !['dusk', 'ember'].includes(style) ? 1 : style === 'dusk' ? 0.47 : 0
    sky.night.value = lerp(sky.night.value, nightTarget, f)
    sky.sunset.value = lerp(sky.sunset.value, style === 'dusk' || style === 'ember' ? 1 : 0, f)
    const dusk = sky.night.value
    this.scene.fog.color.copy(day).lerp(night, dusk)
    this.isles.visible = !this.overhead
    this.scene.fog.density = this.overhead ? 0.001 : 0.022 + dusk * 0.005
    this.hemi.intensity = 1.96 - dusk * 0.55
    this.sun.intensity = 2.31 - dusk * 0.77
    this.sun.position.set(p.x + 5, 13, p.z + 6)
    this.sun.target.position.set(p.x, 0, p.z)
    this.motes.position.set(Math.sin(t), Math.sin(t * 1.42) * 0.68, Math.cos(t * 0.78))
    for (const tile of w.tiles) {
      const m = tile.obj
      m.visible = !tile.gone && (this.overhead || Math.abs(tile.x - p.x) < 48)
      m.position.y = tile.y + (tile.breakAt ? 0.047 * Math.sin(t * 51) : 0)
      m.position.z = tile.z
      if (tile.saw) {
        tile.saw.rotation.z = t * 4
        tile.saw.position.set(0, 0.56, Math.sin(t * 3) * 1.7)
      }
      if (tile.portal) {
        tile.portal.position.y = 1.55 + Math.sin(t * 2.6) * 0.16
        tile.portal.rotation.y = t * 2
        tile.portal.visible = p.keys >= w.keys
      }
    }
    this.items.forEach((m, i) => {
      const a = w.items[i]
      m.visible = !a.got
      m.rotation.y = t * 2.62 + i
      m.position.set(a.x, a.y + 0.132 * Math.sin(3 * t + i), a.z)
    })
    for (const m of this.sparks)
      if (m.visible) {
        m.life -= dt
        m.v.y -= dt * 7
        m.position.addScaledVector(m.v, dt)
        m.scale.setScalar(m.life * 2)
        if (m.life <= 0) m.visible = false
      }
    if (p.dash > 0) this.burst(1)
    this.actor.position.set(p.x, p.y, p.z)
    const heading = p.dir + (mode === 'side' ? -Math.sign(p.dir) * 0.35 : 0)
    this.actor.rotation.y +=
      Math.atan2(Math.sin(heading - this.actor.rotation.y), Math.cos(heading - this.actor.rotation.y)) *
      (first ? 1 : 1 - Math.exp(-dt * 18))
    this.actor.scale.setScalar(this.overhead ? 1.65 : 1)
    this.hero.animate(t, Math.hypot(p.vx, p.vz), !p.ground)
    const floor = w.tiles.find((m) => near(m, p.x, p.z, 0) && m.y <= p.y + 0.05)
    this.shadow.visible = !!floor
    if (floor) this.shadow.position.set(p.x, floor.y + 0.058, p.z)
    const rear = mode === 'rear',
      iso = mode === 'iso',
      isBoss = !!w.boss
    if (this.chase) {
      this.chase.position.set(Math.max(p.chaser - 1.6, p.x - 7.55), 3.02 + Math.sin(t * 2.1) * 0.55, -2.67)
      if (w.boss === 'moon') {
        this.chase.position.y += Math.max(0, 1.25 - t) * 3.6
        this.chase.scale.setScalar(1.04 + Math.sin(t * 1.68) * 0.028)
      }
      this.chase.rotation.y = (mode === 'iso' ? 0.32 : 0.675) + 0.132 * Math.sin(t * 1.32)
      this.chase.animate(t)
    }
    const target = vec(
      p.x + (rear ? 3 : iso ? 1.6 : isBoss ? 0.83 : 2.1),
      1.66 + clamp(p.y, 0, 4) * 0.41,
      p.z,
    )
    const eye = rear ? vec(-11.4, 6.84, 0.01) : iso ? vec(-9.4, 12.4, 13.2) : vec(0, 3.55, 15.9)
    const stretch = Math.min(2.5, Math.max(1, 1.25 / ratio))
    if (this.overhead) {
      eye.set(0, Math.max(49, 57 / ratio), 0.1)
      target.set(w.exit.x / 2, 0, 0)
    } else eye.multiplyScalar(stretch)
    if (iso && w.open) eye.multiplyScalar(1.14)
    this.focus.lerp(target, first ? 1 : 1 - Math.exp(-dt * 10))
    this.eye.lerp(eye, f)
    camera.position.copy(this.focus).add(this.eye)
    camera.lookAt(this.focus)
    camera.aspect = ratio
    camera.fov = lerp(camera.fov, rear ? 52 : iso ? 40 : 39, f)
    camera.updateProjectionMatrix()
    this.blend = lerp(this.blend || 0, rear && !this.overhead ? 1 : 0, f)
    const half = this.eye.length() * Math.tan((camera.fov * Math.PI) / 360)
    Object.assign(this.ortho, { left: -half * ratio, right: half * ratio, top: half, bottom: -half })
    this.ortho.updateProjectionMatrix()
    const ort = this.ortho.projectionMatrix.elements
    const proj = camera.projectionMatrix.elements
    for (let i = 0; i < 16; i++) proj[i] = lerp(ort[i], proj[i] / this.eye.length(), this.blend)
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    camera.updateMatrixWorld()
    for (const { hero, label, p: pos } of this.extras.values()) {
      if (!pos) {
        label.hidden = true
        continue
      }
      hero.position.lerp(vec(...pos.slice(0, 3)), 1 - Math.exp(-dt * 14))
      hero.rotation.y = pos[3]
      hero.animate(t, pos[4], !!pos[5])
      const pt = hero.position.clone()
      pt.y += 2.55
      pt.project(camera)
      label.hidden = pt.z > 1 || pt.z < -1
      label.style.transform =
        'translate(-50%,-100%) translate(' +
        ((pt.x + 1) * this.width) / 2 +
        'px,' +
        ((1 - pt.y) * this.height) / 2 +
        'px)'
    }
    this.renderer.render(this.scene, camera)
  }
}
