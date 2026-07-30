/**
 * Root layout — Step 4: Lenis smooth scroll, meta, skip link.
 * This is a Server Component. Lenis is mounted via SmoothScrollProvider (client).
 */

import type { Metadata, Viewport } from 'next'
import './globals.css'
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider'

export const metadata: Metadata = {
  metadataBase: new URL('https://memoris.app'),
  title: 'Memoris — Everything you save, in one place you can actually search',
  description:
    'Bookmarks, screenshots, and links — captured automatically, tagged with AI, and searchable the moment you need them. Even your AI agents can search it via MCP.',
  keywords: ['bookmarks', 'knowledge capture', 'AI search', 'screenshots OCR', 'MCP', 'semantic search'],
  authors: [{ name: 'Memoris' }],
  creator: 'Memoris',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://memoris.app',
    siteName: 'Memoris',
    title: 'Memoris — Everything you save, in one place you can actually search',
    description:
      'Capture bookmarks, screenshots, and links. Search everything in plain language. Even your AI agents can query it via MCP.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Memoris — AI-powered knowledge capture',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Memoris — Everything you save, in one place you can actually search',
    description: 'Capture, tag, and search everything you save — AI-powered, MCP-enabled.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-paper-white text-ink-roast antialiased">
        {/* Accessibility: skip to main content */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  )
}
