'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function AmbientSystem() {
  const prefersReduced = useReducedMotion()

  return (
    <>
      {/* 
        Soft post-processing Bloom.
        We only want a very subtle glow on extremely bright objects (like our lines or search results).
      */}
      <EffectComposer>
        <Bloom 
          luminanceThreshold={1} 
          mipmapBlur 
          intensity={0.5} 
        />
      </EffectComposer>
      
      {/* 
        In a full implementation, we could add instanced particles here.
        For now, the CSS background in page.tsx provides the ambient noise and gradients.
      */}
    </>
  )
}
