'use client'

/**
 * useMagneticButton — applies magnetic pull effect on hover.
 * On hover: element follows cursor with lerped inertia.
 * On leave: springs back to origin using EASE.spring.
 *
 * Motion One owns hover micro-interactions (per motion ownership matrix).
 * This hook drives the underlying math; the animation is via direct DOM.
 */

import { useEffect, useRef } from 'react'

interface MagneticOptions {
  /** Strength of magnetic pull — 0.0 (none) to 1.0 (full) */
  strength?: number
  /** Radius (px) within which the magnetic effect activates */
  radius?: number
}

export function useMagneticButton<T extends HTMLElement>(
  options: MagneticOptions = {}
) {
  const { strength = 0.3, radius = 80 } = options
  const ref = useRef<T>(null)
  const pos = useRef({ x: 0, y: 0 })
  const rafId = useRef<number>(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)

      if (dist < radius) {
        pos.current.x = dx * strength
        pos.current.y = dy * strength
      }
    }

    const onLeave = () => {
      // Spring back — animate to 0 with CSS spring transition
      el.style.transition = 'transform 0.6s cubic-bezier(.34,1.56,.64,1)'
      el.style.transform = 'translate3d(0, 0, 0)'
      pos.current = { x: 0, y: 0 }
    }

    const tick = () => {
      const current = el.style.transform
      const match = current.match(/translate3d\((.+?)px, (.+?)px/)
      const curX = match ? parseFloat(match[1]) : 0
      const curY = match ? parseFloat(match[2]) : 0

      const nx = lerp(curX, pos.current.x, 0.12)
      const ny = lerp(curY, pos.current.y, 0.12)

      el.style.transition = 'none'
      el.style.transform = `translate3d(${nx}px, ${ny}px, 0)`
      rafId.current = requestAnimationFrame(tick)
    }

    const onEnter = () => {
      rafId.current = requestAnimationFrame(tick)
      el.addEventListener('mousemove', onMove)
    }

    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)

    return () => {
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mouseleave', onLeave)
      el.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId.current)
    }
  }, [strength, radius])

  return ref
}
