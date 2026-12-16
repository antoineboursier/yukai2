import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Tube nervuré façon deck : profil de révolution avec nervures, ondulation et vrille.
function makeTube(seed, mobile) {
  const pts = mobile ? 260 : 520
  const seg = mobile ? 72 : 128
  const H = 2.5
  const p = [seed * 1.7, seed * 2.9, seed * 0.8, seed * 4.1]
  const f1 = 1.1 + (seed % 3) * 0.35
  const f2 = 2.6 + (seed % 2) * 0.9
  const ridges = 58 + seed * 6
  const outer = (t) => {
    const base = 1 + 0.2 * Math.sin(t * Math.PI * 2 * f1 + p[0]) + 0.1 * Math.sin(t * Math.PI * 2 * f2 + p[1])
    const edge = Math.sin(Math.min(t, 1 - t) * Math.PI * 0.5 * 6) // arrondit les bords
    const pinch = 0.84 + 0.16 * Math.min(1, edge * 1.6)
    return base * pinch * (1 + 0.03 * Math.sin(t * ridges * Math.PI * 2))
  }
  const profile = []
  for (let i = 0; i <= pts; i++) {
    const t = i / pts
    profile.push(new THREE.Vector2(outer(t), (t - 0.5) * H))
  }
  const rim = 8
  for (let i = 1; i < rim; i++) {
    const a = (i / rim) * Math.PI
    const rOut = outer(1)
    const rIn = rOut * 0.84
    profile.push(new THREE.Vector2((rOut + rIn) / 2 + Math.cos(a) * (rOut - rIn) / 2, H / 2 + Math.sin(a) * 0.035))
  }
  const innerStart = profile.length
  for (let i = pts; i >= 0; i--) {
    const t = i / pts
    profile.push(new THREE.Vector2(outer(t) * 0.84 - 0.02, (t - 0.5) * H))
  }
  for (let i = 1; i < rim; i++) {
    const a = (i / rim) * Math.PI
    const rOut = outer(0)
    const rIn = rOut * 0.84
    profile.push(new THREE.Vector2((rIn + rOut) / 2 - Math.cos(a) * (rOut - rIn) / 2, -H / 2 - Math.sin(a) * 0.035))
  }
  const geo = new THREE.LatheGeometry(profile, seg)
  const pos = geo.attributes.position
  const n = profile.length
  const col = new Float32Array(pos.count * 3)
  const cOut = new THREE.Color(0xa874ec)
  const cIn = new THREE.Color(0x2f1470)
  const tmp = new THREE.Color()
  for (let i = 0; i < pos.count; i++) {
    const j = i % n
    let x = pos.getX(i)
    let y = pos.getY(i)
    let z = pos.getZ(i)
    const th = Math.atan2(z, x)
    const k = 1 + 0.09 * Math.sin(2 * th + y * 2.2 + p[2])
    x *= k
    z *= k
    x += 0.16 * Math.sin(y * 1.7 + p[3])
    pos.setXYZ(i, x, y, z)
    // dégradé intérieur sombre
    const inner = j >= innerStart ? 1 : 0
    const depth = (y / H + 0.5)
    tmp.copy(cOut).lerp(cIn, inner * (0.55 + 0.4 * (1 - depth)))
    col[i * 3] = tmp.r
    col[i * 3 + 1] = tmp.g
    col[i * 3 + 2] = tmp.b
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
  geo.computeVertexNormals()
  return geo
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

export function startScene(canvas, { reduced, mobile }) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' })
  } catch {
    return null
  }
  const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2)
  renderer.setPixelRatio(dpr)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.85
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
  camera.position.z = 10
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.3

  const key = new THREE.DirectionalLight(0xffffff, 1.7)
  key.position.set(3, 4, 5)
  const rim = new THREE.PointLight(0xd08cff, 140, 30)
  rim.position.set(-5, -2, 3)
  const fill = new THREE.HemisphereLight(0xd9c4ff, 0x1a0f40, 0.35)
  scene.add(key, rim, fill)

  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.5,
    metalness: 0,
    sheen: 1,
    sheenColor: new THREE.Color(0xffffff),
    sheenRoughness: 0.4,
    clearcoat: 0.25,
    clearcoatRoughness: 0.5,
    side: THREE.DoubleSide,
  })
  const ghost = mat.clone()
  ghost.transparent = true
  ghost.opacity = 0.3
  const geos = [makeTube(1, mobile), makeTube(2, mobile), makeTube(3, mobile)]

  let W = 1, H = 1, wpp = 0.01
  let tubes = []
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 }
  let scrollSm = window.scrollY
  const t0 = performance.now()

  function buildAnchors() {
    const els = [...document.querySelectorAll('[data-tube]')]
    const old = tubes
    const next = els.map((el, i) => {
      let [x, size, speed, variant, dy, hero] = el.dataset.tube.split(',').map((v, k) => (k === 5 ? v : parseFloat(v)))
      const r = el.getBoundingClientRect()
      const center = r.top + window.scrollY + r.height / 2 + (dy || 0) * window.innerHeight
      const prev = old[i]
      let obj = prev && prev.el === el ? prev.obj : null
      if (!obj) {
        obj = new THREE.Mesh(geos[variant % geos.length], hero ? mat : ghost)
        scene.add(obj)
      }
      const small = W < 700
      if (small && hero) dy = -0.2
      return {
        el, obj,
        x: x * (small ? 0.5 : 1),
        size: size * (small ? 0.78 : 1) * (hero ? 1 : 0.8),
        speed: reduced ? 1 : speed,
        s0: center,
        hero: !!hero,
        phase: i * 1.9,
        spin: (i % 2 ? -1 : 1) * (0.12 + (i % 3) * 0.05),
        tilt: 0.5 + (i % 3) * 0.25,
        born: prev && prev.el === el ? prev.born : null,
      }
    })
    old.forEach((o) => { if (!next.find((n) => n.obj === o.obj)) scene.remove(o.obj) })
    tubes = next
  }

  function resize() {
    W = window.innerWidth
    H = window.innerHeight
    renderer.setSize(W, H, false)
    camera.aspect = W / H
    camera.updateProjectionMatrix()
    wpp = (2 * Math.tan((35 / 2) * Math.PI / 180) * 10) / H
    buildAnchors()
  }

  const onMove = (e) => {
    ptr.tx = (e.clientX / window.innerWidth) * 2 - 1
    ptr.ty = (e.clientY / window.innerHeight) * 2 - 1
  }
  const onTouch = (e) => {
    const t = e.touches[0]
    if (t) onMove(t)
  }
  let gyro = false
  const onOrient = (e) => {
    if (e.gamma == null) return
    gyro = true
    ptr.tx = Math.max(-1, Math.min(1, e.gamma / 30))
    ptr.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30))
  }
  const askGyro = () => {
    const D = window.DeviceOrientationEvent
    if (!D) return
    if (typeof D.requestPermission === 'function') {
      D.requestPermission().then((s) => { if (s === 'granted') window.addEventListener('deviceorientation', onOrient) }).catch(() => {})
    }
  }
  if (!reduced) {
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    const D = window.DeviceOrientationEvent
    if (D && typeof D.requestPermission !== 'function') window.addEventListener('deviceorientation', onOrient)
    window.addEventListener('touchend', askGyro, { once: true })
  }

  const ro = new ResizeObserver(() => buildAnchors())
  ro.observe(document.body)
  window.addEventListener('resize', resize)
  resize()

  let raf = 0
  let running = true
  const ease = (x) => { const c = 1.70158 + 1; return 1 + c * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2) }

  function frame(now) {
    if (!running) return
    raf = requestAnimationFrame(frame)
    const time = (now - t0) / 1000
    scrollSm += (window.scrollY - scrollSm) * (reduced ? 1 : 0.1)
    ptr.x += (ptr.tx - ptr.x) * 0.06
    ptr.y += (ptr.ty - ptr.y) * 0.06
    key.position.x = 3 + ptr.x * 4
    key.position.y = 4 - ptr.y * 3

    for (const t of tubes) {
      const yPx = (t.s0 - (scrollSm + H / 2)) * t.speed
      const vis = Math.abs(yPx) < H / 2 + t.size * Math.min(W, H * 1.4) / 100
      t.obj.visible = vis
      if (!vis) continue
      if (t.born == null) t.born = now
      const age = Math.min(1, (now - t.born) / (t.hero ? 1800 : 900))
      const intro = reduced ? 1 : ease(age)
      const px = t.size * Math.min(W, H * 1.4) / 100
      const s = (px * wpp) / 2.5 * Math.max(0.001, intro)
      t.obj.scale.setScalar(s)
      const infl = t.hero ? 1 : 0.3
      t.obj.position.set(t.x * W * 0.5 * wpp * 0.9 + (reduced ? 0 : ptr.x * 0.12 * (t.hero ? 1 : 0.4)), -yPx * wpp + (reduced ? 0 : Math.sin(time * 0.8 + t.phase) * 0.08), 0)
      if (reduced) {
        t.obj.rotation.set(t.tilt, t.phase, 0.2)
      } else {
        const burst = t.hero ? (1 - age) * 6 : 0
        t.obj.rotation.y = t.phase + time * t.spin + scrollSm * 0.0016 * (t.spin > 0 ? 1 : -1) + burst
        t.obj.rotation.x = t.tilt + ptr.y * 0.45 * infl + Math.sin(time * 0.3 + t.phase) * 0.06
        t.obj.rotation.z = 0.2 + ptr.x * 0.3 * infl
      }
    }
    renderer.render(scene, camera)
  }
  raf = requestAnimationFrame(frame)

  const onVis = () => {
    if (document.hidden) { running = false; cancelAnimationFrame(raf) }
    else if (!running) { running = true; raf = requestAnimationFrame(frame) }
  }
  document.addEventListener('visibilitychange', onVis)

  return () => {
    running = false
    cancelAnimationFrame(raf)
    ro.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('touchmove', onTouch)
    window.removeEventListener('deviceorientation', onOrient)
    document.removeEventListener('visibilitychange', onVis)
    geos.forEach((g) => g.dispose())
    mat.dispose()
    ghost.dispose()
    pmrem.dispose()
    renderer.dispose()
  }
}
