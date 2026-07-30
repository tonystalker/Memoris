'use client'

import { useRef } from 'react'
import { Group } from 'three'
import { useFrame } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import AmbientSystem from './AmbientSystem'
import CameraDirector from './CameraDirector'
import StoryEngine from './StoryEngine'
import ConnectionManager from './ConnectionManager'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import KnowledgeObject from './KnowledgeObject'

// Import objects
import BookmarkNode from './objects/BookmarkNode'
import ScreenshotNode from './objects/ScreenshotNode'
import CodeSnippetNode from './objects/CodeSnippetNode'
import SearchNode from './objects/SearchNode'
import AITagNode from './objects/AITagNode'

export default function Scene() {
  const groupRef = useRef<Group>(null)
  const mouse = useMousePosition()
  const prefersReduced = useReducedMotion()

  // Subtle mouse parallax for the entire cluster
  useFrame(() => {
    if (prefersReduced || !groupRef.current) return
    
    // Interpolate towards mouse target
    const targetX = (mouse.y - 0.5) * 0.15
    const targetY = (mouse.x - 0.5) * 0.15
    
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05
  })

  return (
    <>
      <CameraDirector />
      <AmbientSystem />
      
      <Environment preset="city" />
      
      {/* Studio Lighting */}
      <ambientLight intensity={0.6} color="#fffdfa" />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" castShadow />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#f73b20" />

      {/* Main Knowledge Cluster */}
      <group ref={groupRef} position={[2.5, 0, 0]}>
        <StoryEngine>
          <KnowledgeObject id="bookmark" position={[-2, 1.5, -1]} rotation={[0, 0, -0.05]} floatAmplitude={0.1}>
            <BookmarkNode />
          </KnowledgeObject>
          
          <KnowledgeObject id="screenshot" position={[1.5, 2, 0.5]} rotation={[0.05, -0.1, 0.02]} floatAmplitude={0.15}>
            <ScreenshotNode />
          </KnowledgeObject>
          
          <KnowledgeObject id="code" position={[2.5, -1.5, 1]} rotation={[-0.05, -0.15, -0.05]} floatAmplitude={0.12}>
            <CodeSnippetNode />
          </KnowledgeObject>

          <KnowledgeObject id="search" position={[-0.5, -0.5, 2]} rotation={[0, 0.05, 0]} floatAmplitude={0.08} isHidden>
            <SearchNode />
          </KnowledgeObject>

          {/* AI Tags */}
          <KnowledgeObject id="tag-react" position={[0.5, 1, 0.8]} floatAmplitude={0.05} isHidden>
            <AITagNode label="React" />
          </KnowledgeObject>
          <KnowledgeObject id="tag-rag" position={[2, 0.5, 1.2]} floatAmplitude={0.06} isHidden>
            <AITagNode label="RAG" />
          </KnowledgeObject>
          
          <ConnectionManager />
        </StoryEngine>
      </group>
    </>
  )
}
