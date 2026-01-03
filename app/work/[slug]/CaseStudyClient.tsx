'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  Play,
  Calendar,
  User,
  Code,
  Brain,
  Globe,
  Shield,
  Link2,
  Cpu,
  CheckCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import type { Project } from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface CaseStudyClientProps {
  project: Project
  nextProject: Project
}

const categoryIcons: Record<string, React.ReactNode> = {
  'ai-ml': <Brain className="w-12 h-12 text-accent" />,
  'full-stack': <Globe className="w-12 h-12 text-accent" />,
  'security': <Shield className="w-12 h-12 text-accent" />,
  'blockchain': <Link2 className="w-12 h-12 text-accent" />,
  'iot': <Cpu className="w-12 h-12 text-accent" />,
}

export function CaseStudyClient({ project, nextProject }: CaseStudyClientProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 gradient-radial-top" />

        <div className="container-custom relative z-10">
          {/* Back Link */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Work
            </Link>
          </motion.div>

          {/* Hero Content */}
          <div className="max-w-4xl">
            {/* Tags */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-2 mb-6"
            >
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm font-medium rounded-full bg-accent/10 text-accent border border-accent/20"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text-primary"
            >
              {project.title}
            </motion.h1>

            {/* One-liner */}
            <motion.p
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-xl text-text-secondary"
            >
              {project.oneLiner}
            </motion.p>

            {/* Meta Info */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-6 mt-8 text-sm text-text-secondary"
            >
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-accent" />
                <span>{project.role}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" />
                <span>{project.timeline}</span>
              </div>
            </motion.div>

            {/* Tech Stack */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6"
            >
              <div className="flex items-center gap-2 mb-2">
                <Code className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-text-primary">Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm rounded-lg bg-background-card border border-border text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Links */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              {project.links.github && (
                <Button
                  variant="secondary"
                  href={project.links.github}
                  icon={<Github className="w-5 h-5" />}
                  iconPosition="left"
                >
                  View Code
                </Button>
              )}
              {project.links.live && (
                <Button
                  variant="primary"
                  href={project.links.live}
                  icon={<ExternalLink className="w-5 h-5" />}
                  iconPosition="left"
                >
                  Live Demo
                </Button>
              )}
              {project.links.video && (
                <Button
                  variant="secondary"
                  href={project.links.video}
                  icon={<Play className="w-5 h-5" />}
                  iconPosition="left"
                >
                  Watch Video
                </Button>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <motion.section
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="container-custom mt-12"
      >
        <div className="aspect-video rounded-2xl overflow-hidden bg-background-card border border-border">
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(0, 212, 255, 0.05))`,
            }}
          >
            {categoryIcons[project.category]}
          </div>
        </div>
      </motion.section>

      {/* Content Sections */}
      <div className="container-custom mt-20">
        <div className="max-w-3xl mx-auto space-y-16">
          {/* Problem */}
          <motion.section
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-heading font-bold text-text-primary mb-4">
              The Problem
            </h2>
            <p className="text-text-secondary leading-relaxed">{project.problem}</p>
          </motion.section>

          {/* Solution */}
          <motion.section
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-heading font-bold text-text-primary mb-4">
              The Solution
            </h2>
            <p className="text-text-secondary leading-relaxed">{project.solution}</p>
          </motion.section>

          {/* Architecture */}
          <motion.section
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-heading font-bold text-text-primary mb-4">
              Architecture
            </h2>
            <div className="p-6 rounded-xl bg-background-card border border-border overflow-x-auto">
              <pre className="text-sm text-text-secondary font-mono whitespace-pre">
                {project.architecture}
              </pre>
            </div>
          </motion.section>

          {/* Key Features */}
          <motion.section
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-heading font-bold text-text-primary mb-4">
              Key Features
            </h2>
            <ul className="grid md:grid-cols-2 gap-4">
              {project.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg bg-background-card border border-border"
                >
                  <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-text-secondary">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Results */}
          <motion.section
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-heading font-bold text-text-primary mb-4">
              Results & Impact
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {project.results.map((result, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-accent/10 border border-accent/20 text-center"
                >
                  <span className="text-accent font-medium">{result}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Gallery */}
          {project.gallery.length > 0 && (
            <motion.section
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4">
                Gallery
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {project.gallery.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-video rounded-lg overflow-hidden bg-background-card border border-border"
                  >
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, rgba(0, 212, 255, 0.05), rgba(0, 212, 255, 0.02))`,
                      }}
                    >
                      <span className="text-text-muted text-sm">
                        Screenshot {index + 1}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}
        </div>
      </div>

      {/* Next Project */}
      <motion.section
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="container-custom mt-20"
      >
        <div className="border-t border-border pt-12">
          <p className="text-sm text-text-muted uppercase tracking-wider mb-4">
            Next Project
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex items-center justify-between p-6 rounded-xl bg-background-card border border-border hover:border-accent/50 transition-all"
          >
            <div>
              <h3 className="text-2xl font-heading font-bold text-text-primary group-hover:text-accent transition-colors">
                {nextProject.title}
              </h3>
              <p className="mt-1 text-text-secondary">{nextProject.oneLiner}</p>
            </div>
            <ArrowRight className="w-6 h-6 text-text-muted group-hover:text-accent group-hover:translate-x-2 transition-all" />
          </Link>
        </div>
      </motion.section>
    </div>
  )
}
