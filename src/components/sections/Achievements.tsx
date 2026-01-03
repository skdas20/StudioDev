'use client'

import { motion } from 'framer-motion'
import { Trophy, Github, Code2, Shield, Flame, Package } from 'lucide-react'
import profileData from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const iconMap: Record<string, React.ElementType> = {
  'GitHub Contributions': Github,
  'LeetCode Top': Code2,
  'TryHackMe Top': Shield,
  'Daily Streak': Flame,
  'VaultX Downloads': Package,
}

export function Achievements() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            Achievements
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary">
            Milestones & Recognition
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {profileData.achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.label] || Trophy
            return (
              <motion.div
                key={achievement.label}
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative p-6 rounded-2xl bg-background-card border border-border hover:border-accent/50 transition-all duration-300 h-full flex flex-col items-center text-center">
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    
                    <p className="text-2xl md:text-3xl font-bold text-accent mb-1">
                      {achievement.value}
                    </p>
                    
                    <p className="text-sm text-text-secondary">
                      {achievement.label}
                    </p>
                    
                    {achievement.description && (
                      <p className="text-xs text-text-secondary/70 mt-1">
                        {achievement.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
