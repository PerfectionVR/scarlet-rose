import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import type { ReactNode } from 'react'

import { siteUrl } from '@/lib/site'

import './globals.css'

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'The Order of the Scarlet Rose',
    template: '%s · The Order of the Scarlet Rose',
  },
  description: 'Beauty is the Light made visible. A roleplay order on World of Warcraft: Forever.',
  openGraph: {
    title: 'The Order of the Scarlet Rose',
    description: 'What is ugly, we unmake. What is precious, we keep.',
    type: 'website',
    siteName: 'The Order of the Scarlet Rose',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#070508',
  colorScheme: 'dark',
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-petal-50"
        >
          Skip to the content
        </a>
        {children}
      </body>
    </html>
  )
}
