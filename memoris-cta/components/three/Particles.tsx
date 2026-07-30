'use client'

/**
 * Particles — ambient floating points using InstancedMesh.
 * Max 500 particles per Three.js rules.
 * Signal Orange tint at very low opacity.
 * Each particle has a unique drift speed and direction.
 */

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticlesProps {
  count?: number
}

export default function Particles({ count = 200 }: ParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)

  // Generate initial positions and velocities once
  const { positions, velocities } = useMemo(() => {
    const positions: THREE.Vector3[] = []
    const velocities: THREE.Vector2[] = []

    for (let i = 0; i < count; i++) {
      positions.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 2.4,
          (Math.random() - 0.5) * 2.4,
          0.02
        )
      )
      velocities.push(
        new THREE.Vector2(
          (Math.random() - 0.5) * 0.0004,
          (Math.random() - 0.5) * 0.0004
        )
      )
    }

    return { positions, velocities }
  }, [count])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame(() => {
    if (!meshRef.current) return

    for (let i = 0; i < count; i++) {
      positions[i].x += velocities[i].x
      positions[i].y += velocities[i].y

      // Wrap around edges
      if (positions[i].x > 1.2) positions[i].x = -1.2
      if (positions[i].x < -1.2) positions[i].x = 1.2
      if (positions[i].y > 1.2) positions[i].y = -1.2
      if (positions[i].y < -1.2) positions[i].y = 1.2

      dummy.position.copy(positions[i])
      dummy.scale.setScalar(0.003 + Math.random() * 0.003)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }

    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <circleGeometry args={[1, 6]} />
      <meshBasicMaterial
        color="#f73b20"
        transparent
        opacity={0.12}
        depthWrite={false}
      />
    </instancedMesh>
  )
}
