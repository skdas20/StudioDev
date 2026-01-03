'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface SlantedCardProps {
  children: React.ReactNode
  className?: string
  tiltDegree?: number
  glowColor?: string
  href?: string
  onClick?: () => void
}

export function SlantedCard({
  children,
  className,
  tiltDegree = -2,
  glowColor = 'rgba(0, 212, 255, 0.3)',
  href,
  onClick,
}: SlantedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return

    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const mouseX = e.clientX - centerX
    const mouseY = e.clientY - centerY

    const rotateXValue = (mouseY / (rect.height / 2)) * -5
    const rotateYValue = (mouseX / (rect.width / 2)) * 5

    setRotateX(rotateXValue)
    setRotateY(rotateYValue)
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
    setIsHovered(false)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const cardContent = (
    <motion.div
      ref={cardRef}
      className={cn(
        'relative rounded-2xl bg-background-card border border-border overflow-hidden',
        'transition-all duration-300 ease-smooth',
        className
      )}
      style={{
        transform: prefersReducedMotion
          ? 'none'
          : `perspective(1000px) rotateX(${isHovered ? rotateX : 0}deg) rotateY(${isHovered ? rotateY : 0}deg) rotate(${isHovered ? 0 : tiltDegree}deg)`,
        boxShadow: isHovered
          ? `0 20px 40px ${glowColor}, 0 0 0 1px ${glowColor}`
          : '0 4px 20px rgba(0, 0, 0, 0.3)',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? {} : { y: -4 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Glow border effect */}
      <div
        className={cn(
          'absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300',
          isHovered && 'opacity-100'
        )}
        style={{
          background: `linear-gradient(135deg, ${glowColor}, transparent)`,
          padding: '1px',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )

  if (href) {
    return (
      <a href={href} className="block" onClick={onClick}>
        {cardContent}
      </a>
    )
  }

  if (onClick) {
    return (
      <button onClick={onClick} className="block w-full text-left">
        {cardContent}
      </button>
    )
  }

  return cardContent
}
