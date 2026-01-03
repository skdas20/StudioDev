'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Award, Download, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Experience } from '@/components/sections/Experience'
import { Skills } from '@/components/sections/Skills'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function AboutPageClient() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 gradient-radial-top" />

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-text-primary">
                About Me
              </h1>
              <p className="mt-4 text-lg text-text-secondary">
                The story behind the code
              </p>
            </motion.div>

            {/* Profile Card */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-8 rounded-2xl bg-background-card border border-border"
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Avatar - no frame, transparent bg */}
                <div className="relative w-36 h-44 flex-shrink-0">
                  <Image
                    src="/pic.png"
                    alt="Sumit Kumar Das"
                    fill
                    className="object-contain drop-shadow-lg"
                  />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h2 className="text-2xl font-heading font-bold text-text-primary">
                    {profileData.personal.name}
                  </h2>
                  <p className="text-accent font-medium mt-1">
                    {profileData.personal.title}
                  </p>

                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-text-secondary">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-accent" />
                      {profileData.personal.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <GraduationCap className="w-4 h-4 text-accent" />
                      B.Tech CSE, IEM Kolkata
                    </span>
                  </div>

                  <p className="mt-6 text-text-secondary leading-relaxed">
                    I&apos;m a Software Development Engineer specializing in designing and
                    developing reliable, scalable, and secure systems. Over the past two
                    years, I&apos;ve worked with IIIT Delhi, Wipro DICE, and various startups
                    on projects involving web development, AI applications, WebRTC
                    platforms, and cybersecurity solutions.
                  </p>

                  <p className="mt-4 text-text-secondary leading-relaxed">
                    I&apos;ve delivered solutions for over 15 brands and independent clients
                    across industries such as healthcare, fintech, retail, and SaaS. I
                    actively contribute to open-source projects and competitive
                    programming.
                  </p>

                  <div className="mt-6">
                    <Button
                      variant="primary"
                      href="/resume.pdf"
                      icon={<Download className="w-4 h-4" />}
                      iconPosition="left"
                    >
                      Download Resume
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-12"
            >
              <h3 className="text-xl font-heading font-bold text-text-primary mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-accent" />
                Achievements & Certifications
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                {[
                  'Meta Certified Front-End Developer',
                  'IIIT-D Cybersecurity Training',
                  'University of Colorado - System Security',
                  'Spoken French (Ramakrishna Mission)',
                  'Runner-up IEMHacks 3.0 & Hack Spectrum 2025',
                  'Finalist - DevFest, Hackoasis, SIH 2024',
                  '7+ Letters of Recommendation',
                  'French Embassy Coordinator - Choose France Tour 2025',
                ].map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg bg-background-secondary border border-border"
                  >
                    <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">{achievement}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-12"
            >
              <h3 className="text-xl font-heading font-bold text-text-primary mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-accent" />
                Education
              </h3>

              <div className="space-y-4">
                <div className="p-6 rounded-xl bg-background-card border border-border">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-heading font-bold text-text-primary">
                        B.Tech, Computer Science & Engineering
                      </h4>
                      <p className="text-accent">
                        Institute of Engineering & Management, Kolkata
                      </p>
                      <p className="text-sm text-text-muted mt-1">
                        Minor: Cybersecurity
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-text-secondary">Expected May 2026</p>
                      <p className="text-accent font-semibold">CGPA: 9.2</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-background-card border border-border">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-heading font-bold text-text-primary">
                        ISC (High School)
                      </h4>
                      <p className="text-accent">
                        St. Joseph and Mary&apos;s School, Kolkata
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-text-secondary">2023</p>
                      <p className="text-accent font-semibold">GPA: 95%</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <Experience />

      {/* Skills Section */}
      <Skills />
    </div>
  )
}
