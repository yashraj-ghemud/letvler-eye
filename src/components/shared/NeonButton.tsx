import React from 'react'
import { cn } from '../../utils/cn'

interface NeonButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  color?: 'cyan' | 'violet' | 'lime' | 'pink' | 'amber'
  size?: 'sm' | 'md' | 'lg'
  disabled?: false
}

const colorStyles = {
  cyan: 'bg-neon-cyan/10 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-void',
  violet: 'bg-neon-violet/10 border-neon-violet text-neon-violet hover:bg-neon-violet hover:text-void',
  lime: 'bg-neon-lime/10 border-neon-lime text-neon-lime hover:bg-neon-lime hover:text-void',
  pink: 'bg-neon-pink/10 border-neon-pink text-neon-pink hover:bg-neon-pink hover:text-void',
  amber: 'bg-neon-amber/10 border-neon-amber text-neon-amber hover:bg-neon-amber hover:text-void',
}

const sizeStyles = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function NeonButton({
  children,
  onClick,
  className,
  color = 'cyan',
  size = 'md',
  disabled = false,
}: NeonButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'font-mono uppercase tracking-wider border-2 rounded-lg transition-all duration-300',
        'hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
        'animate-pulse-glow',
        colorStyles[color],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </button>
  )
}
