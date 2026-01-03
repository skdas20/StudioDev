import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import profileData from '@/data/profile'
import { CaseStudyClient } from './CaseStudyClient'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return profileData.projects.map((project) => ({
    slug: project.slug,
  }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = profileData.projects.find((p) => p.slug === params.slug)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: project.title,
    description: project.oneLiner,
    openGraph: {
      title: `${project.title} | Sumit Kumar Das`,
      description: project.oneLiner,
      type: 'article',
    },
  }
}

export default function CaseStudyPage({ params }: Props) {
  const project = profileData.projects.find((p) => p.slug === params.slug)

  if (!project) {
    notFound()
  }

  // Find next project for navigation
  const currentIndex = profileData.projects.findIndex((p) => p.slug === params.slug)
  const nextProject =
    profileData.projects[(currentIndex + 1) % profileData.projects.length]

  return <CaseStudyClient project={project} nextProject={nextProject} />
}
