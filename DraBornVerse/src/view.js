import * as T from 'three'
import { Terrain } from './terrain.js'
import { hero, weapon, beast, part, clear } from './models.js'
import { hash, clamp, dist, climate, people, colors } from './world.js'
import { settings, $ } from './ui.js'
const V = T.Vector3,
  C = T.Color
export class View {
  constructor(g) {
    this.game = g
    this.r = new T.WebGLRenderer({
      antialias: settings.quality > 0,
      powerPreference: 'high-performance',
      alpha: false,
    })
    this.r.autoClear = false
    $('#stage').prepend(this.r.domElement)
    this.scene = new T.Scene()
    this.scene.fog = new T.Fog(0xffebc2, 36, 88)
    this.cam = new T.PerspectiveCamera(settings.fov, 1, 0.055, 230)
    this.cam.rotation.order = 'YXZ'
    this.hands = new T.Scene()
    this.eye = new T.PerspectiveCamera(60, 1, 0.015, 5)
    for (const s of [this.scene, this.hands]) {
      const sun = new T.DirectionalLight(0xffebca, 1.8)
      sun.position.set(-8, 13, 6)
      s.add(sun, new T.HemisphereLight(0xfff6f4, 0xcddcff, 1.9))
    }
    this.sky = new T.Mesh(
      new T.SphereGeometry(180, 24, 16),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        uniforms: {
          sky: { value: new C() },
          low: { value: new C() },
          day: { value: 1 },
          sun: { value: new V() },
        },
        vertexShader:
          'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `uniform vec3 sky,low,sun; uniform float day; varying vec3 v;
   void main(){vec3 d=normalize(v);float y=max(0.,d.y);
    vec3 c=mix(low,sky,pow(smoothstep(.0,.87,y),.43));float l=max(0.,dot(d,sun));
    c+=vec3(1.,.71,.29)*(pow(l,8.)*.39+pow(l,60.)*.48+pow(l,980.)*2.)*day;
    vec3 h=floor(d*240.);float star=step(.997,fract(sin(dot(h,vec3(45.18,92.13,36.78)))*513.014));
    c+=star*(1.-day)*smoothstep(.02,.3,y);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`,
      }),
    )
    this.sky.frustumCulled = false
    this.sky.renderOrder = -2
    this.scene.add(this.sky)
    const cloud = []
    for (let i = 0; i < 46; i++) {
      const x = hash(i, 0) * 230 - 115,
        z = hash(i, 1) * 230 - 115,
        y = 49 + hash(i, 2) * 19
      for (let j = 0; j < 5; j++)
        cloud.push([
          x + hash(i, j) * 17,
          y + (j % 3) * 1.26,
          z + (j % 2) * 6,
          7 + hash(j, i) * 12,
          2.6 + hash(i, j) * 3,
          6 + j * 2,
          0xfff7e6,
        ])
    }
    this.clouds = part(this.scene, cloud)
    this.land = new Terrain(this.scene, g.w)
    this.actors = new Map()
    this.particles = []
    this.box = new T.LineSegments(
      new T.EdgesGeometry(new T.BoxGeometry(1.012, 1.012, 1.012)),
      new T.LineBasicMaterial({ color: 0xffe496, opacity: 0.84, transparent: true }),
    )
    this.scene.add(this.box)
    const points = new T.BufferGeometry()
    points.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(420 * 3), 3))
    this.weather = new T.Points(
      points,
      new T.PointsMaterial({ size: 0.09, transparent: true, opacity: 0.85 }),
    )
    this.weather.frustumCulled = false
    this.scene.add(this.weather)
    this.sword = null
    this.shake = 0
    this.resize()
    this.land.update(g.p.x, g.p.z, 0, this.range, true)
  }
  resize() {
    this.cam.fov = settings.fov
    const w = innerWidth,
      h = innerHeight,
      q = settings.quality
    this.range = [64, 80, 104][q]
    this.r.setPixelRatio(Math.min(devicePixelRatio, [1, 1.35, 2][q]))
    this.r.setSize(w, h)
    for (const c of [this.cam, this.eye]) {
      c.aspect = w / h
      c.updateProjectionMatrix()
    }
  }
  camera() {
    const { p, step, walking } = this.game,
      cam = this.cam
    cam.position.set(p.x, p.y + 1.57 + Math.sin(step * 2) * walking * 0.034, p.z)
    cam.rotation.set(
      p.pitch + this.shake * (Math.random() - 0.5),
      p.yaw,
      this.shake * (Math.random() - 0.5),
      'YXZ',
    )
    if (settings.third) {
      const v = cam.getWorldDirection(new V()).multiplyScalar(-0.15)
      for (let i = 0; i < 25; i++) {
        const d = cam.position.clone().add(v)
        d.y += 0.036
        if (this.game.w.solid(d.x, d.y, d.z)) break
        cam.position.copy(d)
      }
    }
  }
  atmosphere(t) {
    const { time, p, w } = this.game
    const cycle = time % 480,
      light = 1 - clamp(Math.min(cycle - 280, 480 - cycle) / 34, 0, 1)
    const daylight = clamp(light, 0.12, 1),
      k = climate(p.x, p.z)
    const wet = w.get(p.x | 0, (p.y + 1.5) | 0, p.z | 0) === 4,
      cave = p.y < 16 && w.floor(p.x, p.z) > p.y + 3
    const dusk = Math.sin(daylight * Math.PI)
    const low = new C([0xffecc7, 0xe1f5ff, 0xffd098, 0xafd4e0][k])
      .lerp(new C(0xef7e59), dusk * 0.7)
      .lerp(new C(0x292c55), 1 - daylight)
    if (wet || cave) low.setHex(wet ? 0x1b7195 : 0x1d1730)
    const sky = this.sky.material.uniforms
    sky.sky.value.setHex([0x2284d0, 0x5794d2, 0x3a99d7, 0x4d778b][k]).lerp(new C(0x061330), 1 - light)
    sky.low.value.copy(low)
    sky.day.value = light
    sky.sun.value.set(-0.69, 0.26 + Math.sin(cycle * 0.012) * 0.19, -0.77).normalize()
    this.sky.position.copy(this.cam.position)
    const fog = this.scene.fog
    fog.color.copy(low)
    fog.far = wet ? 14 : cave ? 28 : this.range * (k === 3 ? 0.78 : 1.31)
    fog.near = fog.far * 0.33
    this.land.land.color.setRGB(0.21 + 0.79 * daylight, 0.27 + 0.73 * daylight, 0.49 + 0.51 * daylight)
    this.land.foliage.color.copy(this.land.land.color)
    this.land.lake.color.copy(this.land.land.color)
    this.clouds.position.x = Math.sin(t * 0.012) * 14
    this.clouds.material.color.copy(this.land.land.color)
    const weather = this.weather,
      att = weather.geometry.attributes.position
    weather.visible = !cave && !wet
    for (let i = 0; i < (k === 0 ? 62 : 420); i++) {
      const h = hash(i, 7),
        drop = [0.44, 2.5, 1.2, 15][k] * t
      att.setXYZ(
        i,
        ((hash(i, 2) * 28 + Math.sin(i + t) * 0.35 + (k === 2 ? t * 8 : 0)) % 28) - 14,
        13 - ((h * 20 + drop) % 20),
        hash(i, 3) * 28 - 14,
      )
    }
    weather.geometry.setDrawRange(0, k === 0 ? 62 : 420)
    weather.material.color.setHex([0xffe17b, 0xffffff, 0xffb769, 0x92d4ff][k])
    weather.material.size = [0.045, 0.088, 0.07, 0.048][k]
    att.needsUpdate = true
    weather.position.set(p.x, p.y, p.z)
  }
  model(key, type, npc = false) {
    let m = this.actors.get(key)
    if (!m) {
      m = npc ? hero(type) : beast(type)
      this.actors.set(key, m)
      this.scene.add(m)
      if (npc && key[0] !== 'n') {
        const blade = weapon(0)
        blade.scale.setScalar(0.82)
        blade.position.set(-0.43, 0.74, 0.24)
        blade.rotation.set(0.92, -0.45, 0.35)
        m.blade = blade
        m.add(blade)
      }
      const shadow = new T.Mesh(
        new T.CircleGeometry(npc ? 0.475 : type === 4 ? 1.95 : 0.597, 12),
        new T.MeshBasicMaterial({ color: 0x101121, transparent: true, opacity: 0.32, depthWrite: false }),
      )
      shadow.rotation.x = -Math.PI / 2
      this.scene.add(shadow)
      m.shadow = shadow
    }
    m.active = true
    return m
  }
  label(m, name, height, cls = '') {
    if (!m.lab) {
      m.lab = document.createElement('span')
      $('#labels').append(m.lab)
    }
    const v = m.position.clone()
    v.y += height
    v.project(this.cam)
    m.lab.hidden = v.z > 1 || v.z < 0 || Math.abs(v.x) > 1 || Math.abs(v.y) > 1
    if (!m.lab.hidden) {
      m.lab.style.left = 50 + 50 * v.x + '%'
      m.lab.style.top = 50 - 50 * v.y + '%'
      m.lab.textContent = name
      m.lab.className = cls
    }
  }
  cast(t, dt) {
    const g = this.game,
      { p, w, step, walking } = g
    for (let m of this.actors.values()) m.active = false
    const place = (m, x, y, z, rot, stride, swing = 0, slot = 0) => {
      m.position.set(x, y, z)
      m.rotation.y = rot
      m.animate?.(t, stride, swing)
      if (m.blade && slot !== (m.slot || 0)) {
        clear(m.blade)
        m.blade = weapon(slot)
        m.add(m.blade)
        m.slot = slot
        m.blade.position.set(-0.43, 0.74, 0.24)
        m.blade.scale.setScalar(0.82)
      }
      if (m.blade) {
        m.blade.rotation.x = 0.92 + swing * 0.81
        m.blade.rotation.z = 0.35 - swing * 1.38
        m.blade.position.y = 0.74 + 0.17 * swing
      }
      m.shadow.position.set(x, w.floor(x, z, y + 0.1) + 0.016, z)
    }
    for (let [i, [name, x, z]] of people.entries()) {
      const m = this.model('n' + i, [2, 0, 1][i], true)
      place(m, x + 0.5, w.floor(x, z), z + 0.5, Math.atan2(p.x - x - 0.5, p.z - z - 0.5), 0)
      if (dist(p.x, p.z, x, z) < 19)
        this.label(m, (g.d.quest[i] === 2 ? '✓ ' : g.d.quest[i] ? '? ' : '! ') + name, 2.36, 'npc')
      else if (m.lab) m.lab.hidden = true
    }
    if (settings.third) {
      const m = this.model('player', settings.type, true)
      place(m, p.x, p.y, p.z, Math.PI + p.yaw, Math.sin(step) * 0.69 * walking, g.swing(), g.slot)
    }
    for (let a of g.others.values()) {
      const m = this.model('p' + a.name, a.type, true)
      let old = m.position.clone()
      place(m, a.x, a.y, a.z, a.yaw + Math.PI, Math.sin(t * 9) * a.walk, a.swing, a.held)
      if (old.length()) m.position.lerp(old, Math.exp(-dt * 15))
      this.label(m, a.name, 2.3)
    }
    for (let e of g.enemies) {
      if (dist(p.x, p.z, e.x, e.z) > this.range + 6) continue
      const m = this.model(e.id, e.kind)
      let old = m.position.clone()
      place(
        m,
        e.x,
        e.y + (e.kind === 2 ? Math.sin(t * 2) * 0.39 : 0),
        e.z,
        Math.atan2(p.x - e.x, p.z - e.z),
        Math.sin(t * 6 + e.id) * 0.48,
      )
      if (!g.host && old.length()) m.position.lerp(old, Math.exp(-dt * 14))
      m.shadow.visible = e.kind !== 2 && e.kind !== 3
      m.rotation.z = e.kind === 2 ? Math.sin(t * 0.8) * 0.22 : 0
      if (m.flash !== !!(e.flash > t)) {
        m.flash = e.flash > t
        m.traverse((s) => {
          if (s.material) s.material.emissive.setHex(m.flash ? 0xd53328 : e.kind === 3 ? 0x561011 : 0)
        })
      }
    }
    for (const [k, m] of this.actors)
      if (!m.active) {
        m.lab?.remove()
        clear(m.shadow)
        clear(m)
        this.actors.delete(k)
      }
  }
  particlesAt(x, y, z, color, num = 8, goal = null, size = 0.11) {
    for (let i = 0; i < num && this.particles.length < 88; i++) {
      const r = (0.44 + Math.random()) * size
      const m = new T.Mesh(new T.BoxGeometry(r, r, r), new T.MeshBasicMaterial({ color }))
      m.position.set(x, y, z)
      this.scene.add(m)
      this.particles.push({
        m,
        dir: new V(Math.random() - 0.5, 0.08 + Math.random(), Math.random() - 0.5).multiplyScalar(5),
        ttl: goal ? 1.5 : 0.42,
        goal,
      })
    }
  }
  projectile(a, b, k) {
    const m = new T.Mesh(
      new T.BoxGeometry(0.067, 0.067, k === 3 ? 0.37 : 1.3),
      new T.MeshBasicMaterial({ color: k === 2 ? 0xd3ff97 : 0xff89ff }),
    )
    m.position.copy(a)
    m.lookAt(b)
    this.scene.add(m)
    this.particles.push({ m, dir: b.clone().sub(a).multiplyScalar(7.5), ttl: 0.134 })
  }
  draw(t, dt) {
    const g = this.game,
      { p } = g
    this.land.update(p.x, p.z, t, this.range)
    this.camera()
    this.atmosphere(t)
    this.cast(t, dt)
    this.box.visible = !!g.aim?.block && !g.aim.e
    if (this.box.visible) {
      const [x, y, z] = g.aim.block
      this.box.position.set(x + 0.5, y + 0.5, z + 0.5)
    }
    this.particles = this.particles.filter((o) => {
      o.ttl -= dt
      if (o.ttl <= 0) {
        clear(o.m)
        return false
      }
      if (o.goal) {
        o.m.position.lerp(o.goal, dt * 2.4)
        o.m.rotation.z += dt * 3
      } else {
        o.m.position.addScaledVector(o.dir, dt)
        o.dir.y -= dt * 10
      }
      return true
    })
    this.shake *= Math.exp(-16 * dt)
    this.r.clear()
    this.r.render(this.scene, this.cam)
    if (settings.third) return
    if (this.sword !== g.slot) {
      if (this.held) clear(this.held)
      this.sword = g.slot
      this.held = weapon(g.slot)
      this.hands.add(this.held)
      part(this.held, [
        [0, -0.044, 0, 0.165, 0.18, 0.19, 0x573642],
        [0, -0.198, 0.013, 0.231, 0.132, 0.236, 0x25324e],
        [0, -0.171, 0.013, 0.242, 0.046, 0.257, 0xffbf5c],
        [0, -0.37, 0.033, 0.183, 0.25, 0.19, 0x475773],
      ])
    }
    const h = this.held,
      a = g.swing(),
      step = g.step
    const x0 = Math.min(0.53, this.eye.aspect * 0.34)
    const [rx, ry, rz, off] = [
      [0.4, -0.31, -0.41, 1.74],
      [0.96, -0.21, -0.56, 0.86],
      [0.12, 1.19, -0.125, 0.19],
      [0.31, 0.14, -0.21, 0.38],
      [0.64, -0.31, -0.43, 1.57],
    ][g.slot]
    h.scale.setScalar(g.slot === 2 ? 0.55 : g.slot === 1 ? 0.68 : 0.53)
    h.position.set(
      x0 + 0.025 * Math.sin(step) * g.walking - a * off * 0.29,
      -0.475 +
        Math.sin(t * 2) * 0.009 +
        Math.sin(step * 2) * g.walking * 0.021 +
        a * (g.slot === 2 ? 0.25 : 0.12),
      -1.01 - (g.slot === 3 ? a * 0.46 : 0),
    )
    h.rotation.set(-0.23 - a * rx, ry, rz + off * a)
    this.r.clearDepth()
    this.r.render(this.hands, this.eye)
  }
  stop() {
    this.land.dispose()
    clear(this.scene)
    clear(this.hands)
    this.r.dispose()
    this.r.forceContextLoss()
    this.r.domElement.remove()
    $('#labels').innerHTML = ''
  }
}
