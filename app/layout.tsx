import type { Metadata } from 'next'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'هدية رأس السنة الخاصة 🎆',
  description: 'رسالة دافئة ومليئة بالحب بمناسبة رأس السنة.',
  openGraph: {
    title: 'هدية رأس السنة الخاصة 🎆',
    description: 'رسالة دافئة ومليئة بالحب بمناسبة رأس السنة.',
    type: 'website',
    images: [
      {
        url: '/images/Linkp.png',
        alt: 'هدية رأس السنة',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'هدية رأس السنة الخاصة 🎆',
    description: 'رسالة دافئة ومليئة بالحب بمناسبة رأس السنة.',
    images: ['/images/Linkp.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700&family=Caveat:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
