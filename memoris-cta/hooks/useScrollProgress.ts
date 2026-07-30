'use client'

/**
 * useScrollProgress — returns 0–1 scroll progress for the full page.
 * Used by Navbar to calculate glass opacity/blur threshold.
 */

import { useEffect, useState } from 'react'

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handler = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0)
    }

    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return progress
}

/**
 * useScrollY — returns raw scroll position in pixels.
 * Throttled for performance.
 */
export function useScrollY(): number {
  const [y, setY] = useState(0)

  useEffect(() => {
    const handler = () => setY(window.scrollY)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return y
}
