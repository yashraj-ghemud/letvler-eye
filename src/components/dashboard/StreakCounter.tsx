import React from 'react'
import { useStore } from '../../store/useStore'
import { Flame } from 'lucide-react'

export default function StreakCounter() {
  const { userProgress } = useStore()

  return (
    <div className="glass px-4 py-3 rounded-lg flex items-center gap-3">
      <Flame className="w-6 h-6 text-neon-amber animate-pulse-slow" />
      <div>
        <div className="font-mono text-2xl font-bold text-neon-amber">
          {userProgress.streak}
        </div>
        <div className="font-mono text-xs text-text-secondary uppercase tracking-wider">
          Day Streak
        </div>
      </div>
    </div>
  )
}
