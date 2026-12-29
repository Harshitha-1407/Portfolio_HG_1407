import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Harshitha Golla — Beyond the obvious',
  description:
    'Portfolio of Harshitha Golla — an Artificial Intelligence undergraduate at SAI University, Chennai, interested in exploring the intersections of technology, people and ideas.',
  generator: 'v0.app',
  openGraph: {
    title: 'Harshitha Golla — Beyond the obvious. Curiosity into creation.',
    description:
      'A personal journal of an emerging technologist: projects, questions and ways of thinking from an AI undergraduate at SAI University, Chennai.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#211D1C',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} bg-background`}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
