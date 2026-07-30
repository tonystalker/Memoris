'use client'

/**
 * useViewport — returns current breakpoint: 'desktop' | 'tablet' | 'mobile'.
 * Used by Three.js to decide whether to render full scene, simplified, or none.
 * Desktop: ≥ 1024px | Tablet: 768–1023px | Mobile: < 768px
 */

import { useEffect, useState } from 'react'

export type Viewport = 'desktop' | 'tablet' | 'mobile'

function getViewport(width: number): Viewport {
  if (width >= 1024) return 'desktop'
  if (width >= 768) return 'tablet'
  return 'mobile'
}

export function useViewport(): Viewport {
  const [viewport, setViewport] = useState<Viewport>('desktop')

  useEffect(() => {
    const update = () => setViewport(getViewport(window.innerWidth))
    update()

    window.addEventListener('resize', update, { passive: true })
    return () => window.removeEventListener('resize', update)
  }, [])

  return viewport
}
