'use client'

import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface ButtonProps {
  children?: React.ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      href,
      icon,
      iconPosition = 'right',
      disabled,
      type = 'button',
      onClick,
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion()

    const baseStyles = cn(
      'relative inline-flex items-center justify-center gap-2 font-medium rounded-xl',
      'transition-all duration-200 ease-smooth',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary',
      'disabled:opacity-50 disabled:cursor-not-allowed'
    )

    const variants = {
      primary: cn(
        'bg-accent text-background-primary',
        'hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/25',
        'active:scale-[0.98]'
      ),
      secondary: cn(
        'bg-transparent border border-border text-text-primary',
        'hover:bg-background-card hover:border-border-hover',
        'active:scale-[0.98]'
      ),
      ghost: cn(
        'bg-transparent text-text-secondary',
        'hover:text-text-primary hover:bg-background-card',
        'active:scale-[0.98]'
      ),
    }

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    }

    const buttonContent = (
      <>
        {icon && iconPosition === 'left' && (
          <span className="flex-shrink-0">{icon}</span>
        )}
        {children}
        {icon && iconPosition === 'right' && (
          <span className="flex-shrink-0">{icon}</span>
        )}
      </>
    )

    const motionProps = prefersReducedMotion
      ? {}
      : {
          whileHover: { scale: 1.02 },
          whileTap: { scale: 0.98 },
          transition: { duration: 0.15, ease: 'easeInOut' },
        }

    if (href) {
      return (
        <motion.a
          href={href}
          className={cn(baseStyles, variants[variant], sizes[size], className)}
          {...motionProps}
        >
          {buttonContent}
        </motion.a>
      )
    }

    return (
      <motion.button
        ref={ref}
        type={type}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled}
        onClick={onClick}
        {...motionProps}
      >
        {buttonContent}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
