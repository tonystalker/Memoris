'use client'

/**
 * BackgroundScene — Fixed full-screen Three.js canvas behind all content.
 * z-index: -1. Loaded lazily — does not block LCP.
 *
 * Architecture (per implementation plan):
 *   BackgroundScene
 *   ├── ShaderPlane   — animated gradient + noise
 *   ├── LightBlob     — mouse-reactive soft light
 *   └── Particles     — ambient floating points (≤ 500)
 *
 * Three.js rules:
 *   - Orthographic camera
 *   - No GLTF, no heavy meshes
 *   - Shader materials only
 *   - Max 500 particles
 */

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import ShaderPlane from './ShaderPlane'
import LightBlob from './LightBlob'
import Particles from './Particles'

export default function BackgroundScene() {
  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      <Canvas
        orthographic
        camera={{ zoom: 1, near: 0.1, far: 100, position: [0, 0, 1] }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ShaderPlane />
          <LightBlob />
          <Particles count={200} />
        </Suspense>
      </Canvas>
    </div>
  )
}
