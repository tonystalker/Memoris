'use client'

/**
 * useIntersection — IntersectionObserver wrapper.
 * Returns whether the element is currently intersecting the viewport.
 * Used as a lightweight alternative to ScrollTrigger for simple show/hide.
 */

import { useEffect, useRef, useState } from 'react'

interface UseIntersectionOptions extends IntersectionObserverInit {
  /** Once true, never goes back to false (one-shot reveal) */
  once?: boolean
}

export function useIntersection<T extends Element>(
  options: UseIntersectionOptions = {}
): [React.RefObject<T | null>, boolean] {
  const { once = true, threshold = 0.15, rootMargin = '0px', ...rest } = options
  const ref = useRef<T>(null)
  const [isIntersecting, setIsIntersecting] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setIsIntersecting(false)
        }
      },
      { threshold, rootMargin, ...rest }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once, threshold, rootMargin]) // eslint-disable-line react-hooks/exhaustive-deps

  return [ref, isIntersecting]
}
