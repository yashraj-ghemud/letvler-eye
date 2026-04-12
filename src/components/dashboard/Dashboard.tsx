import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import XPBar from '../shared/XPBar'
import StreakCounter from './StreakCounter'
import ModuleCard from './ModuleCard'
import { Eye, ArrowLeft } from 'lucide-react'

const modules = [
  {
    id: 'speed-reading',
    name: 'Speed Reading',
    icon: '📖',
    colorAccent: 'cyan' as const,
    description: 'Train your reading speed with RSVP technique',
    locked: false,
  },
  {
    id: 'focus-lock',
    name: 'Focus Lock',
    icon: '🎯',
    colorAccent: 'lime' as const,
    description: 'Improve concentration and focus duration',
    locked: false,
  },
  {
    id: 'peripheral-expand',
    name: 'Peripheral Expand',
    icon: '👁️',
    colorAccent: 'violet' as const,
    description: 'Expand your peripheral vision range',
    locked: false,
  },
  {
    id: 'color-sharp',
    name: 'Color Sharp',
    icon: '🌈',
    colorAccent: 'pink' as const,
    description: 'Enhance color discrimination skills',
    locked: false,
  },
  {
    id: 'visual-memory',
    name: 'Visual Memory',
    icon: '🧩',
    colorAccent: 'amber' as const,
    description: 'Train visual working memory',
    locked: false,
  },
  {
    id: 'eye-flex',
    name: 'Eye Flex',
    icon: '🔋',
    colorAccent: 'cyan' as const,
    description: 'Anti-fatigue eye exercises',
    locked: false,
  },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { userProgress } = useStore()

  return (
    <div className="min-h-screen bg-void">
      {/* Header */}
      <header className="glass border-b border-glass-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Eye className="w-8 h-8 text-neon-cyan" />
            <h1 className="font-display text-2xl font-bold text-text-primary">
              VisionX
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <StreakCounter />
            <button
              onClick={() => navigate('/')}
              className="glass px-4 py-2 rounded-lg font-mono text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4 inline mr-2" />
              Back
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-2">
            Welcome back
          </h2>
          <p className="font-serif text-xl text-text-secondary">
            Ready to train your eyes today?
          </p>
        </div>

        {/* XP Progress */}
        <div className="mb-8">
          <XPBar />
        </div>

        {/* Rank Badge */}
        <div className="glass p-6 rounded-xl mb-8 flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-cyan to-neon-violet flex items-center justify-center">
            <Eye className="w-10 h-10 text-void" />
          </div>
          <div>
            <div className="font-mono text-sm text-text-secondary uppercase tracking-wider mb-1">
              Current Rank
            </div>
            <div className="font-display text-3xl font-bold text-neon-cyan">
              {userProgress.rank}
            </div>
          </div>
        </div>

        {/* Module Grid */}
        <div>
          <h3 className="font-display text-2xl font-bold mb-6">
            Training Modules
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => (
              <ModuleCard key={module.id} {...module} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
