'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function FeatureCapture() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !containerRef.current) return
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 })
    
    const cursor = containerRef.current.querySelector('.capture-cursor')
    const button = containerRef.current.querySelector('.capture-button')
    const toast = containerRef.current.querySelector('.capture-toast')
    
    tl.set(toast, { y: 20, opacity: 0 })
      .set(cursor, { x: 0, y: 50 })
      .to(cursor, { x: 120, y: -20, duration: 1, ease: 'power2.inOut' })
      .to(button, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 })
      .to(toast, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' }, '+=0.2')
      .to(toast, { y: -10, opacity: 0, duration: 0.4 }, '+=2')
      .to(cursor, { opacity: 0, duration: 0.2 }, '-=0.2')

  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="relative w-full h-full rounded-[16px] bg-[#f8f9fa] overflow-hidden border border-gray-100 flex items-center justify-center p-6 shadow-inner">
      {/* Mock Browser UI */}
      <div className="w-full max-w-sm rounded-xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden border border-gray-100 relative">
        {/* Browser Header */}
        <div className="h-8 bg-gray-50 border-b border-gray-100 flex items-center px-3 gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="ml-4 h-4 flex-1 bg-white rounded-md border border-gray-200" />
        </div>
        
        {/* Browser Content */}
        <div className="p-5">
          <div className="flex gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gray-100 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-24 bg-gray-200 rounded" />
              <div className="h-2 w-full bg-gray-100 rounded" />
              <div className="h-2 w-4/5 bg-gray-100 rounded" />
            </div>
          </div>
          
          {/* Capture Button */}
          <div className="flex justify-end">
            <div className="capture-button bg-[rgba(247,59,32,0.1)] text-signal-orange px-3 py-1.5 rounded-md text-[10px] font-medium flex items-center gap-1.5">
              <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
                 <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Save to Memoris
            </div>
          </div>
        </div>

        {/* Success Toast */}
        <div className="capture-toast absolute bottom-4 left-1/2 -translate-x-1/2 bg-ink-roast text-white px-4 py-2 rounded-full text-[11px] font-medium flex items-center gap-2 shadow-lg whitespace-nowrap">
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
            <path d="M2 7l3 3 7-7" stroke="#bcffbb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Captured successfully
        </div>
      </div>

      {/* Mock Cursor */}
      <div className="capture-cursor absolute w-4 h-4 z-10 pointer-events-none drop-shadow-md">
        <svg viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" className="text-white fill-black w-5 h-5">
          <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
        </svg>
      </div>
    </div>
  )
}
