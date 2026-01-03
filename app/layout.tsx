import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { ClientLayout } from '@/components/layout/ClientLayout'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sumitkumardas.dev'),
  title: {
    default: 'Sumit Kumar Das | Full Stack Developer & Product Engineer',
    template: '%s | Sumit Kumar Das',
  },
  description:
    'Full-stack product engineer focused on scalable systems, GenAI workflows, and clean UX. Building real-world products across Web, AI, and Security.',
  keywords: [
    'Full Stack Developer',
    'Software Engineer',
    'React',
    'Next.js',
    'TypeScript',
    'AI/ML',
    'Cybersecurity',
    'WebRTC',
    'Blockchain',
  ],
  authors: [{ name: 'Sumit Kumar Das' }],
  creator: 'Sumit Kumar Das',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sumitkumardas.dev',
    siteName: 'Sumit Kumar Das Portfolio',
    title: 'Sumit Kumar Das | Full Stack Developer & Product Engineer',
    description:
      'Full-stack product engineer focused on scalable systems, GenAI workflows, and clean UX.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Sumit Kumar Das - Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sumit Kumar Das | Full Stack Developer & Product Engineer',
    description:
      'Full-stack product engineer focused on scalable systems, GenAI workflows, and clean UX.',
    images: ['/og.png'],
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
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <meta name="theme-color" content="#0a0a0f" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Sumit Kumar Das',
              jobTitle: 'Full Stack Developer | Software Engineer',
              url: 'https://sumitkumardas.dev',
              sameAs: [
                'https://github.com/skdas20',
                'https://linkedin.com/in/sumitkumardas-ai',
              ],
              knowsAbout: [
                'Web Development',
                'AI/ML',
                'Cybersecurity',
                'Full Stack Development',
              ],
            }),
          }}
        />
      </head>
      <body className="font-body bg-background-primary text-text-primary min-h-screen">
        <div className="noise-overlay" aria-hidden="true" />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
