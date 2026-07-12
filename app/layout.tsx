import type { Metadata, Viewport } from 'next'
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Geist } from 'next/font/google'
import Header from "@/app/components/Header"
import './globals.css'

const geist = Geist({ subsets: ['latin'] })

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://filmrate-eta.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: 'FilmRate — Movie & Series Ratings',
    template: '%s | FilmRate',
  },
  description:
    'Search and discover IMDb, Rotten Tomatoes, and Metacritic ratings for movies and TV series instantly.',
  keywords: ['movie ratings', 'series ratings', 'IMDb', 'Rotten Tomatoes', 'OMDB'],
  openGraph: {
    type: 'website',
    siteName: 'FilmRate',
    title: 'FilmRate — Movie & Series Ratings',
    description: 'Instant movie & series ratings from IMDb, RT, and Metacritic.',
    url: APP_URL,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>    
      <html lang="en">
        <head>
        </head>
        <body className={geist.className}>
          <Header />
          {children}
          </body>
      </html>
      <SpeedInsights />
    </>
  )
}