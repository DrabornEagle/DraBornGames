import * as T from './three.module.min.js'
import { npcs, clamp, cast, rand, colors, region } from './world.js'
import { Landscape } from './tiles.js'
import { actor, weapon, tag, dispose } from './actors.js'
import { phase, weather, giant } from './rules.js'
const v = (...a) => new T.Vector3(...a),
  color = (c) => new T.Color(c)
const vertex =
  'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
const fragment = `
uniform vec3 horizon,sky,sun;uniform float light;varying vec3 p;
void main(){
 vec3 d=normalize(p);
 float h=smoothstep(-.08,.63,d.y);
 vec3 c=mix(horizon,sky,h);
 float l=distance(d,sun);
 vec3 glow=mix(vec3(.39,.73,1.),vec3(1.,.81,.36),light);
 c+=glow*(.38*exp(-6.*l)+.46*exp(-23.*l));
 if(l<.054)c=mix(vec3(.83,.91,1.),vec3(1.,.99,.78),light);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`
export class View {
  constructor(canvas, w, opt) {
    this.opt = opt
    this.w = w
    this.renderer = new T.WebGLRenderer({
      canvas,
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    })
    const scene = (this.scene = new T.Scene()),
      cam = (this.cam = new T.PerspectiveCamera(70, 1, 0.04, 250))
    scene.add(cam)
    cam.rotation.order = 'YXZ'
    scene.fog = new T.Fog(0xb1d9ef, 25, 71)
    this.land = new Landscape(w, scene)
    this.sky = new T.Mesh(
      new T.SphereGeometry(185, 32, 18),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: {
          sky: { value: color(0x55beff) },
          horizon: { value: color(0xe5f8fe) },
          sun: { value: v(1, 1, -1) },
          light: { value: 1 },
        },
      }),
    )
    this.sky.renderOrder = -5
    scene.add(this.sky)
    const stars = []
    for (let i = 1; i <= 520; i++)
      stars.push(
        ...v(rand(i, 1) - 0.5, rand(i, 2) * 0.8, rand(i, 3) - 0.5)
          .normalize()
          .multiplyScalar(145)
          .toArray(),
      )
    this.stars = new T.Points(
      new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(stars, 3)),
      new T.PointsMaterial({
        color: 0xffffff,
        size: 0.42,
        transparent: true,
        fog: false,
        depthWrite: false,
      }),
    )
    scene.add(this.stars)
    this.clouds = new T.InstancedMesh(
      new T.BoxGeometry(),
      new T.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.78,
        fog: false,
        depthWrite: false,
      }),
      72,
    )
    for (let i = 0; i < 72; i++) {
      const a = Math.floor(i / 3)
      this.clouds.setMatrixAt(
        i,
        new T.Matrix4()
          .makeScale(8 + rand(i, 7) * 16, 1.5 + rand(i, 8) * 2, 5 + rand(i, 4) * 6)
          .setPosition(
            (rand(a, 0) - 0.5) * 209 + (i % 3) * 5,
            48 + rand(a, 3) * 18 + (i % 3),
            (rand(a, 5) - 0.5) * 209 + (i % 3) * 4,
          ),
      )
    }
    scene.add(this.clouds)
    this.outline = new T.LineSegments(
      new T.EdgesGeometry(new T.BoxGeometry(1.008, 1.008, 1.008)),
      new T.LineBasicMaterial({ color: 0xfff4b7, transparent: true, opacity: 0.89 }),
    )
    scene.add(this.outline)
    this.units = new Map()
    npcs.forEach((n, i) => this.unit('n' + i, 'npc', n.x, 13, n.z, 0, n.name, n.color))
    this.held = [weapon(false), weapon(true)]
    cam.add(...this.held)
    this.particles = []
    this.time = 0
    this.swing = 0
    this.walk = 0
    this.aim = v()
    this.rain = new T.InstancedMesh(
      new T.BoxGeometry(),
      new T.MeshBasicMaterial({ transparent: true, opacity: 0.72, depthWrite: false }),
      270,
    )
    this.rain.frustumCulled = false
    scene.add(this.rain)
    this.resize()
  }
  resize() {
    const { cam, renderer, opt } = this
    cam.aspect = innerWidth / innerHeight
    cam.fov = cam.aspect < 1 ? 80 : 69
    cam.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, [0.9, 1.3, 1.8][opt.quality]))
    renderer.setSize(innerWidth, innerHeight, false)
    this.range = [43, 66, 94][opt.quality]
  }
  unit(id, k, x, y, z, yaw, name, tint) {
    let u = this.units.get(id)
    if (!u) {
      const obj = actor(k, tint),
        group = new T.Group()
      group.position.set(x, y, z)
      group.add(obj)
      this.scene.add(group)
      const shadow = new T.Mesh(
        new T.CircleGeometry(giant(k) ? 1.8 : k === 'moon' ? 1 : 0.42, 12),
        new T.MeshBasicMaterial({ color: 0x0d1420, transparent: true, opacity: 0.28, depthWrite: false }),
      )
      shadow.rotation.x = -Math.PI / 2
      shadow.position.y = 0.021
      group.add(shadow)
      if (name) {
        let label = tag(name, k === 'npc' ? '#ffe381' : '#c9f8ff')
        label.position.y = k === 'npc' ? 2.52 : 2.24
        group.add(label)
      }
      u = { id, k, obj, group, pos: v(), walk: 0, flash: 0 }
      this.units.set(id, u)
    }
    u.pos.set(x, y, z)
    u.yaw = yaw
    u.seen = true
    return u
  }
  frame(f, id) {
    for (let u of this.units.values()) u.seen = u.k === 'npc'
    for (const [i, k, x, y, z, yaw, hp, max, wind, tx, tz] of f.mobs) {
      const u = this.unit('m' + i, k, x, y, z, yaw)
      Object.assign(u, { hp, max, wind })
      if (wind > 0) {
        if (!u.ring) {
          const size = giant(k) ? 4.2 : 3
          u.ring = new T.Mesh(
            new T.RingGeometry(size - 0.24, size, 40),
            new T.MeshBasicMaterial({
              color: 0xff3529,
              transparent: true,
              opacity: 0.9,
              side: T.DoubleSide,
              depthTest: false,
            }),
          )
          u.ring.renderOrder = 8
          u.ring.rotation.x = -Math.PI / 2
          this.scene.add(u.ring)
        }
        u.ring.visible = true
        u.ring.position.set(tx, this.w.floor(tx, tz) + 0.14, tz)
      } else if (u.ring) u.ring.visible = false
    }
    for (const [i, name, x, y, z, yaw, lvl, down] of f.players)
      if (i !== id && !down) this.unit('p' + i, 'player', x, y, z, Math.PI + yaw, name + '  •  ' + lvl)
    for (const [id, u] of this.units)
      if (!u.seen) {
        dispose(u.group)
        if (u.ring) dispose(u.ring)
        this.units.delete(id)
      }
  }
  burst(x, y, z, b, n = 9) {
    for (let j = 0; j < n && this.particles.length < 56; j++) {
      const m = new T.Mesh(
        new T.BoxGeometry(0.109, 0.109, 0.109),
        new T.MeshBasicMaterial({ color: '#' + (colors[b] || 'ffc740') }),
      )
      m.position.set(x, y, z)
      this.scene.add(m)
      this.particles.push({
        m,
        life: 0.34 + Math.random() * 0.34,
        speed: v(Math.random() - 0.5, Math.random(), Math.random() - 0.5).multiplyScalar(4.8),
      })
    }
  }
  target(p) {
    const { cam, aim } = this
    cam.getWorldDirection(aim)
    this.hit = cast(
      this.w,
      ...cam.position.toArray(),
      ...aim.toArray(),
      p.creative ? 9 : 6,
      p.creative && p.tile === 9,
    )
    let best = 12
    this.near = null
    this.enemy = null
    this.boss = null
    for (let u of this.units.values()) {
      const q = u.group.position,
        d = Math.hypot(q.x - p.x, q.z - p.z)
      if (u.k === 'npc') {
        if (d <= 5 && Math.abs(q.y - p.y) < 3.8 && (!this.near || d < this.near.d))
          this.near = { i: +u.id.slice(1), d }
      } else if (u.id[0] === 'm') {
        const big = giant(u.k),
          moon = u.k === 'moon'
        if ((big || moon) && d < 23 && (!this.boss || this.boss.d > d)) this.boss = { u, d }
        const diff = q.clone().sub(cam.position)
        diff.y += big ? 2.8 : moon ? 1.7 : u.k === 'spider' ? 0.48 : 1
        const dot = diff.dot(aim),
          side = diff.clone().addScaledVector(aim, -dot).length()
        if (
          d <= (big ? 7 : moon ? 5 : 3.9) &&
          dot > 0 &&
          side < (big ? 3.5 : moon ? 2.3 : 1.35) &&
          dot < best &&
          (!this.hit || this.hit.t > dot - (big ? 2 : 0.7))
        ) {
          this.enemy = u
          best = dot
        }
      }
    }
    this.outline.visible = !!this.hit && !this.enemy
    if (this.hit) this.outline.position.set(this.hit.x + 0.5, this.hit.y + 0.5, this.hit.z + 0.5)
  }
  draw(p, t, dt, moving) {
    this.time += dt
    const { cam, sky, scene, land, stars, clouds, renderer, rain } = this,
      r = region(p.x, p.z),
      skyU = sky.material.uniforms
    const at = phase(t),
      day = clamp(Math.min((at - 3) / 34, (325 - at) / 35), 0, 1),
      sunset = Math.sin(day * Math.PI)
    const wet = weather(t, r),
      water = this.w.get(Math.floor(p.x), Math.floor(p.y + 1.54), Math.floor(p.z)) === 9
    const cloudy = wet === 'Yağmur' || wet === 'Kar',
      dust = wet === 'Kum rüzgârı'
    this.walk += dt * moving * 10
    cam.position.set(p.x, p.y + 1.56 + 0.035 * Math.sin(this.walk) * moving, p.z)
    cam.rotation.set(p.pitch, p.yaw, 0, 'YXZ')
    sky.position.copy(cam.position)
    stars.position.copy(cam.position)
    stars.material.opacity = 1 - day
    skyU.light.value = day
    skyU.sun.value
      .set(
        (at < 320 ? at / 320 : 0.54) - 0.45,
        0.08 + Math.sin((at / 320) * Math.PI) * 0.59 * (at < 320 ? 1 : -1),
        -0.85,
      )
      .normalize()
    skyU.sky.value.set(0x0e133e).lerp(color(dust ? 0xbba076 : cloudy ? 0x7999b7 : 0x309cec), day)
    skyU.horizon.value
      .set(0x38477b)
      .lerp(color(dust ? 0xffd895 : cloudy ? 0xd2e2eb : 0xfff9df), day)
      .lerp(color(0xff9c68), sunset * 0.95)
    scene.fog.color.copy(skyU.horizon.value)
    if (water) {
      skyU.horizon.value.set(0x388692)
      skyU.sky.value.set(0x218baf)
      scene.fog.color.set(0x217589)
    }
    scene.fog.far = water ? 12 : dust ? Math.min(39, this.range) : this.range
    scene.fog.near = scene.fog.far * 0.36
    land.land.color.set(0x6b7cac).lerp(color(cloudy ? 0xdbebff : 0xffffff), day)
    land.water.color.copy(land.land.color).multiplyScalar(0.97 + Math.sin(this.time * 2) * 0.055)
    clouds.material.color.copy(land.land.color)
    clouds.position.x = Math.sin(t / 105) * 22
    rain.visible = (cloudy || dust) && !water
    if (rain.visible) {
      const snow = wet === 'Kar',
        mat = new T.Matrix4()
      rain.material.color.set(dust ? 0xfed389 : snow ? 0xffffff : 0xb4defd)
      for (let i = 0; i < 270; i++) {
        let x = ((rand(i, 5) * 24 + this.time * (dust ? 7 : 0.45)) % 24) - 12,
          y = 18 - ((rand(i, 1) * 18 + this.time * (dust ? 0.9 : snow ? 2 : 13)) % 18) - 6
        rain.setMatrixAt(
          i,
          mat
            .makeScale(dust ? 0.29 : snow ? 0.075 : 0.028, snow || dust ? 0.065 : 0.56, 0.04)
            .setPosition(p.x + x, p.y + y, p.z + rand(i, 6) * 24 - 12),
        )
      }
      rain.instanceMatrix.needsUpdate = true
    }
    land.update(p, this.range)
    for (let u of this.units.values()) {
      let d = u.group.position.distanceTo(u.pos),
        move = Math.min(1, dt * 12)
      u.group.position.lerp(u.pos, move)
      const near = cam.position.distanceTo(u.pos)
      u.group.visible =
        near < this.range &&
        !(
          u.k === 'player' &&
          Math.hypot(p.x - u.pos.x, p.z - u.pos.z) < 0.55 &&
          Math.abs(p.y - u.pos.y) < 1.8
        )
      if (u.k === 'player' || u.k === 'npc') {
        const scale = clamp(near / 4, 0.42, 1.5)
        u.group.children[2].scale.set(2.8 * scale, 0.6 * scale, 1)
      }
      if (!u.group.visible) continue
      u.walk += move * d
      u.flash -= dt
      if (u.k === 'npc') u.yaw = Math.atan2(p.x - u.pos.x, p.z - u.pos.z)
      u.obj.rotation.y = u.yaw
      u.obj.position.y = 0
      u.obj.animate(this.time, d > 0.015 ? u.walk : 0, u.flash, u.wind)
    }
    this.particles = this.particles.filter((q) => {
      q.life -= dt
      q.m.position.addScaledVector(q.speed, dt)
      q.speed.y -= dt * 12
      q.m.rotation.x += dt * 4
      if (q.life <= 0) {
        dispose(q.m)
        return false
      }
      return true
    })
    this.target(p)
    this.swing = Math.max(0, this.swing - dt * 4.2)
    this.held.forEach((m, i) => {
      m.visible = !!p.sword === !!i
      const swing = Math.sin(this.swing * Math.PI)
      m.scale.setScalar(0.58)
      m.position.set(
        Math.min(0.53, cam.aspect * 0.25) - 0.17 * swing,
        -0.4 + 0.063 * swing + 0.019 * Math.sin(this.walk),
        -0.72,
      )
      m.rotation.set(-0.33 - 1.06 * swing, -0.43, -0.35 + swing * 0.8)
    })
    renderer.render(scene, cam)
  }
  destroy() {
    this.scene.traverse((o) => {
      o.geometry?.dispose()
      o.material?.dispose()
      if (o.isSprite) o.material.map?.dispose()
    })
    this.renderer.resetState()
    this.renderer.dispose()
  }
}
