'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import * as THREE from 'three'
import { Sculpture } from './Sculpture'

export default function SculptureCanvas({ scrollRef }) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      onCreated={(state) => (state.gl.toneMapping = THREE.AgXToneMapping)}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <Sculpture scrollRef={scrollRef} />
      </Suspense>
    </Canvas>
  )
}
