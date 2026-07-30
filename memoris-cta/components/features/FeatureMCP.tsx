'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function FeatureMCP() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !containerRef.current) return
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 })
    
    const packets = containerRef.current.querySelectorAll('.data-packet')
    const pulseLines = containerRef.current.querySelectorAll('.pulse-line')
    const logos = containerRef.current.querySelectorAll('.agent-logo')
    
    tl.set(packets, { scale: 0, opacity: 0 })
      .set(pulseLines, { strokeDashoffset: 100 })
      
      // Data flows out of Memoris
      .to(pulseLines, { strokeDashoffset: 0, duration: 1.5, ease: 'power1.inOut' })
      .to(packets, { 
        scale: 1, 
        opacity: 1, 
        duration: 0.4, 
        stagger: 0.2, 
        ease: 'back.out(2)' 
      }, '-=1.2')
      
      // Agent logos react
      .to(logos, { scale: 1.1, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.2 }, '-=1.0')
      
      // Hold and reset
      .to(packets, { scale: 0, opacity: 0, duration: 0.3, stagger: 0.1, delay: 1.5 })
      .set(pulseLines, { strokeDashoffset: 100 })

  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="relative w-full h-full rounded-[16px] bg-[#bcffbb] overflow-hidden flex items-center justify-center p-6 shadow-inner">
      <div className="relative w-full max-w-[280px] h-[200px]">
        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 280 200" fill="none">
          <path d="M140 100 L 70 40" stroke="rgba(54,8,2,0.1)" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M140 100 L 70 40" stroke="#f73b20" strokeWidth="2" className="pulse-line" strokeDasharray="100" strokeDashoffset="100" />
          
          <path d="M140 100 L 210 40" stroke="rgba(54,8,2,0.1)" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M140 100 L 210 40" stroke="#f73b20" strokeWidth="2" className="pulse-line" strokeDasharray="100" strokeDashoffset="100" />
          
          <path d="M140 100 L 140 160" stroke="rgba(54,8,2,0.1)" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M140 100 L 140 160" stroke="#f73b20" strokeWidth="2" className="pulse-line" strokeDasharray="100" strokeDashoffset="100" />
        </svg>

        {/* Central Memoris Node */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center justify-center border border-gray-100 z-10">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" stroke="#f73b20" strokeWidth="2" />
            <circle cx="12" cy="12" r="3" fill="#f73b20" />
          </svg>
        </div>

        {/* Agent Nodes */}
        {/* Claude */}
        <div className="agent-logo absolute top-[20px] left-[50px] -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-xl shadow-md border border-gray-100 flex items-center justify-center">
          <span className="font-serif font-bold text-ink-roast text-sm">C</span>
        </div>
        {/* Cursor */}
        <div className="agent-logo absolute top-[20px] right-[50px] translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#1e1e1e] rounded-xl shadow-md flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
          </svg>
        </div>
        {/* Custom Agent */}
        <div className="agent-logo absolute bottom-[20px] left-1/2 -translate-x-1/2 translate-y-1/2 w-12 h-12 bg-white rounded-xl shadow-md border border-gray-100 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#360802" strokeWidth="2">
            <rect x="3" y="11" width="18" height="10" rx="2" />
            <circle cx="12" cy="5" r="2" />
            <path d="M12 7v4" />
          </svg>
        </div>

        {/* Data Packets */}
        <div className="data-packet absolute top-[60px] left-[95px] -translate-x-1/2 -translate-y-1/2 bg-white px-2 py-1 rounded bg-opacity-90 shadow border border-gray-100 text-[9px] font-medium text-signal-orange">Context</div>
        <div className="data-packet absolute top-[60px] right-[95px] translate-x-1/2 -translate-y-1/2 bg-white px-2 py-1 rounded bg-opacity-90 shadow border border-gray-100 text-[9px] font-medium text-signal-orange">Snippets</div>
        <div className="data-packet absolute bottom-[60px] left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded bg-opacity-90 shadow border border-gray-100 text-[9px] font-medium text-signal-orange">Docs</div>
      </div>
    </div>
  )
}
