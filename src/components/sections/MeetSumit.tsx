'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Mail, Briefcase, GraduationCap, Award, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const highlights = [
  { icon: Briefcase, label: 'Product Engineer', value: 'UrsDigitally' },
  { icon: GraduationCap, label: 'B.Tech CSE', value: 'IEM Kolkata' },
  { icon: Award, label: 'CGPA', value: '9.2' },
  { icon: MapPin, label: 'Location', value: 'Kolkata, India' },
]

export function MeetSumit() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background" />
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Portrait with effects */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Rotating ring */}
              <motion.div
                animate={prefersReducedMotion ? {} : { rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-8 rounded-full border border-accent/20"
              />
              <motion.div
                animate={prefersReducedMotion ? {} : { rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-16 rounded-full border border-border/30"
                style={{ borderStyle: 'dashed' }}
              />

              {/* Glow effect */}
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl scale-75" />

              {/* Portrait container */}
              <div className="relative w-[320px] h-[400px] md:w-[380px] md:h-[480px]">
                <Image
                  src="/pic.png"
                  alt="Sumit Kumar Das"
                  fill
                  className="object-contain object-center drop-shadow-2xl"
                  sizes="(max-width: 768px) 320px, 380px"
                />
              </div>

              {/* Floating badges */}
              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -right-4 top-1/4 px-4 py-2 rounded-xl bg-background-card/90 backdrop-blur-sm border border-border shadow-lg"
              >
                <p className="text-sm font-medium text-accent">900+ GitHub</p>
                <p className="text-xs text-text-secondary">Contributions</p>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -left-4 bottom-1/4 px-4 py-2 rounded-xl bg-background-card/90 backdrop-blur-sm border border-border shadow-lg"
              >
                <p className="text-sm font-medium text-accent">15+ Brands</p>
                <p className="text-xs text-text-secondary">Delivered</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              Meet the Developer
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-6">
              Hi, I&apos;m <span className="text-accent">Sumit Kumar Das</span>
            </h2>

            <p className="text-lg text-text-secondary mb-6 leading-relaxed">
              A passionate Software Development Engineer with expertise in building real-world products
              across Web, AI, and Cybersecurity. I&apos;ve worked with IIIT Delhi, Wipro DICE, and various
              startups, delivering solutions for 15+ brands across healthcare, fintech, retail, and SaaS.
            </p>

            <p className="text-text-secondary mb-8 leading-relaxed">
              Currently focused on scalable system design, GenAI workflows, and creating clean, 
              user-centric experiences. I believe in writing code that not only works but tells a story.
            </p>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-background-card border border-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">{item.label}</p>
                    <p className="text-sm font-medium text-text-primary">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="primary" href="/about" icon={<ArrowRight className="w-5 h-5" />}>
                More About Me
              </Button>
              <Button variant="secondary" href={`mailto:${profileData.personal.email}`}>
                <Mail className="w-4 h-4 mr-2" />
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
