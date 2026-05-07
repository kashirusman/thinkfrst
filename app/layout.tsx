import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import './animations.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://thinkfrst.com'),
  title: {
    default: 'FRST, Strategic AI Partner',
    template: '%s, FRST',
  },
  description:
    'Strategy before AI. We help senior leaders decide where their organisation goes in the next 36 months.',
  openGraph: {
    title: 'FRST, Strategic AI Partner',
    description: 'Strategy before AI. We help senior leaders decide where their organisation goes in the next 36 months.',
    url: 'https://thinkfrst.com',
    siteName: 'FRST',
    locale: 'en',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
