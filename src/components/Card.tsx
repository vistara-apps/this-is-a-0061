import React from 'react'
import { clsx } from 'clsx'

interface CardProps {
  variant?: 'default' | 'elevated'
  className?: string
  children: React.ReactNode
}

export function Card({ variant = 'default', className, children }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-surface dark:bg-dark-surface rounded-lg border border-gray-200 dark:border-gray-700',
        {
          'shadow-card': variant === 'elevated',
        },
        className
      )}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  className?: string
  children: React.ReactNode
}

export function CardHeader({ className, children }: CardHeaderProps) {
  return (
    <div className={clsx('p-6 pb-3', className)}>
      {children}
    </div>
  )
}

interface CardContentProps {
  className?: string
  children: React.ReactNode
}

export function CardContent({ className, children }: CardContentProps) {
  return (
    <div className={clsx('p-6 pt-3', className)}>
      {children}
    </div>
  )
}
