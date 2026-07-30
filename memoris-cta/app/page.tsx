/**
 * page.tsx — assembles all sections in the order from the implementation plan.
 * Server Component (no 'use client'). Three.js is lazy-loaded via dynamic().
 */

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import SocialProof from '@/components/sections/SocialProof'
import Features from '@/components/sections/Features'
import HowItWorks from '@/components/sections/HowItWorks'
import UseCases from '@/components/sections/UseCases'
import Pricing from '@/components/sections/Pricing'
import FAQ from '@/components/sections/FAQ'
import FinalCTA from '@/components/sections/FinalCTA'

import BackgroundSceneLoader from '@/components/three/BackgroundSceneLoader'

export default function Page() {
  return (
    <>
      {/* Three.js ambient background — fixed, z-index -1, pointer-events none */}
      <BackgroundSceneLoader />

      <Navbar />

      <main id="main-content">
        <Hero />
        <SocialProof />
        <Features />
        <HowItWorks />
        <UseCases />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}
