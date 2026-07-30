'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function FeatureAITags() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !containerRef.current) return
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 })
    
    const scanline = containerRef.current.querySelector('.ai-scanline')
    const tags = containerRef.current.querySelectorAll('.ai-tag')
    const pulse = containerRef.current.querySelector('.ai-pulse')
    
    tl.set(scanline, { top: '0%', opacity: 0 })
      .set(tags, { scale: 0.8, opacity: 0, y: 10 })
      .set(pulse, { scale: 0.5, opacity: 0 })
      
      // Scanning animation
      .to(scanline, { opacity: 1, duration: 0.2 })
      .to(scanline, { top: '100%', duration: 1.5, ease: 'linear' })
      .to(scanline, { opacity: 0, duration: 0.2 })
      
      // AI Processing pulse
      .to(pulse, { scale: 1.5, opacity: 0.5, duration: 0.4, yoyo: true, repeat: 1 }, '-=0.2')
      
      // Tags pop out
      .to(tags, { 
        scale: 1, 
        opacity: 1, 
        y: 0, 
        duration: 0.4, 
        stagger: 0.1, 
        ease: 'back.out(1.5)' 
      })
      
      // Hold and reset
      .to(tags, { opacity: 0, y: -10, duration: 0.3, stagger: 0.05, delay: 2 })

  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="relative w-full h-full rounded-[16px] bg-[#f5ffbb] overflow-hidden flex items-center justify-center p-6 shadow-inner">
      <div className="relative w-full max-w-[280px]">
        {/* Mock Screenshot Image */}
        <div className="w-full bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-3 relative overflow-hidden">
          {/* Skeleton Content */}
          <div className="space-y-3 opacity-50">
            <div className="h-4 w-3/4 bg-gray-200 rounded" />
            <div className="space-y-2">
              <div className="h-2 w-full bg-gray-100 rounded" />
              <div className="h-2 w-full bg-gray-100 rounded" />
              <div className="h-2 w-4/5 bg-gray-100 rounded" />
            </div>
            <div className="h-24 w-full bg-gray-100 rounded-lg flex items-center justify-center mt-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
          </div>

          {/* Scanner Line */}
          <div className="ai-scanline absolute left-0 w-full h-[2px] bg-signal-orange shadow-[0_0_8px_2px_rgba(247,59,32,0.4)] z-10" />
        </div>

        {/* AI Pulse */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-signal-orange ai-pulse pointer-events-none mix-blend-multiply" />

        {/* Extracted Tags Overlay */}
        <div className="absolute -right-4 -bottom-4 flex flex-col gap-2 z-20">
          <div className="ai-tag bg-white px-3 py-1.5 rounded-lg shadow-lg border border-gray-100 text-[11px] font-medium text-ink-roast flex items-center gap-1.5 transform-origin-left">
            <span className="text-signal-orange">#</span> Design System
          </div>
          <div className="ai-tag bg-white px-3 py-1.5 rounded-lg shadow-lg border border-gray-100 text-[11px] font-medium text-ink-roast flex items-center gap-1.5 transform-origin-left ml-4">
            <span className="text-signal-orange">#</span> Architecture
          </div>
          <div className="ai-tag bg-white px-3 py-1.5 rounded-lg shadow-lg border border-gray-100 text-[11px] font-medium text-ink-roast flex items-center gap-1.5 transform-origin-left ml-2">
            <span className="text-signal-orange">#</span> UI Components
          </div>
        </div>
      </div>
    </div>
  )
}
