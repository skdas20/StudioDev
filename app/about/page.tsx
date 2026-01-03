import type { Metadata } from 'next'
import { AboutPageClient } from './AboutPageClient'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Sumit Kumar Das - Full Stack Developer and Product Engineer with expertise in Web, AI, and Security.',
  openGraph: {
    title: 'About | Sumit Kumar Das',
    description:
      'Learn about Sumit Kumar Das - Full Stack Developer and Product Engineer with expertise in Web, AI, and Security.',
  },
}

export default function AboutPage() {
  return <AboutPageClient />
}
