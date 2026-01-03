'use client'

import { motion } from 'framer-motion'
import { Rocket, Layers, Brain, Shield } from 'lucide-react'
import { SlantedCard } from '@/components/ui/SlantedCard'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const iconMap: Record<string, React.ReactNode> = {
  rocket: <Rocket className="w-8 h-8" />,
  layers: <Layers className="w-8 h-8" />,
  brain: <Brain className="w-8 h-8" />,
  shield: <Shield className="w-8 h-8" />,
}

export function Services() {
  const prefersReducedMotion = useReducedMotion()
  const services = profileData.services

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section className="section relative bg-background-secondary/30">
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
            What I Do
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            From idea to launch, I help businesses build products that users love.
            Here&apos;s how I can help you.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={prefersReducedMotion ? {} : itemVariants}
              transition={{ duration: 0.5 }}
            >
              <SlantedCard
                className="h-full p-6 md:p-8"
                tiltDegree={index % 2 === 0 ? -1.5 : 1.5}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6">
                  {iconMap[service.icon]}
                </div>

                {/* Title */}
                <h3 className="text-xl font-heading font-bold text-text-primary mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-text-secondary mb-6">{service.description}</p>

                {/* Deliverables */}
                <div>
                  <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-3">
                    What you get
                  </h4>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-text-secondary"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </SlantedCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
