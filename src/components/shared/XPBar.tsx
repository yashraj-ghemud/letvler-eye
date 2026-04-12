import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useStore } from '../../store/useStore'

interface XPBarProps {
  className?: string
}

export default function XPBar({ className = '' }: XPBarProps) {
  const { userProgress } = useStore()
  const barRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)

  const RANKS = [
    { name: 'Blurry Eye', minXP: 0 },
    { name: 'Waking Eye', minXP: 500 },
    { name: 'Sharp Eye', minXP: 1500 },
    { name: 'Focused Eye', minXP: 4000 },
    { name: 'Eagle Eye', minXP: 10000 },
    { name: 'Hawk Vision', minXP: 25000 },
    { name: 'Apex Vision', minXP: 60000 },
  ]

  // Find current and next rank
  let currentRank = RANKS[0]
  let nextRank = RANKS[1]
  
  for (let i = 0; i < RANKS.length; i++) {
    if (userProgress.xp >= RANKS[i].minXP) {
      currentRank = RANKS[i]
      nextRank = RANKS[i + 1] || RANKS[i]
    }
  }

  const progress = nextRank === currentRank 
    ? 100 
    : ((userProgress.xp - currentRank.minXP) / (nextRank.minXP - currentRank.minXP)) * 100

  useEffect(() => {
    if (fillRef.current) {
      gsap.fromTo(fillRef.current, 
        { width: '0%' },
        { width: `${progress}%`, duration: 1, ease: 'power2.out' }
      )
    }
  }, [progress])

  return (
    <div ref={barRef} className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2 font-mono text-sm">
        <span className="text-neon-cyan">{currentRank.name}</span>
        <span className="text-text-secondary">{userProgress.xp.toLocaleString()} XP</span>
      </div>
      <div className="h-2 bg-deep rounded-full overflow-hidden">
        <div
          ref={fillRef}
          className="h-full bg-gradient-to-r from-neon-cyan to-neon-violet rounded-full"
          style={{ width: '0%' }}
        />
      </div>
      {nextRank !== currentRank && (
        <div className="text-right text-xs text-text-muted mt-1 font-mono">
          {nextRank.minXP.toLocaleString()} XP to {nextRank.name}
        </div>
      )}
    </div>
  )
}
