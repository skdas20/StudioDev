import type { Metadata } from 'next'
import { WritingPageClient } from './WritingPageClient'

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Articles, tutorials, and thoughts on software development, AI, and technology.',
  openGraph: {
    title: 'Writing | Sumit Kumar Das',
    description:
      'Articles, tutorials, and thoughts on software development, AI, and technology.',
  },
}

export default function WritingPage() {
  return <WritingPageClient />
}
