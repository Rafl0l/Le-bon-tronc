import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Cormorant_Garamond } from 'next/font/google'

import './globals.css'

const _playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const _cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Le Bon Tronc | Premium Vintage Paper Clips',
  description:
    'Discover Le Bon Tronc - exquisite paper clips crafted with 1900s European artistry. Silver details, vintage craftsmanship, and collectible quality.',
}

export const viewport: Viewport = {
  themeColor: '#F2EBE0',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${_playfair.variable} ${_cormorant.variable}`}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  )
}
