'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { Project } from '@/data/profile'

interface ProjectCardProps {
  project: Project
  index: number
}

// Code snippets for background effect
const codeSnippets = [
  'const app = express();',
  'import { useState } from "react"',
  'async function fetchData() {',
  'export default function App()',
  'const [state, setState] =',
  'return <Component {...props} />',
  'await prisma.user.findMany()',
  'router.get("/api/v1")',
]

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || prefersReducedMotion) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <Link href={`/work/${project.slug}`}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className={cn(
          'group relative overflow-hidden rounded-2xl',
          'bg-background-card border border-border',
          'transition-all duration-500',
          'hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10'
        )}
      >
        {/* Spotlight effect on hover */}
        {isHovered && !prefersReducedMotion && (
          <div
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
            style={{
              background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 212, 255, 0.1), transparent 40%)`,
            }}
          />
        )}

        {/* Terminal/Code background effect */}
        <div className="absolute inset-0 overflow-hidden opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
          <div className="absolute inset-0 font-mono text-[10px] text-accent leading-relaxed p-4 select-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="whitespace-nowrap overflow-hidden">
                {codeSnippets[i % codeSnippets.length]} {codeSnippets[(i + 3) % codeSnippets.length]}
              </div>
            ))}
          </div>
        </div>

        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 212, 255, 0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(0, 212, 255, 0.5) 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
        />

        {/* Content */}
        <div className="relative z-20 p-6 md:p-8">
          {/* Header with icon and tags */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex flex-wrap gap-2">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20"
                >
                  {tag}
                </span>
              ))}
            </div>
            <motion.div
              animate={isHovered ? { rotate: -45, scale: 1.1 } : { rotate: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <ExternalLink className="w-5 h-5 text-text-muted group-hover:text-accent transition-colors" />
            </motion.div>
          </div>

          {/* Title */}
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-text-primary group-hover:text-accent transition-colors mb-3">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-text-secondary mb-6 line-clamp-2">
            {project.oneLiner}
          </p>

          {/* Outcomes */}
          <div className="space-y-2 mb-6">
            {project.outcomes.slice(0, 3).map((outcome, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                <span>{outcome}</span>
              </div>
            ))}
          </div>

          {/* Tech stack preview */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded bg-background-secondary border border-border text-text-muted"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-1 text-xs rounded bg-background-secondary border border-border text-text-muted">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-2 text-accent font-medium">
            <span>View Case Study</span>
            <motion.div
              animate={isHovered ? { x: 5 } : { x: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </div>
        </div>

        {/* Bottom gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.div>
    </Link>
  )
}
