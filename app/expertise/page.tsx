import type { Metadata } from 'next'
import { ExpertisePageClient } from './ExpertisePageClient'

export const metadata: Metadata = {
  title: 'Expertise',
  description:
    'Full-stack development expertise in React, Node.js, Spring Boot, Django, and more. Custom CMS development, architectural consultancy, and digital solutions.',
  openGraph: {
    title: 'Expertise | Sumit Kumar Das',
    description:
      'Full-stack development expertise in React, Node.js, Spring Boot, Django, and more.',
  },
}

export default function ExpertisePage() {
  return <ExpertisePageClient />
}
