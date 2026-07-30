'use client'

import { useFrame } from '@react-three/fiber'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useUniverseStore, Chapter } from '@/components/universe/UniverseStore'
import * as THREE from 'three'

const CHAPTER_CAMERAS: Record<Chapter, [number, number, number]> = {
  HERO: [0, 0, 15],
  CAPTURE: [2, 0, 18],
  UNDERSTAND: [0, -1, 14],
  CONNECT: [0, 0, 20],
  SEARCH: [0, 0, 10],
  UNIVERSE: [0, 0, 30] // Massive zoom out
}

export default function CameraDirector() {
  const prefersReduced = useReducedMotion()
  const activeChapter = useUniverseStore(state => state.activeChapter)
  const targetPos = new THREE.Vector3(...CHAPTER_CAMERAS[activeChapter])

  useFrame((state) => {
    if (prefersReduced) return
    // Very slow cinematic breathing
    const t = state.clock.elapsedTime
    
    // Lerp towards the chapter target (smooth transition)
    state.camera.position.lerp(targetPos, 0.05)
    
    // Add tiny orbit/breathing on top of the interpolated position
    state.camera.position.x += Math.sin(t * 0.1) * 0.02
    state.camera.position.y += Math.cos(t * 0.1) * 0.02
    state.camera.position.z += Math.sin(t * 0.05) * 0.05
    
    state.camera.lookAt(0, 0, 0)
  })

  return null
}
