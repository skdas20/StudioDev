'use client'

import { motion } from 'framer-motion'
import { PenTool, Bell } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function WritingPageClient() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center">
      <div className="container-custom">
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Icon */}
          <div className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-8">
            <PenTool className="w-10 h-10 text-accent" />
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-text-primary">
            Coming Soon
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg text-text-secondary">
            I&apos;m working on some articles about software development, AI/ML,
            cybersecurity, and my experiences building products. Stay tuned!
          </p>

          {/* Topics Preview */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {[
              'WebRTC Deep Dive',
              'Building with GenAI',
              'Security Best Practices',
              'System Design',
              'Open Source Journey',
            ].map((topic) => (
              <span
                key={topic}
                className="px-4 py-2 rounded-lg bg-background-card border border-border text-text-secondary text-sm"
              >
                {topic}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12">
            <Button
              variant="secondary"
              href="/#contact"
              icon={<Bell className="w-4 h-4" />}
              iconPosition="left"
            >
              Get Notified
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
