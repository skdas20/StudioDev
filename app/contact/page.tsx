import type { Metadata } from 'next'
import { Contact } from '@/components/sections/Contact'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Sumit Kumar Das for project inquiries, collaborations, or just to say hello.',
  openGraph: {
    title: 'Contact | Sumit Kumar Das',
    description:
      'Get in touch with Sumit Kumar Das for project inquiries, collaborations, or just to say hello.',
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24">
      <Contact />
    </div>
  )
}
