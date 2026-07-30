/**
 * animations/utils.ts — Shared animation helpers.
 * All animation factories import from here.
 */

/** Linear interpolation */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Clamp value between min and max */
export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

/** Random float between min and max */
export const randomFloat = (min: number, max: number) =>
  Math.random() * (max - min) + min

/** Map a value from one range to another */
export const mapRange = (
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) => ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin

/** Returns a promise that resolves after `ms` milliseconds */
export const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

/** Generate a staggered delay for a list of elements */
export const staggerDelay = (index: number, baseDelay = 0.08) =>
  index * baseDelay
