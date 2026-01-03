'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Terminal } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ProjectCard } from '@/components/ui/ProjectCard'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function FeaturedProjects() {
  const prefersReducedMotion = useReducedMotion()
  
  // Get only VaultX and EduMeet
  const featuredSlugs = ['vaultx', 'edumeet']
  const projects = profileData.projects.filter(p => featuredSlugs.includes(p.slug))

  return (
    <section className="section relative overflow-hidden">
      {/* Abstract background elements */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        
        {/* Floating code lines - abstract terminal effect */}
        <div className="absolute inset-0 overflow-hidden opacity-[0.02]">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px bg-gradient-to-r from-transparent via-accent to-transparent"
              style={{
                top: `${(i + 1) * 6}%`,
                left: '-10%',
                right: '-10%',
              }}
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      x: ['-100%', '100%'],
                      opacity: [0, 1, 0],
                    }
              }
              transition={{
                duration: 8 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
                ease: 'linear',
              }}
            />
          ))}
        </div>

        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0, 212, 255, 0.8) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
            <Terminal className="w-4 h-4" />
            Featured Projects
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary">
            Products I&apos;ve Built
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Real-world solutions with measurable impact. From developer tools to real-time platforms.
          </p>
        </motion.div>

        {/* Projects - 2 column layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            variant="secondary"
            size="lg"
            href="/work"
            icon={<ArrowRight className="w-5 h-5" />}
          >
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
