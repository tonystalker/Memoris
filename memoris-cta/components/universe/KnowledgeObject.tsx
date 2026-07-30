'use client'

import { useRef, ReactNode, forwardRef, useImperativeHandle } from 'react'
import { Group } from 'three'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface KnowledgeObjectProps {
  id: string
  children: ReactNode
  position?: [number, number, number]
  rotation?: [number, number, number]
  floatAmplitude?: number
  floatSpeed?: number
  isHidden?: boolean
}

export interface KnowledgeObjectRef {
  group: Group | null
  dom: HTMLDivElement | null
  id: string
}

const KnowledgeObject = forwardRef<KnowledgeObjectRef, KnowledgeObjectProps>(
  ({ id, children, position = [0, 0, 0], rotation = [0, 0, 0], floatAmplitude = 0.1, floatSpeed = 1, isHidden = false }, ref) => {
    const groupRef = useRef<Group>(null)
    const domRef = useRef<HTMLDivElement>(null)
    const prefersReduced = useReducedMotion()
    
    // Randomize initial phase so they don't move together
    const phaseOffset = useRef(Math.random() * Math.PI * 2)

    useImperativeHandle(ref, () => ({
      get group() { return groupRef.current },
      get dom() { return domRef.current },
      id
    }))

    useFrame((state) => {
      if (prefersReduced || !groupRef.current) return
      
      const t = state.clock.elapsedTime * floatSpeed + phaseOffset.current
      groupRef.current.position.y = position[1] + Math.sin(t) * floatAmplitude
      groupRef.current.rotation.x = rotation[0] + Math.sin(t * 0.5) * (floatAmplitude * 0.2)
      groupRef.current.rotation.z = rotation[2] + Math.cos(t * 0.8) * (floatAmplitude * 0.1)
    })

    return (
      <group 
        ref={groupRef} 
        position={position} 
        rotation={rotation}
        visible={!isHidden}
      >
        <Html 
          transform 
          occlude="blending"
          style={{
            // Keep DOM elements interactive but prevent them from blocking the whole screen
            pointerEvents: 'auto',
            // Default styling for nodes
            opacity: isHidden ? 0 : 1,
            transition: 'opacity 0.3s ease'
          }}
        >
          <div ref={domRef} data-node-id={id} className="relative will-animate">
            {children}
          </div>
        </Html>
      </group>
    )
  }
)

KnowledgeObject.displayName = 'KnowledgeObject'
export default KnowledgeObject
