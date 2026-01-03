import { Hero } from '@/components/sections/Hero'
import { Achievements } from '@/components/sections/Achievements'
import { FeaturedProjects } from '@/components/sections/FeaturedProjects'
import { Services } from '@/components/sections/Services'
import { Experience } from '@/components/sections/Experience'
import { Skills } from '@/components/sections/Skills'
import { OpenSource } from '@/components/sections/OpenSource'
import { Testimonials } from '@/components/sections/Testimonials'
import { Contact } from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Achievements />
      <FeaturedProjects />
      <Services />
      <Experience />
      <Skills />
      <OpenSource />
      <Testimonials />
      <Contact />
    </>
  )
}
