'use client'

import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import Scene from './Scene'

export default function KnowledgeUniverse() {
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)

  // Delay rendering R3F until client mount to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // If user prefers reduced motion, we could render a static image here
  // But for now, we'll just let the scene render without the timeline animation
  
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 25 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      </div>
    </div>
  )
}
