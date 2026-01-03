'use client'

import { motion } from 'framer-motion'
import { Mail, Copy, Github, Linkedin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Toast } from '@/components/ui/Toast'
import { useToast } from '@/hooks/useToast'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function Contact() {
  const prefersReducedMotion = useReducedMotion()
  const { toast, showToast, hideToast } = useToast()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.personal.email)
      showToast('Email copied to clipboard!', 'success')
    } catch {
      showToast('Failed to copy email', 'error')
    }
  }

  const socialIcons: Record<string, React.ReactNode> = {
    github: <Github className="w-5 h-5" />,
    linkedin: <Linkedin className="w-5 h-5" />,
  }

  return (
    <section id="contact" className="section relative bg-background-secondary/30">
      <div className="container-custom relative z-10">
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text-primary">
            Let&apos;s build something{' '}
            <span className="text-gradient">impressive.</span>
          </h2>

          <p className="mt-6 text-lg text-text-secondary">
            Have a project in mind? I&apos;m always open to discussing new opportunities,
            collaborations, or just having a chat about tech.
          </p>

          {/* Email Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Button
              variant="primary"
              size="lg"
              href={`mailto:${profileData.personal.email}`}
              icon={<Mail className="w-5 h-5" />}
              iconPosition="left"
            >
              Send Email
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={copyEmail}
              icon={<Copy className="w-5 h-5" />}
              iconPosition="left"
            >
              Copy Email
            </Button>
          </div>

          {/* Email Display */}
          <p className="mt-4 text-text-muted">{profileData.personal.email}</p>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 mt-10">
            {profileData.personal.socials.map((social) => (
              <motion.a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-background-card border border-border text-text-secondary hover:text-accent hover:border-accent/50 transition-all"
                whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
              >
                {socialIcons[social.icon]}
                <span className="font-medium">{social.platform}</span>
              </motion.a>
            ))}
          </div>

          {/* Contact Form Alternative */}
          <div className="mt-16 p-8 rounded-2xl bg-background-card border border-border">
            <h3 className="text-xl font-heading font-bold text-text-primary mb-4">
              Prefer a form?
            </h3>
            <p className="text-text-secondary mb-6">
              Fill out the details and I&apos;ll get back to you within 24 hours.
            </p>

            <form
              action={`mailto:${profileData.personal.email}`}
              method="POST"
              encType="text/plain"
              className="space-y-4 text-left"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-text-primary mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-text-primary mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                Send Message
              </Button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </section>
  )
}
