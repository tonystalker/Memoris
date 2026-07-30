'use client'

import { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { buildCardFloat } from '@/animations/hero'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function HeroWorkspace() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouse = useMousePosition()
  const prefersReduced = useReducedMotion()
  const itemsRef = useRef<HTMLDivElement[]>([])

  const setItemRef = (el: HTMLDivElement | null) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el)
    }
  }

  useGSAP(() => {
    if (prefersReduced || itemsRef.current.length === 0) return
    
    itemsRef.current.forEach((el, index) => {
      buildCardFloat(el, {
        amplitude: 8 + (index * 4), 
        duration: 6 + (index * 1.5), 
        delay: index * 0.5 
      })
    })
  }, { scope: containerRef })

  useEffect(() => {
    if (prefersReduced) return
    itemsRef.current.forEach((el, i) => {
      const depth = (i + 1) * 0.3
      const rotX = (mouse.y - 0.5) * -8 * depth
      const rotY = (mouse.x - 0.5) * 8 * depth
      const translateX = (mouse.x - 0.5) * -20 * depth
      const translateY = (mouse.y - 0.5) * -20 * depth
      
      el.style.transform = `${el.style.transform.replace(/rotateX.*|translate\(.*/, '')} translate(${translateX}px, ${translateY}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`
    })
  }, [mouse, prefersReduced])

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-full flex items-center justify-center" 
      style={{ perspective: 1000 }}
      id="hero-cards"
      aria-hidden="true"
    >
      {/* Central Search / Result Panel */}
      <div 
        ref={setItemRef}
        className="absolute z-20 rounded-[16px] bg-[rgba(255,255,255,0.1)] backdrop-blur-[30px] p-4 w-[340px] will-animate opacity-0"
        style={{
          boxShadow: 'var(--shadow-lg)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[rgba(54,8,2,0.05)]">
          <div className="w-8 h-8 rounded-full bg-[rgba(247,59,32,0.1)] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="6" cy="6" r="4.5" stroke="#f73b20" strokeWidth="1.5" />
              <path d="M9.5 9.5l3 3" stroke="#f73b20" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <div className="text-[13px] font-medium text-ink-roast">Search Knowledge</div>
            <div className="text-[11px] text-ash-grey">"semantic vector search"</div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="p-3 rounded-[12px] bg-[rgba(54,8,2,0.02)] flex gap-3">
            <div className="w-1 h-full bg-signal-orange rounded-full shrink-0" />
            <div>
              <div className="text-[12px] font-medium text-ink-roast mb-1">Architecture Doc</div>
              <div className="text-[11px] text-ink-roast opacity-60 leading-relaxed">Embeddings are stored in pgvector and queried via...</div>
            </div>
          </div>
          <div className="p-3 rounded-[12px] bg-[rgba(54,8,2,0.02)] flex gap-3 opacity-60">
            <div className="w-1 h-full bg-ash-grey rounded-full shrink-0" />
            <div>
              <div className="text-[12px] font-medium text-ink-roast mb-1">X Thread (Bookmark)</div>
              <div className="text-[11px] text-ink-roast opacity-60 leading-relaxed">Why vector databases are becoming standard...</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Code Snippet (Top Right) */}
      <div 
        ref={setItemRef}
        className="absolute z-30 right-[-5%] top-[15%] rounded-[16px] bg-carbon-black p-4 w-[240px] will-animate opacity-0"
        style={{
          boxShadow: 'var(--shadow-lg)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="flex gap-1.5 mb-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
        </div>
        <div className="font-mono text-[11px] text-[#d4d4d4] leading-relaxed">
          <span className="text-[#569cd6]">const</span> results = <span className="text-[#569cd6]">await</span> db.query(
          <br/>
          &nbsp;&nbsp;<span className="text-[#ce9178]">'semantic_search'</span>,
          <br/>
          &nbsp;&nbsp;vectorized_input
          <br/>
          )
        </div>
      </div>

      {/* Extracted Tags (Bottom Right) */}
      <div 
        ref={setItemRef}
        className="absolute z-40 right-[10%] bottom-[10%] rounded-[16px] bg-citrus-wash p-4 w-[190px] will-animate opacity-0"
        style={{
          boxShadow: 'var(--shadow-md)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="text-[11px] font-medium text-ink-roast mb-2 flex items-center gap-1.5 uppercase tracking-wide">
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
             <path d="M7 1v12M1 7h12" stroke="#f73b20" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Extracted Tags
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="px-2 py-1 rounded-[6px] bg-white text-[10px] text-ink-roast shadow-sm font-medium">AI Agents</span>
          <span className="px-2 py-1 rounded-[6px] bg-white text-[10px] text-ink-roast shadow-sm font-medium">Postgres</span>
          <span className="px-2 py-1 rounded-[6px] bg-white text-[10px] text-ink-roast shadow-sm font-medium">RAG</span>
        </div>
      </div>

      {/* Semantic Node (Bottom Left) */}
      <div 
        ref={setItemRef}
        className="absolute z-10 left-[5%] bottom-[20%] rounded-full bg-mint-wash p-3 w-16 h-16 flex items-center justify-center will-animate opacity-0"
        style={{
          boxShadow: 'var(--shadow-md)',
          transformStyle: 'preserve-3d',
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
           <circle cx="12" cy="12" r="4" stroke="#f73b20" strokeWidth="1.5" />
           <path d="M12 4v4M12 16v4M4 12h4M16 12h4" stroke="#f73b20" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Semantic Node 2 (Top Left) */}
      <div 
        ref={setItemRef}
        className="absolute z-10 left-[15%] top-[15%] rounded-full bg-linen-blush p-3 w-12 h-12 flex items-center justify-center will-animate opacity-0"
        style={{
          boxShadow: 'var(--shadow-md)',
          transformStyle: 'preserve-3d',
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
           <rect x="4" y="4" width="16" height="16" rx="2" stroke="#f73b20" strokeWidth="2" />
        </svg>
      </div>
      
      {/* Connector lines (SVG background) */}
      <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-10" viewBox="0 0 400 400" fill="none">
        <path d="M100 100 Q 200 150 200 200" stroke="#f73b20" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M200 200 Q 280 250 300 320" stroke="#f73b20" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M80 300 Q 150 250 200 200" stroke="#f73b20" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
    </div>
  )
}
