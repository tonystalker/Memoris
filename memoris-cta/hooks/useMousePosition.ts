'use client'

/**
 * useMousePosition — normalized cursor position (0–1 range) with lerp.
 * Returns { x, y } where 0,0 = top-left, 1,1 = bottom-right.
 * Used by Three.js background and hero card tilt.
 */

import { useEffect, useRef, useState } from 'react'

interface MousePosition {
  x: number
  y: number
  /** Raw pixel coordinates */
  rawX: number
  rawY: number
}

const LERP_FACTOR = 0.08

export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({ x: 0.5, y: 0.5, rawX: 0, rawY: 0 })
  const target = useRef({ x: 0.5, y: 0.5 })
  const rafId = useRef<number>(0)
  const current = useRef({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      target.current.x = e.clientX / window.innerWidth
      target.current.y = e.clientY / window.innerHeight
    }

    const tick = () => {
      // Lerp toward target
      current.current.x += (target.current.x - current.current.x) * LERP_FACTOR
      current.current.y += (target.current.y - current.current.y) * LERP_FACTOR

      setPosition({
        x: current.current.x,
        y: current.current.y,
        rawX: target.current.x * window.innerWidth,
        rawY: target.current.y * window.innerHeight,
      })

      rafId.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    rafId.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(rafId.current)
    }
  }, [])

  return position
}
