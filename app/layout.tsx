import type { Metadata } from 'next'
import { Bebas_Neue, Unbounded } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import {
  OG_IMAGES,
  OG_IMAGES_COUNTDOWN,
  TWITTER_IMAGES,
  TWITTER_IMAGES_COUNTDOWN,
} from '@/constants'
import { SITE_STATE } from '@/config'

import './globals.css'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
})

const unbounded = Unbounded({ subsets: ['latin'] })

// Layout level metadata is the fallback for routes that do not set their own,
// so it has to respect the same per-state disclosure as the root page.
const isTeaser = SITE_STATE === 'countdown'

const SITE_DESCRIPTION = isTeaser
  ? 'ArkeA is a modern metal band from Tunisia. Trials Of The Elements drops 13 October 2026.'
  : 'ArkeA is a modern metal and metalcore band formed in 2024 across Tunisia, Germany and Canada. Heavy riffs, electronic textures and melodic choruses.'

export const metadata: Metadata = {
  // Without this every relative URL in metadata below resolves against the
  // request host, so social crawlers get a broken OG image URL.
  metadataBase: new URL('https://www.arkeaband.com'),
  // Plain string, not { default, template }. Every route sets an absolute
  // title that already ends in the brand, so a '%s | ArkeA' template produced
  // duplicates like 'ArkeA Band | ArkeA' on / and a doubled suffix on
  // /standalone-game. Next also requires template whenever default is used.
  title: 'ArkeA',
  description: SITE_DESCRIPTION,
  applicationName: 'ArkeA',
  authors: [{ name: 'ArkeA' }],
  creator: 'ArkeA',
  publisher: 'ArkeA',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'ArkeA',
    description: SITE_DESCRIPTION,
    url: 'https://www.arkeaband.com',
    siteName: 'ArkeA',
    locale: 'en_US',
    images: isTeaser ? OG_IMAGES_COUNTDOWN : OG_IMAGES,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ArkeA',
    description: SITE_DESCRIPTION,
    images: isTeaser ? TWITTER_IMAGES_COUNTDOWN : TWITTER_IMAGES,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${unbounded.className} ${bebasNeue.variable} bg-background min-h-screen`}
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
