'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, Linkedin, ArrowUp, Mail } from 'lucide-react'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function Footer() {
  const prefersReducedMotion = useReducedMotion()
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  const socialIcons: Record<string, React.ReactNode> = {
    github: <Github className="w-5 h-5" />,
    linkedin: <Linkedin className="w-5 h-5" />,
  }

  return (
    <footer className="relative border-t border-border bg-background-secondary/50">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-block text-2xl font-heading font-bold text-text-primary hover:text-accent transition-colors"
            >
              <span className="text-accent">SKD</span>
            </Link>
            <p className="mt-4 text-text-secondary max-w-md">
              Full-stack product engineer focused on scalable systems, GenAI workflows, and clean UX.
              Building real-world products across Web, AI, and Security.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {profileData.personal.socials.map((social) => (
                <motion.a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-background-card border border-border text-text-secondary hover:text-accent hover:border-accent/50 transition-all"
                  whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                  whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
                  aria-label={`Visit ${social.platform}`}
                >
                  {socialIcons[social.icon]}
                </motion.a>
              ))}
              <motion.a
                href={`mailto:${profileData.personal.email}`}
                className="p-2 rounded-lg bg-background-card border border-border text-text-secondary hover:text-accent hover:border-accent/50 transition-all"
                whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
                aria-label="Send email"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Work', href: '/work' },
                { label: 'About', href: '/about' },
                { label: 'Writing', href: '/writing' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${profileData.personal.email}`}
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  {profileData.personal.email}
                </a>
              </li>
              <li className="text-text-secondary">
                {profileData.personal.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-12 pt-8 border-t border-border">
          <p className="text-sm text-text-muted">
            © {currentYear} {profileData.personal.name}. All rights reserved.
          </p>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
            whileHover={prefersReducedMotion ? {} : { y: -2 }}
            aria-label="Scroll to top"
          >
            Back to top
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
