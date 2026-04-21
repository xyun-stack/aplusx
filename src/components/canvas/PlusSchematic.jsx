'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

// ═══════════════════════════════════════════════════════
// A+X "+" SCHEMATIC — clean specimen, no noise
// ═══════════════════════════════════════════════════════

function plusShape() {
  const s = new THREE.Shape()
  const W = 1.0,
    T = 0.28
  s.moveTo(-T, -W)
  s.lineTo(T, -W)
  s.lineTo(T, -T)
  s.lineTo(W, -T)
  s.lineTo(W, T)
  s.lineTo(T, T)
  s.lineTo(T, W)
  s.lineTo(-T, W)
  s.lineTo(-T, T)
  s.lineTo(-W, T)
  s.lineTo(-W, -T)
  s.lineTo(-T, -T)
  s.closePath()
  return s
}

function useGeo() {
  return useMemo(() => {
    const shape = plusShape()
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 4,
      curveSegments: 8,
    })
    geo.center()
    const edges = new THREE.EdgesGeometry(geo, 25)
    return { geo, edges }
  }, [])
}

export function PlusSchematic() {
  const main = useRef()
  const { geo, edges } = useGeo()

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    if (main.current) {
      main.current.rotation.y = t * 0.22
      main.current.rotation.x = Math.sin(t * 0.25) * 0.1 + pointer.y * 0.15
      main.current.rotation.z = Math.PI / 4 + pointer.x * 0.06
    }
  })

  return (
    <>
      <PerspectiveCamera makeDefault fov={34} position={[0, 0, 4.2]} />

      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 3]} intensity={1.4} />
      <directionalLight position={[-3, -2, 2]} intensity={0.35} color='#0080ff' />
      <pointLight position={[0, 0, 3]} intensity={0.4} />

      {/* Single solid "+" (45° → X). 30% reduced from 1.25 → 0.875 */}
      <group ref={main} scale={0.875}>
        <mesh geometry={geo}>
          <meshStandardMaterial color='#0a0a0a' roughness={0.5} metalness={0.15} />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color='#ffffff' />
        </lineSegments>
      </group>
    </>
  )
}
