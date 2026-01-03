'use client'

import { motion } from 'framer-motion'
import { Github, Award, ExternalLink } from 'lucide-react'
import { SlantedCard } from '@/components/ui/SlantedCard'
import { Button } from '@/components/ui/Button'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function OpenSource() {
  const prefersReducedMotion = useReducedMotion()
  const { contributions, roles, tools } = profileData.openSource

  return (
    <section id="open-source" className="section relative">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-radial-center" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary">
            Open Source & Community
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Contributing to the developer community through code, mentorship, and collaboration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* GitHub Stats & Roles */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SlantedCard className="h-full p-6 md:p-8" tiltDegree={-2}>
              {/* GitHub Stats */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Github className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-text-primary">
                    GitHub Activity
                  </h3>
                  <p className="text-accent font-medium">{contributions}</p>
                </div>
              </div>

              {/* Roles */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-accent" />
                  Roles & Recognition
                </h4>
                <ul className="space-y-2">
                  {roles.map((role, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-text-secondary"
                    >
                      <span className="text-accent mt-1">→</span>
                      {role}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <Button
                variant="secondary"
                href={profileData.personal.socials.find((s) => s.platform === 'GitHub')?.url}
                icon={<ExternalLink className="w-4 h-4" />}
              >
                View GitHub Profile
              </Button>
            </SlantedCard>
          </motion.div>

          {/* Developer Tools */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="space-y-6">
              <h3 className="text-xl font-heading font-bold text-text-primary">
                Developer Tools I&apos;ve Built
              </h3>

              {tools.map((tool, index) => (
                <SlantedCard
                  key={tool.name}
                  className="p-6"
                  tiltDegree={2}
                  href={tool.link}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-heading font-bold text-text-primary group-hover:text-accent transition-colors">
                        {tool.name}
                      </h4>
                      <p className="mt-2 text-text-secondary">{tool.description}</p>
                    </div>
                    {tool.link && (
                      <ExternalLink className="w-5 h-5 text-text-muted flex-shrink-0" />
                    )}
                  </div>
                </SlantedCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
