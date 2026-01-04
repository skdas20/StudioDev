import { Hero } from '@/components/sections/Hero'
import { MeetSumit } from '@/components/sections/MeetSumit'
import { Services } from '@/components/sections/Services'
import { Experience } from '@/components/sections/Experience'
import { FeaturedProjects } from '@/components/sections/FeaturedProjects'
import { ExploreWorks } from '@/components/sections/ExploreWorks'
import { OpenSource } from '@/components/sections/OpenSource'
import { Achievements } from '@/components/sections/Achievements'
import { Testimonials } from '@/components/sections/Testimonials'
import { Contact } from '@/components/sections/Contact'
import { Skills } from '@/components/sections/Skills'

export default function Home() {
  return (
    <main className="min-h-screen bg-background-primary text-text-primary selection:bg-accent/30 selection:text-white">
      <Hero />
      <MeetSumit />
      <FeaturedProjects />
      <ExploreWorks />
      <Services />
      <Skills />
      <Experience />
      <Achievements />
      <OpenSource />
      <Testimonials />
      <Contact />
    </main>
  )
}