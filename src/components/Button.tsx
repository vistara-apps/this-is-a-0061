import React from 'react'
import { clsx } from 'clsx'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:pointer-events-none',
        {
          // Variants
          'bg-primary text-white hover:bg-primary/90 shadow-sm': variant === 'primary',
          'bg-accent text-white hover:bg-accent/90 shadow-sm': variant === 'secondary',
          'border border-gray-300 bg-surface hover:bg-bg text-text-primary': variant === 'outline',
          'hover:bg-bg text-text-secondary hover:text-text-primary': variant === 'ghost',
          
          // Sizes
          'h-8 px-3 text-sm rounded-md': size === 'sm',
          'h-10 px-4 text-sm rounded-md': size === 'md',
          'h-12 px-6 text-base rounded-lg': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}