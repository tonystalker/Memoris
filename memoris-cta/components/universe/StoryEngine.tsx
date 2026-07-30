'use client'

import { useRef, ReactNode, Children, cloneElement, isValidElement } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useUniverseStore } from '@/components/universe/UniverseStore'

interface StoryEngineProps {
  children: ReactNode
}

export default function StoryEngine({ children }: StoryEngineProps) {
  const prefersReduced = useReducedMotion()
  const activeChapter = useUniverseStore(state => state.activeChapter)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  
  // Create refs for each child to animate them directly via GSAP
  const nodeRefs = useRef<Record<string, any>>({})
  
  // Provide refs to children
  const childrenWithRefs = Children.map(children, (child) => {
    if (isValidElement(child)) {
      const element = child as React.ReactElement<any>
      if (element.props.id) {
        return cloneElement(element, {
          ref: (el: any) => {
            if (el) nodeRefs.current[element.props.id] = el
          }
        })
      }
    }
    return child
  })

  useGSAP(() => {
    if (prefersReduced) {
      // If reduced motion is preferred, ensure all elements are visible statically
      gsap.set('.will-animate', { opacity: 1, scale: 1 })
      return
    }
    
    if (Object.keys(nodeRefs.current).length === 0) return

    const tl = gsap.timeline({ paused: true })
    tlRef.current = tl
    
    // Wait for a tiny tick to ensure HTML nodes are mounted in their portal
    const timer = setTimeout(() => {
      // Quick helper to grab DOM elements and groups
      const getDom = (id: string) => nodeRefs.current[id]?.dom
      const getGroup = (id: string) => nodeRefs.current[id]?.group
      
      // Initialize
      const domElements = Object.values(nodeRefs.current).map(n => n.dom).filter(Boolean)
      gsap.set(domElements, { opacity: 0, scale: 0.9 })
      
      // Ensure all 3D groups start slightly further back or zoomed
      const groups = Object.values(nodeRefs.current).map(n => n.group).filter(Boolean)
      const groupScales = groups.map(g => g.scale)
      gsap.set(groupScales, { x: 0.8, y: 0.8, z: 0.8 })

      tl.addLabel('HERO', 0)

      // CAPTURE PHASE
      tl.addLabel('CAPTURE', 1.0)
      tl.to(getGroup('bookmark')?.position, { z: "+=1", duration: 1.5, ease: "power2.out" }, 1.0)
        .to(getDom('bookmark'), { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.2)" }, 1.0)
        
        .to(getGroup('screenshot')?.position, { z: "+=1", duration: 1.5, ease: "power2.out" }, 1.5)
        .to(getDom('screenshot'), { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.2)" }, 1.5)

        .to(getGroup('code')?.position, { z: "+=1", duration: 1.5, ease: "power2.out" }, 2.0)
        .to(getDom('code'), { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.2)" }, 2.0)

      // UNDERSTAND PHASE
      tl.addLabel('UNDERSTAND', 4.0)
      tl.to(document.querySelector('#ocr-scanline'), { opacity: 1, duration: 0.3 }, 4.0)
        .to(document.querySelector('#ocr-scanline'), { top: '100%', duration: 1.5, ease: "linear" }, 4.0)
        .to(document.querySelector('#ocr-scanline'), { opacity: 0, duration: 0.3 }, 5.5)
        
        // Tags pop out
        .to(getDom('tag-react'), { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.5)" }, 4.5)
        .to(getDom('tag-rag'), { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.5)" }, 4.7)
        
      // CONNECT PHASE
      tl.addLabel('CONNECT', 6.0)
      tl.to(groups, { 
        x: (i, el) => el.position.x * 0.8,
        y: (i, el) => el.position.y * 0.8, 
        duration: 3, 
        ease: "power2.inOut" 
      }, 6.0)

      // SEARCH PHASE
      tl.addLabel('SEARCH', 9.0)
      tl.to(getGroup('search')?.position, { z: "+=0.5", duration: 1.5, ease: "power3.out" }, 9.0)
        .to(getDom('search'), { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.2)" }, 9.0)
        
        // Dim irrelevant nodes
        .to([getDom('code'), getDom('tag-react')].filter(Boolean), { opacity: 0.3, duration: 1 }, 9.5)
        
        // Highlight matching nodes
        .to(getDom('screenshot'), { scale: 1.05, boxShadow: '0 0 20px rgba(247,59,32,0.4)', duration: 0.6 }, 10.0)
        .to(getDom('bookmark'), { scale: 1.05, boxShadow: '0 0 20px rgba(247,59,32,0.4)', duration: 0.6 }, 10.2)
        
        // Reveal search results
        .to(document.querySelector('#search-results'), { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 10.5)
      
      // We will tween the playhead to the starting chapter once initialized
      gsap.to(tl, { time: tl.labels[activeChapter] || 0, duration: 1.5, ease: "power3.inOut" })
        
    }, 100)
    
    return () => {
      clearTimeout(timer)
      tl.kill()
    }
      
  }, { dependencies: [prefersReduced] })

  // Animate playhead when chapter changes
  useGSAP(() => {
    if (tlRef.current && tlRef.current.labels[activeChapter] !== undefined) {
      gsap.to(tlRef.current, { 
        time: tlRef.current.labels[activeChapter], 
        duration: 1.5, 
        ease: "power3.inOut" 
      })
    }
  }, { dependencies: [activeChapter] })

  return <>{childrenWithRefs}</>
}
