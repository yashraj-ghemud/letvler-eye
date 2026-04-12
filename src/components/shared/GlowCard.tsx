import React from 'react'
import { cn } from '../../utils/cn'

interface GlowCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: 'cyan' | 'violet' | 'lime' | 'pink' | 'amber'
  onClick?: () => void
}

const glowColors = {
  cyan: 'hover:shadow-[0_0_30px_rgba(0,245,255,0.4)] border-neon-cyan/30',
  violet: 'hover:shadow-[0_0_30px_rgba(155,0,255,0.4)] border-neon-violet/30',
  lime: 'hover:shadow-[0_0_30px_rgba(180,255,0,0.4)] border-neon-lime/30',
  pink: 'hover:shadow-[0_0_30px_rgba(255,0,110,0.4)] border-neon-pink/30',
  amber: 'hover:shadow-[0_0_30px_rgba(255,184,0,0.4)] border-neon-amber/30',
}

export default function GlowCard({ children, className, glowColor = 'cyan', onClick }: GlowCardProps) {
  return (
    <div
      className={cn(
        'glass p-6 transition-all duration-300 hover:-translate-y-2 cursor-pointer',
        glowColors[glowColor],
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
