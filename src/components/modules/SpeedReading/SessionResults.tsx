import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { useStore } from '../../../store/useStore'
import StatCounter from '../../shared/StatCounter'
import { SessionStats } from './WordFlasher'

interface SessionResultsProps {
  stats: SessionStats
  onTrainAgain: () => void
}

export default function SessionResults({ stats, onTrainAgain }: SessionResultsProps) {
  const navigate = useNavigate()
  const { addXP, updateModuleStat, updateStreak } = useStore()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Update store
    addXP(50) // Completion bonus
    updateModuleStat('speedReading', 'totalWordsRead', stats.wordsRead)
    updateModuleStat('speedReading', 'sessionsCompleted', 1)
    if (stats.averageWPM > 0) {
      updateModuleStat('speedReading', 'bestWPM', stats.averageWPM)
    }
    updateStreak()

    // Animate in
    gsap.fromTo(containerRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
    )
  }, [stats, addXP, updateModuleStat, updateStreak])

  const handleTrainAgain = () => {
    onTrainAgain()
  }

  const handleBackToHub = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-void flex items-center justify-center px-4">
      <div ref={containerRef} className="max-w-2xl w-full">
        <div className="glass p-8 rounded-2xl text-center space-y-8">
          {/* Header */}
          <div>
            <div className="text-6xl mb-4">🔥</div>
            <h2 className="font-display text-4xl font-bold text-neon-cyan mb-2">
              Session Complete!
            </h2>
            <p className="font-serif text-text-secondary">
              Great work training your eyes
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass p-6 rounded-xl">
              <div className="font-mono text-sm uppercase tracking-wider text-text-muted mb-2">
                Words Read
              </div>
              <div className="font-display text-4xl font-bold text-neon-cyan">
                <StatCounter value={stats.wordsRead} />
              </div>
            </div>
            <div className="glass p-6 rounded-xl">
              <div className="font-mono text-sm uppercase tracking-wider text-text-muted mb-2">
                Average WPM
              </div>
              <div className="font-display text-4xl font-bold text-neon-lime">
                <StatCounter value={stats.averageWPM} />
              </div>
            </div>
            <div className="glass p-6 rounded-xl">
              <div className="font-mono text-sm uppercase tracking-wider text-text-muted mb-2">
                Duration
              </div>
              <div className="font-display text-4xl font-bold text-neon-violet">
                <StatCounter value={Math.round(stats.duration)} suffix="s" />
              </div>
            </div>
          </div>

          {/* XP Earned */}
          <div className="glass p-6 rounded-xl bg-neon-cyan/10 border-neon-cyan/30">
            <div className="font-mono text-sm uppercase tracking-wider text-text-muted mb-2">
              XP Earned
            </div>
            <div className="font-display text-5xl font-bold text-neon-cyan">
              +50
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleTrainAgain}
              className="flex-1 font-mono py-4 border-2 border-neon-cyan text-neon-cyan rounded-lg hover:bg-neon-cyan hover:text-void transition-all"
            >
              Train Again
            </button>
            <button
              onClick={handleBackToHub}
              className="flex-1 font-mono py-4 border-2 border-glass-border text-text-secondary rounded-lg hover:border-text-primary hover:text-text-primary transition-all"
            >
              Back to Hub
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
