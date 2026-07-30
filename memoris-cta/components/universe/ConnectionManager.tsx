'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { QuadraticBezierLine } from '@react-three/drei'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import * as THREE from 'three'

interface ConnectionProps {
  start: [number, number, number]
  end: [number, number, number]
  mid?: [number, number, number]
  color?: string
  opacity?: number
}

// In a real app with refs, you would pass refs to ConnectionManager and track their positions frame-by-frame.
// For this visual storytelling, we use fixed spatial coordinates that align with the initial KnowledgeObject positions.
export default function ConnectionManager() {
  const prefersReduced = useReducedMotion()
  const matRef1 = useRef<THREE.LineBasicMaterial>(null)
  const matRef2 = useRef<THREE.LineBasicMaterial>(null)
  const matRef3 = useRef<THREE.LineBasicMaterial>(null)

  useFrame((state) => {
    if (prefersReduced) return
    const t = state.clock.elapsedTime
    
    // Very subtle pulsing of the lines
    if (matRef1.current) matRef1.current.opacity = 0.2 + Math.sin(t * 2) * 0.1
    if (matRef2.current) matRef2.current.opacity = 0.15 + Math.cos(t * 1.5) * 0.1
    if (matRef3.current) matRef3.current.opacity = 0.3 + Math.sin(t * 3) * 0.15
  })

  // Start points approximate the AI Tags, End points approximate the code/screenshot nodes
  return (
    <group position={[2.5, 0, 0]}>
      <QuadraticBezierLine
        start={[0.5, 1, 0.8]}   // tag-react
        end={[-2, 1.5, -1]}     // bookmark
        mid={[-0.5, 1.8, 0]}
        color="#f73b20"
        lineWidth={1.5}
        transparent
        opacity={0}
        ref={matRef1 as any}
      />
      <QuadraticBezierLine
        start={[2, 0.5, 1.2]}   // tag-rag
        end={[1.5, 2, 0.5]}     // screenshot
        mid={[2.2, 1.5, 1]}
        color="#f73b20"
        lineWidth={1.5}
        transparent
        opacity={0}
        ref={matRef2 as any}
      />
      <QuadraticBezierLine
        start={[2, 0.5, 1.2]}   // tag-rag
        end={[2.5, -1.5, 1]}    // code
        mid={[3, -0.5, 1.5]}
        color="#f73b20"
        lineWidth={1.5}
        transparent
        opacity={0}
        ref={matRef3 as any}
      />
    </group>
  )
}
