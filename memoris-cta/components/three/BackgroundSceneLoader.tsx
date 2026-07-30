'use client'

/**
 * BackgroundSceneLoader — Client Component wrapper for the Three.js background.
 * Required because `next/dynamic` with `{ ssr: false }` is only allowed in Client Components.
 * This thin wrapper keeps page.tsx as a Server Component.
 */

import dynamic from 'next/dynamic'

const BackgroundScene = dynamic(
  () => import('@/components/three/BackgroundScene'),
  { ssr: false }
)

export default function BackgroundSceneLoader() {
  return <BackgroundScene />
}
