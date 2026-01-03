'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Sparkles, Code, Brain, Shield, Database, Globe, Cpu } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// Floating tech icons configuration
const floatingIcons = [
  { Icon: Code, label: 'Full Stack', x: -140, y: -100, delay: 0 },
  { Icon: Brain, label: 'AI/ML', x: 140, y: -80, delay: 0.1 },
  { Icon: Shield, label: 'Security', x: -120, y: 100, delay: 0.2 },
  { Icon: Database, label: 'Backend', x: 160, y: 120, delay: 0.3 },
  { Icon: Globe, label: 'Web', x: -160, y: 10, delay: 0.4 },
  { Icon: Cpu, label: 'Systems', x: 180, y: 0, delay: 0.5 },
]

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 100])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  // Mouse tracking for parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  // Pre-compute all transforms at the top level (React hooks rules)
  const orbX = useTransform(springX, (v) => -v * 0.5)
  const orbY = useTransform(springY, (v) => -v * 0.5)
  const portraitX = useTransform(springX, (v) => v * 0.3)
  const portraitY = useTransform(springY, (v) => v * 0.3)

  useEffect(() => {
    if (prefersReducedMotion) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      const x = (clientX - innerWidth / 2) / innerWidth
      const y = (clientY - innerHeight / 2) / innerHeight
      mouseX.set(x * 30)
      mouseY.set(y * 30)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY, prefersReducedMotion])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Animated mesh grid background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="rgba(0, 212, 255, 0.3)"
                strokeWidth="0.5"
              />
            </pattern>
            <radialGradient id="gridFade" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="gridMask">
              <rect width="100%" height="100%" fill="url(#gridFade)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" mask="url(#gridMask)" />
        </svg>
      </div>

      {/* Gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%)',
          x: springX,
          y: springY,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.1) 0%, transparent 70%)',
          x: orbX,
          y: orbY,
        }}
      />

      <motion.div
        style={prefersReducedMotion ? {} : { y, opacity }}
        className="container-custom relative z-10"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Content */}
          <div className="max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Available for new projects
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text-primary leading-tight"
            >
              {profileData.personal.headline}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg md:text-xl text-text-secondary leading-relaxed"
            >
              {profileData.personal.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <Button
                variant="primary"
                size="lg"
                href="/work"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                View Case Studies
              </Button>
              <Button variant="secondary" size="lg" href="/contact">
                Contact
              </Button>
            </motion.div>

            {/* Trust Bar */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 mt-10"
            >
              {profileData.stats.map((stat, index) => (
                <div
                  key={index}
                  className="px-4 py-2 rounded-lg bg-background-card border border-border text-sm"
                >
                  <span className="text-accent font-semibold">{stat.value}</span>{' '}
                  <span className="text-text-secondary">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Portrait with effects - NO FRAME, transparent background */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative h-[500px] lg:h-[600px] hidden lg:flex items-center justify-center"
          >
            {/* Floating tech icons */}
            {floatingIcons.map(({ Icon, label, x, y, delay }, index) => (
              <motion.div
                key={label}
                initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + delay }}
                className="absolute z-20"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? {}
                      : {
                          y: [0, -10, 0],
                          rotate: [0, 5, -5, 0],
                        }
                  }
                  transition={{
                    duration: 4 + index * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-background-card/90 backdrop-blur-sm border border-border shadow-lg"
                >
                  <Icon className="w-4 h-4 text-accent" />
                  <span className="text-xs font-medium text-text-primary">{label}</span>
                </motion.div>
              </motion.div>
            ))}

            {/* Rotating rings */}
            <motion.div
              animate={prefersReducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[400px] h-[400px] rounded-full border border-accent/20"
            />
            <motion.div
              animate={prefersReducedMotion ? {} : { rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[500px] h-[500px] rounded-full border border-border/30"
              style={{ borderStyle: 'dashed' }}
            />

            {/* Glow behind image */}
            <div className="absolute w-[400px] h-[400px] bg-accent/20 rounded-full blur-3xl" />

            {/* Portrait - NO FRAME, just the image with transparent bg */}
            <motion.div
              style={
                prefersReducedMotion
                  ? {}
                  : {
                      x: portraitX,
                      y: portraitY,
                    }
              }
              className="relative z-10 -mt-16"
            >
              {/* Image container - no border, no frame - BIGGER */}
              <div className="relative w-[380px] h-[480px]">
                <Image
                  src="/pic.png"
                  alt="Sumit Kumar Das"
                  fill
                  className="object-contain object-center drop-shadow-2xl"
                  priority
                  sizes="380px"
                />
                
                {/* Subtle glow effect under the image */}
                <div 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[250px] h-[60px] bg-accent/30 blur-2xl rounded-full"
                />
              </div>

              {/* Name tag below image - centered */}
              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 px-5 py-3 rounded-xl bg-background-card/90 backdrop-blur-sm border border-border shadow-lg"
              >
                <p className="text-base font-medium text-text-primary whitespace-nowrap">
                  Sumit Kumar Das
                </p>
                <p className="text-sm text-accent text-center">Product Engineer</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={prefersReducedMotion ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-border flex items-start justify-center p-2"
        >
          <motion.div
            animate={prefersReducedMotion ? {} : { opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-accent rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
