'use client'

import { motion } from 'framer-motion'
import { Code, Layout, Database, Shield } from 'lucide-react'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const categoryIcons: Record<string, React.ReactNode> = {
  Languages: <Code className="w-5 h-5" />,
  'Frontend & Backend': <Layout className="w-5 h-5" />,
  'Databases & DevOps': <Database className="w-5 h-5" />,
  'AI/ML & Security': <Shield className="w-5 h-5" />,
}

export function Skills() {
  const prefersReducedMotion = useReducedMotion()
  const skills = profileData.skills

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
            Skills & Technologies
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            The tools and technologies I use to bring products to life.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skills.map((group) => (
            <motion.div
              key={group.category}
              variants={prefersReducedMotion ? {} : itemVariants}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-xl bg-background-card border border-border"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  {categoryIcons[group.category] || <Code className="w-5 h-5" />}
                </div>
                <h3 className="text-lg font-heading font-bold text-text-primary">
                  {group.category}
                </h3>
              </div>

              {/* Skills Pills */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg bg-background-secondary border border-border text-text-secondary hover:text-accent hover:border-accent/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
