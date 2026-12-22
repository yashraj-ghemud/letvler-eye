import { ReactNode, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useStore } from '../../store/useStore'

type ModuleKey = keyof ReturnType<typeof useStore.getState>['moduleStats']

interface DrillProps {
  title: string
  accent: string
  how: string
  module: ModuleKey
  stat: string
  /** Adds each result to the stat (minutes trained). Otherwise the best result is kept. */
  adds?: boolean
  label: (score: number) => string
  xp: (score: number) => number
  children: (finish: (score: number) => void) => ReactNode
}

// Intro, game and result screens shared by every drill, plus saving the score.
export default function Drill({ title, accent, how, module, stat, adds, label, xp, children }: DrillProps) {
  const navigate = useNavigate()
  const [phase, setPhase] = useState<'intro' | 'play' | 'result'>('intro')
  const [result, setResult] = useState({ score: 0, earned: 0, record: false })
  const { moduleStats, addXP, updateStreak, updateModuleStat } = useStore()
  const saved = (moduleStats[module] as Record<string, number>)[stat] || 0

  const finish = (score: number) => {
    const sessions = moduleStats[module].sessionsCompleted
    const earned = Math.max(5, Math.round(xp(score)))
    updateModuleStat(module, stat, adds ? saved + score : Math.max(saved, score))
    updateModuleStat(module, 'sessionsCompleted', sessions + 1)
    addXP(earned)
    updateStreak()
    setResult({ score, earned, record: !adds && score > saved })
    setPhase('result')
  }

  return (
    <div className="min-h-screen bg-void flex flex-col px-4 py-6">
      <button
        onClick={() => navigate('/dashboard')}
        className="glass self-start px-4 py-2 rounded-lg text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="w-5 h-5 inline mr-2" />
        Dashboard
      </button>

      <main className="flex-1 grid place-items-center">
        {phase === 'play' ? (
          children(finish)
        ) : (
          <div className="glass w-full max-w-xl p-8 rounded-2xl text-center">
            <h1 className="font-display text-4xl font-bold mb-4" style={{ color: accent }}>
              {phase === 'intro' ? title : label(result.score)}
            </h1>
            <p className="font-serif text-xl text-text-secondary mb-6">
              {phase === 'intro' ? how : `+${result.earned} XP${result.record ? '. A new personal best.' : ''}`}
            </p>
            {!adds && saved > 0 && !(phase === 'result' && result.record) && <p className="font-mono text-sm text-text-secondary mb-6">Best so far: {label(saved)}</p>}
            <button
              autoFocus
              onClick={() => setPhase('play')}
              className="px-8 py-3 rounded-lg font-mono font-medium text-void"
              style={{ background: accent }}
            >
              {phase === 'intro' ? 'Start' : 'Go again'}
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

/** Runs `tick(seconds since start, seconds since last frame)` every frame until it returns false. */
export function useFrames(tick: (t: number, dt: number) => boolean | void) {
  const latest = useRef(tick)
  latest.current = tick
  useEffect(() => {
    let frame = 0
    const start = performance.now()
    let last = start
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      if (latest.current((now - start) / 1000, dt) !== false) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [])
}
