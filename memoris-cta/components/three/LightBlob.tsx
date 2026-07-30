'use client'

/**
 * LightBlob — soft radial light blob that lazily follows the mouse.
 * Rendered as a transparent sphere with additive blending.
 * Max opacity: 0.06 — subtle ambient glow, not a spotlight.
 */

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function LightBlob() {
  const meshRef = useRef<THREE.Mesh>(null)
  const target = useRef(new THREE.Vector3(0, 0, 0))

  useFrame(({ pointer }) => {
    if (!meshRef.current) return

    // Convert normalized pointer to world coords (orthographic, zoom=1)
    target.current.set(pointer.x, pointer.y, 0)

    // Lazy lerp for inertia
    meshRef.current.position.lerp(target.current, 0.04)
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0.01]}>
      <circleGeometry args={[0.6, 32]} />
      <meshBasicMaterial
        color="#f73b20"
        transparent
        opacity={0.035}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}
