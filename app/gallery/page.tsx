import { Metadata } from 'next'
import { GalleryPageClient } from './GalleryPageClient'

export const metadata: Metadata = {
  title: 'Work Gallery | Sumit Kumar Das',
  description: 'Explore 15+ live projects built by Sumit Kumar Das across healthcare, e-commerce, education, and more.',
}

export default function GalleryPage() {
  return <GalleryPageClient />
}
