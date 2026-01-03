'use client'

import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'CTO',
    company: 'TechStart India',
    quote: 'Sumit delivered our MVP in record time. His understanding of both frontend and backend made the entire process seamless. The WebRTC implementation was flawless.',
    rating: 5,
  },
  {
    name: 'Priya Mehta',
    role: 'Product Manager',
    company: 'HealthTech Solutions',
    quote: 'Working with Sumit on our AI-driven health tracking system was exceptional. He brought both technical expertise and product thinking to every discussion.',
    rating: 5,
  },
  {
    name: 'Amit Patel',
    role: 'Founder',
    company: 'BlockChain Ventures',
    quote: 'The blockchain traceability solution Sumit built exceeded our expectations. His attention to security and smart contract design was impressive.',
    rating: 5,
  },
]

export function Testimonials() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="section relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background-secondary/30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary">
            What People Say
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Feedback from clients and collaborators I&apos;ve worked with.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative p-6 rounded-2xl bg-background-card border border-border hover:border-accent/30 transition-all duration-300">
                {/* Quote icon */}
                <div className="absolute -top-3 -left-3 w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Quote className="w-5 h-5 text-accent" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4 pt-2">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-text-secondary leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <span className="text-accent font-semibold text-sm">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">{testimonial.name}</p>
                    <p className="text-sm text-text-muted">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={prefersReducedMotion ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-text-muted mt-8"
        >
          * Demo testimonials - Real testimonials coming soon
        </motion.p>
      </div>
    </section>
  )
}
