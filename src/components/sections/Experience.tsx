'use client'

import { motion } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

export function Experience() {
  const prefersReducedMotion = useReducedMotion()
  const experiences = profileData.experience

  return (
    <section className="section relative">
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
            Experience
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            My journey building products at startups, consultancies, and research institutions.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                'relative pl-8 md:pl-0 pb-12 last:pb-0',
                index % 2 === 0 ? 'md:pr-[50%] md:text-right' : 'md:pl-[50%]'
              )}
            >
              {/* Timeline dot */}
              <div
                className={cn(
                  'absolute top-0 w-4 h-4 rounded-full bg-accent border-4 border-background-primary',
                  'left-0 md:left-1/2 md:-translate-x-1/2'
                )}
              />

              {/* Content card */}
              <div
                className={cn(
                  'relative p-6 rounded-xl bg-background-card border border-border',
                  index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                )}
              >
                {/* Company & Role */}
                <div className={cn('flex items-start gap-3', index % 2 === 0 && 'md:flex-row-reverse')}>
                  <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent flex-shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className={cn(index % 2 === 0 && 'md:text-right')}>
                    <h3 className="text-lg font-heading font-bold text-text-primary">
                      {exp.role}
                    </h3>
                    <p className="text-accent font-medium">{exp.company}</p>
                  </div>
                </div>

                {/* Dates & Location */}
                <div
                  className={cn(
                    'flex flex-wrap gap-4 mt-3 text-sm text-text-muted',
                    index % 2 === 0 && 'md:justify-end'
                  )}
                >
                  <span>{exp.dates}</span>
                  {exp.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  )}
                </div>

                {/* Bullets */}
                <ul className={cn('mt-4 space-y-2', index % 2 === 0 && 'md:text-right')}>
                  {exp.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className={cn(
                        'flex items-start gap-2 text-sm text-text-secondary',
                        index % 2 === 0 && 'md:flex-row-reverse'
                      )}
                    >
                      <span className="text-accent mt-1">•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Results chips */}
                {exp.results && exp.results.length > 0 && (
                  <div
                    className={cn(
                      'flex flex-wrap gap-2 mt-4',
                      index % 2 === 0 && 'md:justify-end'
                    )}
                  >
                    {exp.results.map((result, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-green-500/10 text-green-400 border border-green-500/20"
                      >
                        {result}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
