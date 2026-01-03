'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, X, ArrowRight, ExternalLink, Brain, Globe, Shield, Link2, Cpu } from 'lucide-react'
import { SlantedCard } from '@/components/ui/SlantedCard'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'ai-ml', label: 'AI/ML' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'security', label: 'Security' },
  { id: 'blockchain', label: 'Blockchain' },
  { id: 'iot', label: 'IoT' },
]

const categoryIcons: Record<string, React.ReactNode> = {
  'ai-ml': <Brain className="w-6 h-6 text-accent" />,
  'full-stack': <Globe className="w-6 h-6 text-accent" />,
  'security': <Shield className="w-6 h-6 text-accent" />,
  'blockchain': <Link2 className="w-6 h-6 text-accent" />,
  'iot': <Cpu className="w-6 h-6 text-accent" />,
}

export function WorkPageClient() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const prefersReducedMotion = useReducedMotion()

  const filteredProjects = useMemo(() => {
    return profileData.projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'all' || project.category === activeCategory
      const matchesSearch =
        searchQuery === '' ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        project.oneLiner.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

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
    <div className="min-h-screen pt-24 pb-20">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-text-primary">
            My Work
          </h1>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            A collection of projects I&apos;ve built across different domains.
            Each one solves a real problem with measurable impact.
          </p>
        </motion.div>

        {/* Filters & Search */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          {/* Search */}
          <div className="relative max-w-md mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3 rounded-xl bg-background-card border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                aria-label="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                  activeCategory === category.id
                    ? 'bg-accent text-background-primary'
                    : 'bg-background-card border border-border text-text-secondary hover:text-text-primary hover:border-border-hover'
                )}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            variants={prefersReducedMotion ? {} : containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                variants={prefersReducedMotion ? {} : itemVariants}
                transition={{ duration: 0.5 }}
              >
                <Link href={`/work/${project.slug}`}>
                  <SlantedCard
                    className="h-full p-6 group cursor-pointer"
                    tiltDegree={index % 3 === 0 ? -2 : index % 3 === 1 ? 0 : 2}
                  >
                    {/* Project Image Placeholder */}
                    <div className="relative aspect-video rounded-lg overflow-hidden mb-4 bg-background-secondary">
                      <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(0, 212, 255, 0.05))`,
                        }}
                      >
                        {categoryIcons[project.category]}
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <ExternalLink className="w-6 h-6 text-accent" />
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-lg font-heading font-bold text-text-primary group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary line-clamp-2">
                      {project.oneLiner}
                    </p>

                    {/* View Link */}
                    <div className="mt-4 flex items-center gap-1 text-sm text-accent font-medium group-hover:gap-2 transition-all">
                      View Project
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </SlantedCard>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-text-secondary text-lg">
              No projects found matching your criteria.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all')
                setSearchQuery('')
              }}
              className="mt-4 text-accent hover:underline"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
