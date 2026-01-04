'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ArrowRight, Maximize2, X, Globe, Briefcase } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { galleryWorks } from '@/data/gallery'

// Get only featured works (5 works)
const featuredWorks = galleryWorks.filter((work) => work.featured)

export function ExploreWorks() {
  const prefersReducedMotion = useReducedMotion()
  const [selectedWork, setSelectedWork] = useState<typeof featuredWorks[0] | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section id="explore-works" className="section relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.03] to-transparent" />
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(0, 212, 255, 0.2) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.1] text-accent text-sm font-medium mb-4">
            <Briefcase className="w-4 h-4" />
            Portfolio
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4">
            Explore My <span className="text-accent">Works</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            A showcase of live projects I&apos;ve built for clients across healthcare, fintech, e-commerce, and more.
          </p>
        </motion.div>

        {/* Works Grid - Premium cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {featuredWorks.map((work, index) => (
            <motion.div
              key={work.id}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onMouseEnter={() => setHoveredId(work.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={prefersReducedMotion ? {} : { y: -8 }}
              className="group relative"
            >
              <div className="relative rounded-[20px] overflow-hidden bg-gradient-to-br from-background-card to-background-card/80 border border-white/[0.08] hover:border-accent/30 transition-all duration-300">
                {/* Top edge highlight */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent z-10" />

                {/* Preview iframe container */}
                <div className="relative h-48 overflow-hidden bg-background">
                  {/* Iframe preview */}
                  <iframe
                    src={work.url}
                    title={work.title}
                    className="w-[200%] h-[200%] scale-50 origin-top-left pointer-events-none"
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin"
                  />

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background-card via-transparent to-transparent" />

                  {/* Hover overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredId === work.id ? 1 : 0 }}
                    className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-3"
                  >
                    <button
                      onClick={() => setSelectedWork(work)}
                      className="p-3 rounded-xl bg-accent text-background hover:bg-accent/90 transition-colors shadow-[0_0_20px_rgba(0,212,255,0.3)]"
                    >
                      <Maximize2 className="w-5 h-5" />
                    </button>
                    <a
                      href={work.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-white/[0.08] border border-white/[0.15] hover:border-accent/50 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 text-text-primary" />
                    </a>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs px-2.5 py-1 rounded-lg bg-accent/10 border border-accent/20 text-accent font-medium">
                      {work.category}
                    </span>
                    <Globe className="w-4 h-4 text-text-muted" />
                  </div>

                  <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
                    {work.title}
                  </h3>

                  <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                    {work.description}
                  </p>

                  {/* Tech chips - premium style */}
                  <div className="flex flex-wrap gap-2">
                    {work.tech.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.1] text-white/[0.75]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button variant="primary" size="lg" href="/gallery" icon={<ArrowRight className="w-5 h-5" />}>
            View All {galleryWorks.length}+ Projects
          </Button>
        </motion.div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedWork(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-7xl h-[85vh] rounded-2xl overflow-hidden bg-background-card border border-border shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-6 bg-gradient-to-b from-background-card via-background-card/95 to-transparent backdrop-blur-sm">
                <div>
                  <h3 className="text-xl font-bold text-text-primary">{selectedWork.title}</h3>
                  <p className="text-sm text-text-secondary mt-1">{selectedWork.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={selectedWork.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-accent text-background hover:bg-accent/90 transition-colors shadow-lg"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                  <button
                    onClick={() => setSelectedWork(null)}
                    className="p-3 rounded-xl bg-white/[0.08] border border-white/[0.15] hover:border-accent/50 transition-colors"
                  >
                    <X className="w-5 h-5 text-text-primary" />
                  </button>
                </div>
              </div>

              {/* Iframe */}
              <iframe
                src={selectedWork.url}
                title={selectedWork.title}
                className="w-full h-full pt-20"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
