'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ArrowRight, Maximize2, X, Globe, Award } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { GalleryWork } from '@/data/gallery'

interface ScrollingGalleryProps {
  works: GalleryWork[]
}

export function ScrollingGallery({ works }: ScrollingGalleryProps) {
  const prefersReducedMotion = useReducedMotion()
  const [selectedWork, setSelectedWork] = useState<GalleryWork | null>(null)
  const [loadedIframes, setLoadedIframes] = useState<Set<string>>(new Set())
  const [failedIframes, setFailedIframes] = useState<Set<string>>(new Set())
  const [loadingTimeouts, setLoadingTimeouts] = useState<Map<string, NodeJS.Timeout>>(new Map())

  const handleIframeLoad = (id: string) => {
    // Clear timeout for this iframe
    const timeout = loadingTimeouts.get(id)
    if (timeout) {
      clearTimeout(timeout)
      setLoadingTimeouts((prev) => {
        const newMap = new Map(prev)
        newMap.delete(id)
        return newMap
      })
    }

    setLoadedIframes((prev) => new Set(prev).add(id))
    // Remove from failed set if it was there
    setFailedIframes((prev) => {
      const newSet = new Set(prev)
      newSet.delete(id)
      return newSet
    })
  }

  const handleIframeError = (id: string) => {
    // Clear timeout for this iframe
    const timeout = loadingTimeouts.get(id)
    if (timeout) {
      clearTimeout(timeout)
      setLoadingTimeouts((prev) => {
        const newMap = new Map(prev)
        newMap.delete(id)
        return newMap
      })
    }

    setFailedIframes((prev) => new Set(prev).add(id))
    setLoadedIframes((prev) => {
      const newSet = new Set(prev)
      newSet.delete(id)
      return newSet
    })
  }

  const startLoadingTimeout = (id: string) => {
    // Set a timeout to mark iframe as failed if it doesn't load within 10 seconds
    const timeout = setTimeout(() => {
      if (!loadedIframes.has(id)) {
        handleIframeError(id)
      }
    }, 10000) // 10 seconds timeout

    setLoadingTimeouts((prev) => {
      const newMap = new Map(prev)
      newMap.set(id, timeout)
      return newMap
    })
  }

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      loadingTimeouts.forEach((timeout) => clearTimeout(timeout))
    }
  }, [loadingTimeouts])

  return (
    <>
      {/* Scrolling Alternating Layout */}
      <div className="space-y-20">
        {works.map((work, index) => {
          const isEven = index % 2 === 0

          return (
            <motion.div
              key={work.id}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              {/* Iframe Preview - Left on even, Right on odd */}
              <div className={`${isEven ? '' : 'lg:order-2'} relative group`}>
                <div className="relative rounded-2xl overflow-hidden bg-background-card border border-border shadow-2xl">
                  {/* Iframe container */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-background">
                    {!failedIframes.has(work.id) ? (
                      <iframe
                        src={work.url}
                        title={work.title}
                        className="w-full h-full"
                        loading="lazy"
                        sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-popups-to-escape-sandbox"
                        onLoad={() => handleIframeLoad(work.id)}
                        onError={() => handleIframeError(work.id)}
                        ref={(el) => {
                          if (el && !loadedIframes.has(work.id) && !failedIframes.has(work.id) && !loadingTimeouts.has(work.id)) {
                            startLoadingTimeout(work.id)
                          }
                        }}
                      />
                    ) : (
                      /* Fallback when iframe fails */
                      <div className="absolute inset-0 bg-gradient-to-br from-background-card to-background flex items-center justify-center">
                        <div className="text-center p-8 space-y-4">
                          <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                            <Globe className="w-8 h-8 text-accent" />
                          </div>
                          <div>
                            <p className="text-text-primary font-medium mb-2">Preview Not Available</p>
                            <p className="text-sm text-text-secondary max-w-xs mx-auto">
                              This site cannot be embedded. Click below to visit the live site.
                            </p>
                          </div>
                          <a
                            href={work.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-background hover:bg-accent/90 transition-colors font-medium shadow-[0_0_20px_rgba(0,212,255,0.3)]"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Visit Live Site
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Loading overlay */}
                    {!loadedIframes.has(work.id) && !failedIframes.has(work.id) && (
                      <div className="absolute inset-0 bg-background flex items-center justify-center">
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                          <p className="text-sm text-text-secondary">Loading preview...</p>
                        </div>
                      </div>
                    )}

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background-card/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Hover actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => setSelectedWork(work)}
                      className="p-2.5 rounded-xl bg-accent text-background hover:bg-accent/90 transition-colors shadow-[0_0_20px_rgba(0,212,255,0.4)]"
                      aria-label="View fullscreen"
                    >
                      <Maximize2 className="w-5 h-5" />
                    </button>
                    <a
                      href={work.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-background-card border border-border hover:border-accent/50 transition-colors"
                      aria-label="Open in new tab"
                    >
                      <ExternalLink className="w-5 h-5 text-text-primary" />
                    </a>
                  </div>

                  {/* Top edge highlight */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
                </div>
              </div>

              {/* Description Panel - Right on even, Left on odd */}
              <div className={`${isEven ? '' : 'lg:order-1'}`}>
                <div className="space-y-4">
                  {/* Category badge */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20 text-accent font-medium">
                      {work.category}
                    </span>
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.1] text-text-secondary">
                      {work.role}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-text-primary">
                    {work.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary leading-relaxed">
                    {work.description}
                  </p>

                  {/* Highlights */}
                  {work.highlights && work.highlights.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-text-primary flex items-center gap-2">
                        <Award className="w-4 h-4 text-accent" />
                        Key Features
                      </p>
                      <ul className="space-y-1.5">
                        {work.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-text-secondary">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech stack */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-text-primary flex items-center gap-2">
                      <Globe className="w-4 h-4 text-accent" />
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {work.tech.map((t) => (
                        <span key={t} className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.1] text-white/[0.8]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Visit button */}
                  <div className="pt-2">
                    <a
                      href={work.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent/10 hover:bg-accent/20 border border-accent/20 hover:border-accent/40 text-accent font-medium transition-all duration-300 group/btn"
                    >
                      Visit Live Site
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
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
    </>
  )
}
