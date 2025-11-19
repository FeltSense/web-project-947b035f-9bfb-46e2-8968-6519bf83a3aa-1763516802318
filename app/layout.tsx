import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Luxe Estate Properties | Luxury Real Estate & Premium Homes',
  description: 'Discover exceptional luxury properties and premium real estate opportunities. Luxe Estate Properties offers exclusive access to the world\'s most prestigious homes for discerning buyers.',
  keywords: 'luxury real estate, premium homes, high-end properties, luxury estates, exclusive properties, luxury homes for sale',
  authors: [{ name: 'Luxe Estate Properties' }],
  openGraph: {
    title: 'Luxe Estate Properties | Luxury Real Estate & Premium Homes',
    description: 'Discover exceptional luxury properties and premium real estate opportunities for discerning buyers.',
    url: 'https://luxeestateproperties.com',
    siteName: 'Luxe Estate Properties',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Luxe Estate Properties',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxe Estate Properties | Luxury Real Estate & Premium Homes',
    description: 'Discover exceptional luxury properties and premium real estate opportunities for discerning buyers.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
