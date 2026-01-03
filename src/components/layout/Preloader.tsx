'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [isAnimating, setIsAnimating] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    // Show preloader for 3.5 seconds minimum
    const duration = prefersReducedMotion ? 1500 : 4000
    const timer = setTimeout(() => {
      setIsAnimating(false)
      setTimeout(onComplete, 500)
    }, duration)

    return () => clearTimeout(timer)
  }, [onComplete, prefersReducedMotion])

  // Letter animation variants
  const letterVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.5 + i * 0.1,
        duration: 0.5,
        ease: [0.2, 0.65, 0.3, 0.9],
      },
    }),
  }

  const name = "Sumit Kumar Das"

  return (
    <AnimatePresence>
      {isAnimating && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background-primary"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(0, 212, 255, 0.1), transparent)',
              }}
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      scale: [1, 1.3, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          {/* Noise overlay */}
          <div className="absolute inset-0 noise-overlay" />

          {/* Signature animation */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Animated name with letter-by-letter reveal */}
            <div className="flex flex-wrap justify-center gap-x-4">
              {name.split(' ').map((word, wordIndex) => (
                <div key={wordIndex} className="flex">
                  {word.split('').map((letter, letterIndex) => {
                    // Calculate global index for staggered animation
                    let globalIndex = letterIndex
                    for (let i = 0; i < wordIndex; i++) {
                      globalIndex += name.split(' ')[i].length
                    }
                    
                    return (
                      <motion.span
                        key={`${wordIndex}-${letterIndex}`}
                        custom={globalIndex}
                        variants={prefersReducedMotion ? {} : letterVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-5xl md:text-7xl font-heading font-bold"
                        style={{
                          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 50%, #ffffff 100%)',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        {letter}
                      </motion.span>
                    )
                  })}
                </div>
              ))}
            </div>

            {/* Underline animation */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 2, duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }}
              className="mt-6 h-0.5 w-48 md:w-72 bg-gradient-to-r from-transparent via-accent to-transparent origin-center"
            />

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="mt-6 text-text-secondary text-base md:text-lg tracking-[0.3em] uppercase"
            >
              Product Engineer
            </motion.p>

            {/* Loading dots */}
            <motion.div
              className="mt-10 flex justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-accent"
                    animate={
                      prefersReducedMotion
                        ? {}
                        : {
                            scale: [1, 1.4, 1],
                            opacity: [0.4, 1, 0.4],
                          }
                    }
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
