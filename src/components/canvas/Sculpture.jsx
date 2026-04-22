'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

// ═══════════════════════════════════════════════════════
// A+X · Orbital Sculpture
// Obsidian "+" core surrounded by 4 harmonically orbiting rings.
// Scroll waypoint choreography + continuous idle animation.
// ═══════════════════════════════════════════════════════

const WAYPOINTS = [
  { s: 0.0, p: [0.0, 0.0, 0.0], rY: 0, k: 0.82 },
  { s: 0.25, p: [-2.4, 0.5, -1.0], rY: Math.PI * 1.0, k: 0.64 },
  { s: 0.5, p: [2.6, -0.4, -1.5], rY: Math.PI * 2.2, k: 0.52 },
  { s: 0.75, p: [-2.9, -1.0, -2.0], rY: Math.PI * 3.4, k: 0.42 },
  { s: 1.0, p: [1.8, -2.2, -3.0], rY: Math.PI * 4.6, k: 0.34 },
]
const smoothstep = (x) => x * x * (3 - 2 * x)
function getPose(s) {
  let a = WAYPOINTS[0],
    b = WAYPOINTS[WAYPOINTS.length - 1]
  for (let i = 0; i < WAYPOINTS.length - 1; i++) {
    if (s >= WAYPOINTS[i].s && s <= WAYPOINTS[i + 1].s) {
      a = WAYPOINTS[i]
      b = WAYPOINTS[i + 1]
      break
    }
  }
  const span = b.s - a.s || 1
  const t = smoothstep(Math.max(0, Math.min(1, (s - a.s) / span)))
  return {
    px: a.p[0] + (b.p[0] - a.p[0]) * t,
    py: a.p[1] + (b.p[1] - a.p[1]) * t,
    pz: a.p[2] + (b.p[2] - a.p[2]) * t,
    rY: a.rY + (b.rY - a.rY) * t,
    k: a.k + (b.k - a.k) * t,
  }
}

// + geometry + edge lines (rotated 45° externally → reads as X)
function plusGeo() {
  const shape = new THREE.Shape()
  const W = 1.0,
    T = 0.28
  shape.moveTo(-T, -W)
  shape.lineTo(T, -W)
  shape.lineTo(T, -T)
  shape.lineTo(W, -T)
  shape.lineTo(W, T)
  shape.lineTo(T, T)
  shape.lineTo(T, W)
  shape.lineTo(-T, W)
  shape.lineTo(-T, T)
  shape.lineTo(-W, T)
  shape.lineTo(-W, -T)
  shape.lineTo(-T, -T)
  shape.closePath()
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: 0.48,
    bevelEnabled: true,
    bevelThickness: 0.095,
    bevelSize: 0.075,
    bevelSegments: 16,
    curveSegments: 28,
  })
  g.center()
  g.computeVertexNormals()
  const edges = new THREE.EdgesGeometry(g, 22)
  return { g, edges }
}

// Spherical digital earth — Fibonacci dot sphere.
// Ocean: thinned for breathing space. Land: sparse, green-dominant palette.
function earthSphereGeometry(R = 2.0, N = 5600) {
  const positions = []
  const colors = []

  // Ocean (kept tight — only deep + shallow, mid band culled for breathing)
  const DEEP = new THREE.Color('#081628')
  const SHALLOW = new THREE.Color('#3a72a6')
  const SNOW = new THREE.Color('#eef0f3')

  // Land — emphasis on varied greens, a few warm accents
  const BEACH = new THREE.Color('#ead7a5')
  const SAND = new THREE.Color('#d9c084')
  const DUNE = new THREE.Color('#bf9c62')
  const LIME = new THREE.Color('#b4cf6e')
  const GRASS_LT = new THREE.Color('#8dba5f')
  const GRASS = new THREE.Color('#5d9a4e')
  const JADE = new THREE.Color('#408c5c')
  const FOREST = new THREE.Color('#2f6b36')
  const PINE = new THREE.Color('#254e2f')
  const DEEPWOOD = new THREE.Color('#173a22')
  const ROCK = new THREE.Color('#7d7262')

  const out = new THREE.Color()
  const golden = Math.PI * (3 - Math.sqrt(5))
  const SEA_LEVEL = 0.54

  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    const x = Math.cos(theta) * r
    const z = Math.sin(theta) * r

    const n1 =
      Math.sin(x * 2.1 + z * 1.3) * 0.5 + Math.cos(y * 2.8 + x * 1.2) * 0.35 + Math.sin(z * 3.6 + y * 0.9) * 0.3
    const n2 = Math.sin(x * 5.4 + y * 4.2) * 0.16 + Math.cos(z * 6.8 + x * 3.1) * 0.12
    const n3 = Math.sin(x * 12 + z * 9) * 0.05
    const elev = Math.max(0, Math.min(1, (n1 + n2 + n3 + 1.3) / 2.6))
    const lat = Math.abs(y)

    // Aridity (lower freq → big biome zones)
    const a1 = Math.sin(x * 1.6 + y * 1.1) * 0.55 + Math.cos(z * 1.4 + y * 0.7) * 0.45
    const a2 = Math.sin(x * 3.1 + z * 2.4) * 0.18
    const aridity = Math.max(0, Math.min(1, (a1 + a2 + 1) * 0.5))

    // Spatial density noise — drives thinning on both ocean and land
    const dN = Math.sin(x * 5.2 + y * 3.4) * 0.5 + Math.cos(z * 4.6 + x * 2.9) * 0.5
    const density = (dN + 1) * 0.5

    if (elev < SEA_LEVEL) {
      // Ocean: skip mid-depth points AND low-density clusters → less blue clutter
      const t = elev / SEA_LEVEL
      const isMid = t > 0.4 && t < 0.72 // middle band = redundant tone
      if (isMid) continue
      if (density < 0.38) continue // higher threshold thins blue overall
      // Keep only the two expressive ends — deep void / coastal shallow
      if (t <= 0.4) out.copy(DEEP)
      else out.copy(SHALLOW)
      if (lat > 0.82) out.lerp(SNOW, Math.min(1, (lat - 0.82) / 0.15))
    } else {
      // Land: sparse, but colored richly — greens dominate, sand is accent
      const t = (elev - SEA_LEVEL) / (1 - SEA_LEVEL)
      const retain = t < 0.08 ? 0.42 : 0.14
      if (density < 1 - retain) continue

      if (t < 0.08) {
        out.copy(BEACH).lerp(SAND, aridity * 0.8)
      } else if (aridity > 0.82) {
        // Rare arid patches
        if (t < 0.32) out.copy(SAND).lerp(DUNE, (aridity - 0.82) / 0.18)
        else out.copy(DUNE)
      } else {
        // Green family — 6 tones lerped across altitude
        if (t < 0.14) out.copy(LIME).lerp(GRASS_LT, t / 0.14)
        else if (t < 0.28) out.copy(GRASS_LT).lerp(GRASS, (t - 0.14) / 0.14)
        else if (t < 0.44) out.copy(GRASS).lerp(JADE, (t - 0.28) / 0.16)
        else if (t < 0.6) out.copy(JADE).lerp(FOREST, (t - 0.44) / 0.16)
        else if (t < 0.78) out.copy(FOREST).lerp(PINE, (t - 0.6) / 0.18)
        else out.copy(PINE).lerp(DEEPWOOD, Math.min(1, (t - 0.78) / 0.22))
        // Moisture-driven subtle shift: drier → a touch yellow-green
        if (aridity > 0.55) out.lerp(LIME, (aridity - 0.55) * 0.3)
      }
      if (t > 0.88) out.copy(ROCK).lerp(SNOW, (t - 0.88) / 0.12)
      if (lat > 0.82) out.lerp(SNOW, Math.min(1, (lat - 0.82) / 0.15))
    }

    positions.push(x * R, y * R, z * R)
    colors.push(out.r, out.g, out.b)
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  return geo
}

export function Sculpture({ scrollRef }) {
  const orbit = useRef() // carries scroll-waypoint pose for whole system
  const core = useRef() // + silhouette
  const globe = useRef() // lat/lon wireframe
  const state = useRef({ px: 0, py: 0, pz: 0, rY: 0, k: 1 })
  const hover = useRef(0) // 0..1 — proximity to globe in screen space
  const ptr = useRef({ x: 0, y: 0 }) // window-level NDC pointer (canvas is pointer-events:none)
  const drag = useRef({ active: false, lastX: 0, lastY: 0, vx: 0, vy: 0, yaw: 0, pitch: 0 })
  const { g: geoPlus, edges: edgesPlus } = useMemo(plusGeo, [])
  const earthGeo = useMemo(() => earthSphereGeometry(2.0, 5600), [])

  // Custom shader material — one shader handles the whole point cloud. Uniforms
  // push cursor direction + hover into GPU, so every point reacts per-frame
  // without CPU attribute rewrites. Lifts + brightens the hemisphere facing
  // the cursor like sunrise sweeping over a digital globe.
  const earthMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uHover: { value: 0 },
        uDir: { value: new THREE.Vector3(0, 0, 1) },
        uSize: { value: 0.05 },
        uPixelRatio: { value: typeof window !== 'undefined' ? window.devicePixelRatio : 1 },
      },
      vertexShader: /* glsl */ `
        uniform float uHover;
        uniform vec3 uDir;
        uniform float uSize;
        uniform float uPixelRatio;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vFocus;
        void main() {
          vec3 n = normalize(position);
          float alignment = max(0.0, dot(n, uDir));
          // Sharper falloff → focused spotlight, not diffuse wash
          float focus = pow(alignment, 5.0) * uHover;
          // Radial swell — near-cursor hemisphere subtly lifts outward
          vec3 displaced = position + n * (focus * 0.12);
          vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
          gl_Position = projectionMatrix * mv;
          // Crisper, larger dots at the focal point
          float sizeMul = 1.0 + focus * 1.2;
          gl_PointSize = uSize * sizeMul * (350.0 * uPixelRatio / -mv.z);
          vColor = color;
          vFocus = focus;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vFocus;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float edge = smoothstep(0.5, 0.38, d);
          // Interaction fades each point toward pure white — no color added,
          // just luminance. Unfocused points retain their earth colors.
          vec3 lit = mix(vColor, vec3(1.0), clamp(vFocus * 0.95, 0.0, 1.0));
          float alpha = (0.78 + vFocus * 0.22) * edge;
          gl_FragColor = vec4(lit, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
    })
  }, [])

  // Canvas container has pointer-events:none, so we read pointer from window.
  // pointermove → NDC for the Dawn Sweep shader. pointerdown while near the
  // globe → begin drag-rotation. Subsequent moves accumulate yaw/pitch.
  useEffect(() => {
    const onMove = (e) => {
      ptr.current.x = (e.clientX / window.innerWidth) * 2 - 1
      ptr.current.y = -(e.clientY / window.innerHeight) * 2 + 1
      const d = drag.current
      if (d.active) {
        const dxPx = e.clientX - d.lastX
        const dyPx = e.clientY - d.lastY
        d.lastX = e.clientX
        d.lastY = e.clientY
        const PX_TO_RAD = 0.006
        d.vx = dxPx * PX_TO_RAD
        d.vy = dyPx * PX_TO_RAD
        d.yaw += d.vx
        d.pitch += d.vy
      }
    }
    const onDown = (e) => {
      // only grab when cursor is already within the globe's proximity zone
      if (hover.current < 0.15) return
      drag.current.active = true
      drag.current.lastX = e.clientX
      drag.current.lastY = e.clientY
      drag.current.vx = 0
      drag.current.vy = 0
      document.documentElement.classList.add('is-grabbing')
    }
    const onUp = () => {
      drag.current.active = false
      document.documentElement.classList.remove('is-grabbing')
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [])

  useFrame(({ clock, camera }) => {
    const s = Math.max(0, Math.min(1, scrollRef?.current ?? 0))
    const target = getPose(s)
    const cur = state.current
    const lerp = 0.08
    cur.px += (target.px - cur.px) * lerp
    cur.py += (target.py - cur.py) * lerp
    cur.pz += (target.pz - cur.pz) * lerp
    cur.rY += (target.rY - cur.rY) * lerp
    cur.k += (target.k - cur.k) * lerp

    const t = clock.elapsedTime
    const breathe = 1 + Math.sin(t * 0.6) * 0.01
    const pointer = ptr.current

    if (orbit.current) {
      const X_OFFSET = 0.9 // nudge the whole sculpture to the right
      const GLOBAL_SCALE = 0.7 // shrink entire sculpture 30%
      orbit.current.position.set(cur.px + X_OFFSET, cur.py, cur.pz)
      orbit.current.rotation.y = cur.rY * 0.25 + Math.sin(t * 0.1) * 0.08
      orbit.current.rotation.x = 0
      orbit.current.scale.setScalar(cur.k * breathe * GLOBAL_SCALE)
    }

    if (core.current) {
      core.current.rotation.y = t * 0.22
      core.current.rotation.x = Math.sin(t * 0.22) * 0.06
      core.current.rotation.z = Math.PI / 4
    }

    // Cursor proximity to globe — measured in NDC (screen space).
    let dx = 0,
      dy = 0
    if (orbit.current) {
      const v = orbit.current.position.clone().project(camera)
      dx = pointer.x - v.x
      dy = pointer.y - v.y
      const d = Math.hypot(dx, dy)
      const THRESH = 0.42 // NDC radius considered "near"
      const targetHover = Math.max(0, Math.min(1, 1 - d / THRESH))
      hover.current += (targetHover - hover.current) * 0.12
    }
    const h = hover.current

    // Rotation — user-driven yaw/pitch with momentum + idle auto-spin.
    if (globe.current) {
      const d = drag.current
      if (!d.active) {
        d.yaw += d.vx
        d.pitch += d.vy
        d.vx *= 0.92
        d.vy *= 0.92
        d.yaw += 0.00133
      }
      const MAX_PITCH = 1.05
      if (d.pitch > MAX_PITCH) d.pitch = MAX_PITCH
      if (d.pitch < -MAX_PITCH) d.pitch = -MAX_PITCH
      globe.current.rotation.y = d.yaw
      globe.current.rotation.x = 0.24 + d.pitch + Math.sin(t * 0.2) * 0.04 * (d.active ? 0 : 1)
    }

    // Dawn Sweep — pass the cursor's 3D direction (in globe-local space) + hover
    // amount to the earth shader.
    if (globe.current && earthMaterial) {
      const globeWorld = new THREE.Vector3()
      globe.current.getWorldPosition(globeWorld)
      const toCam = camera.position.clone().sub(globeWorld).normalize()
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion)
      const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion)
      const STRENGTH = 1.4
      const worldDir = toCam
        .add(right.multiplyScalar(dx * STRENGTH))
        .add(up.multiplyScalar(dy * STRENGTH))
        .normalize()
      const q = new THREE.Quaternion()
      globe.current.getWorldQuaternion(q)
      const localDir = worldDir.applyQuaternion(q.invert())
      earthMaterial.uniforms.uDir.value.copy(localDir)
      earthMaterial.uniforms.uHover.value = h
    }
  })

  return (
    <>
      <PerspectiveCamera makeDefault fov={36} position={[0, 0, 6]} />

      {/* Bright white-space lighting — clean, airy, modern */}
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 6, 4]} intensity={0.85} color='#ffffff' />
      <directionalLight position={[-5, 3, -2]} intensity={0.35} color='#ffffff' />
      <directionalLight position={[0, -4, 3]} intensity={0.22} color='#ffffff' />
      <pointLight position={[0, 0, 4]} intensity={0.3} color='#ffffff' />

      <Environment preset='studio' environmentIntensity={0.55} />

      <group ref={orbit}>
        {/* Core "+" — transparent black glass + white edge lines */}
        <group ref={core}>
          <mesh geometry={geoPlus}>
            <meshPhysicalMaterial
              color='#050507'
              transmission={0.95}
              thickness={1.4}
              roughness={0.06}
              ior={1.55}
              clearcoat={1.0}
              clearcoatRoughness={0.04}
              attenuationColor='#020203'
              attenuationDistance={0.5}
              envMapIntensity={0.7}
              reflectivity={0.35}
              transparent
            />
          </mesh>
          <lineSegments geometry={edgesPlus}>
            <lineBasicMaterial color='#ffffff' />
          </lineSegments>
        </group>

        {/* Digital earth — points driven by a custom shader (Dawn Sweep) */}
        <group ref={globe}>
          <points geometry={earthGeo} material={earthMaterial} />
        </group>
      </group>

      <EffectComposer multisampling={4} disableNormalPass>
        <Bloom intensity={0.1} luminanceThreshold={0.92} luminanceSmoothing={0.7} mipmapBlur />
      </EffectComposer>
    </>
  )
}
