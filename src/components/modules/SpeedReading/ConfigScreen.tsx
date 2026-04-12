import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface ConfigScreenProps {
  onStart: (config: SessionConfig) => void
}

export interface SessionConfig {
  wpm: number
  contentType: 'world-facts' | 'mini-stories' | 'science-snippets'
  sessionLength: number // in minutes
  fontSize: 'small' | 'medium' | 'large'
}

export default function ConfigScreen({ onStart }: ConfigScreenProps) {
  const navigate = useNavigate()
  const [wpm, setWpm] = useState(200)
  const [contentType, setContentType] = useState<'world-facts' | 'mini-stories' | 'science-snippets'>('world-facts')
  const [sessionLength, setSessionLength] = useState(1)
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium')

  const getWPMZone = (wpm: number) => {
    if (wpm < 200) return { label: 'Beginner', color: 'text-neon-lime' }
    if (wpm < 500) return { label: 'Intermediate', color: 'text-neon-cyan' }
    return { label: 'Advanced', color: 'text-neon-pink' }
  }

  const wpmZone = getWPMZone(wpm)

  const handleStart = () => {
    onStart({ wpm, contentType, sessionLength, fontSize })
  }

  return (
    <div className="min-h-screen bg-void flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="glass px-4 py-2 rounded-lg text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-4xl font-bold">
            Speed Reading
          </h1>
        </div>

        {/* Config Card */}
        <div className="glass p-8 rounded-2xl space-y-8">
          {/* WPM Slider */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="font-mono text-sm uppercase tracking-wider text-text-secondary">
                Words Per Minute
              </label>
              <span className={`font-mono text-lg font-bold ${wpmZone.color}`}>
                {wpm} WPM
              </span>
            </div>
            <input
              type="range"
              min="60"
              max="1000"
              value={wpm}
              onChange={(e) => setWpm(Number(e.target.value))}
              className="w-full h-2 bg-deep rounded-lg appearance-none cursor-pointer accent-neon-cyan"
            />
            <div className="flex justify-between mt-2 font-mono text-xs text-text-muted">
              <span className="text-neon-lime">Beginner (60)</span>
              <span className="text-neon-cyan">Intermediate (200)</span>
              <span className="text-neon-pink">Advanced (500+)</span>
            </div>
          </div>

          {/* Content Type */}
          <div>
            <label className="font-mono text-sm uppercase tracking-wider text-text-secondary mb-4 block">
              Content Type
            </label>
            <div className="grid grid-cols-3 gap-4">
              {[
                { id: 'world-facts', label: '📚 World Facts', icon: '📚' },
                { id: 'mini-stories', label: '🌍 Mini Stories', icon: '🌍' },
                { id: 'science-snippets', label: '🔬 Science', icon: '🔬' },
              ].map((type) => (
                <button
                  type="button"
                  key={type.id}
                  onClick={() => setContentType(type.id as any)}
                  className={`p-4 rounded-lg transition-all cursor-pointer pointer-events-auto bg-surface/50 border ${contentType === type.id
                    ? 'border-neon-cyan bg-neon-cyan/20'
                    : 'border-glass-border hover:border-neon-cyan'
                    }`}
                >
                  <div className="text-3xl mb-2">{type.icon}</div>
                  <div className="font-mono text-xs uppercase tracking-wider">
                    {type.label.split(' ')[0]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Session Length */}
          <div>
            <label className="font-mono text-sm uppercase tracking-wider text-text-secondary mb-4 block">
              Session Length
            </label>
            <div className="grid grid-cols-3 gap-4">
              {[1, 3, 5].map((length) => (
                <button
                  type="button"
                  key={length}
                  onClick={() => setSessionLength(length)}
                  className={`p-4 rounded-lg transition-all cursor-pointer pointer-events-auto bg-surface/50 border ${sessionLength === length
                      ? 'border-neon-cyan bg-neon-cyan/20'
                      : 'border-glass-border hover:border-neon-cyan'
                    }`}
                >
                  <div className="font-mono text-2xl font-bold text-neon-cyan">
                    {length}
                  </div>
                  <div className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    {length === 1 ? 'Minute' : 'Minutes'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Font Size */}
          <div>
            <label className="font-mono text-sm uppercase tracking-wider text-text-secondary mb-4 block">
              Font Size
            </label>
            <div className="grid grid-cols-3 gap-4">
              {[
                { id: 'small', label: 'Small', size: 'text-lg' },
                { id: 'medium', label: 'Medium', size: 'text-2xl' },
                { id: 'large', label: 'Large', size: 'text-4xl' },
              ].map((size) => (
                <button
                  type="button"
                  key={size.id}
                  onClick={() => setFontSize(size.id as any)}
                  className={`p-4 rounded-lg transition-all cursor-pointer pointer-events-auto bg-surface/50 border ${fontSize === size.id
                    ? 'border-neon-cyan bg-neon-cyan/20'
                    : 'border-glass-border hover:border-neon-cyan'
                    }`}
                >
                  <span className={`font-serif ${size.size} text-text-primary`}>
                    Aa
                  </span>
                  <div className="font-mono text-xs uppercase tracking-wider text-text-muted mt-2">
                    {size.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={handleStart}
            className="w-full font-display text-xl py-4 border-2 border-neon-cyan text-neon-cyan rounded-lg hover:bg-neon-cyan hover:text-void transition-all animate-pulse-glow"
          >
            I'm Ready
          </button>
        </div>
      </div>
    </div>
  )
}
