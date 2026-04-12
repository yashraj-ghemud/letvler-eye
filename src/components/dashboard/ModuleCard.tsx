import React from 'react'
import { useNavigate } from 'react-router-dom'
import GlowCard from '../shared/GlowCard'
import { cn } from '../../utils/cn'

interface ModuleCardProps {
  id: string
  name: string
  icon: string
  colorAccent: 'cyan' | 'violet' | 'lime' | 'pink' | 'amber'
  description: string
  locked?: boolean
}

const colorMap = {
  cyan: 'text-neon-cyan',
  violet: 'text-neon-violet',
  lime: 'text-neon-lime',
  pink: 'text-neon-pink',
  amber: 'text-neon-amber',
}

export default function ModuleCard({ id, name, icon, colorAccent, description, locked = false }: ModuleCardProps) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (!locked) {
      navigate(`/module/${id}`)
    }
  }

  return (
    <GlowCard
      glowColor={colorAccent}
      onClick={handleClick}
      className={cn(
        'relative overflow-hidden group',
        locked && 'opacity-50 cursor-not-allowed'
      )}
    >
      {locked && (
        <div className="absolute inset-0 bg-void/50 flex items-center justify-center z-10">
          <span className="font-mono text-text-muted">🔒 Coming Soon</span>
        </div>
      )}
      
      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      
      <h3 className={cn('font-mono text-lg uppercase tracking-wider mb-2', colorMap[colorAccent])}>
        {name}
      </h3>
      
      <p className="font-serif text-text-secondary text-sm">
        {description}
      </p>

      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className={cn('font-mono text-xs', colorMap[colorAccent])}>
          →
        </span>
      </div>
    </GlowCard>
  )
}
