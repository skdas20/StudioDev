import type { Metadata } from 'next'
import { WorkPageClient } from './WorkPageClient'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Explore my portfolio of projects across AI/ML, Full-Stack Development, Security, Blockchain, and IoT.',
  openGraph: {
    title: 'Work | Sumit Kumar Das',
    description:
      'Explore my portfolio of projects across AI/ML, Full-Stack Development, Security, Blockchain, and IoT.',
  },
}

export default function WorkPage() {
  return <WorkPageClient />
}
