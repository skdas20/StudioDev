'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function NotFound() {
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
          {/* 404 */}
          <div className="text-[150px] md:text-[200px] font-heading font-bold text-accent/20 leading-none select-none">
            404
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-text-primary -mt-8">
            Page Not Found
          </h1>

          {/* Description */}
          <p className="mt-4 text-lg text-text-secondary">
            Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Button
              variant="primary"
              href="/"
              icon={<Home className="w-5 h-5" />}
              iconPosition="left"
            >
              Go Home
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.history.back()}
              icon={<ArrowLeft className="w-5 h-5" />}
              iconPosition="left"
            >
              Go Back
            </Button>
          </div>

          {/* Quick Links */}
          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-sm text-text-muted mb-4">Or check out these pages:</p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { label: 'Work', href: '/work' },
                { label: 'About', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
