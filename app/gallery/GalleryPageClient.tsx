'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Filter, Layers, Code2, Building2, GraduationCap, Wrench, Cloud, Link2, Megaphone } from 'lucide-react'
import Link from 'next/link'
import { galleryWorks, categories } from '@/data/gallery'
import { ScrollingGallery } from '@/components/gallery/ScrollingGallery'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// Category icons mapping
const categoryIcons: Record<string, React.ElementType> = {
  'All': Layers,
  'Healthcare': Building2,
  'E-commerce': Code2,
  'Corporate': Building2,
  'Education': GraduationCap,
  'Developer Tool': Wrench,
  'SaaS': Cloud,
  'Blockchain': Link2,
  'Agency': Megaphone,
}

export function GalleryPageClient() {
  const prefersReducedMotion = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState<string>('All')

  // Filter works
  const filteredWorks = galleryWorks.filter((work) => {
    return activeCategory === 'All' || work.category === activeCategory
  })

  return (
    <div className="min-h-screen bg-background-primary pt-24 pb-16">
      <div className="container-custom">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text-primary">
              Gallery
            </h1>
            <p className="text-text-secondary mt-2">
              {filteredWorks.length} projects • Interactive showcase
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-accent" />
            <h2 className="text-lg font-semibold text-text-primary">Filter by Category</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const Icon = categoryIcons[category] || Layers
              const isActive = activeCategory === category

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-accent text-background-primary shadow-lg shadow-accent/20'
                      : 'bg-white/[0.06] text-text-secondary border border-white/[0.1] hover:bg-white/[0.1] hover:border-accent/20 hover:text-accent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category}
                  {category !== 'All' && (
                    <span className="text-xs opacity-60">
                      ({galleryWorks.filter((w) => w.category === category).length})
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Scrolling Gallery */}
        <ScrollingGallery works={filteredWorks} />
      </div>
    </div>
  )
}
