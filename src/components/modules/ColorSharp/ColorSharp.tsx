import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function ColorSharp() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-void flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <button
          onClick={() => navigate('/dashboard')}
          className="glass px-4 py-2 rounded-lg text-text-secondary hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5 inline mr-2" />
          Back to Dashboard
        </button>

        <div className="glass p-8 rounded-2xl text-center">
          <div className="text-6xl mb-4">🌈</div>
          <h1 className="font-display text-4xl font-bold text-neon-pink mb-4">
            Color Sharp
          </h1>
          <p className="font-serif text-xl text-text-secondary mb-8">
            Coming Soon
          </p>
          <div className="font-mono text-sm text-text-muted">
            Enhance color discrimination and contrast sensitivity with pattern recognition games.
          </div>
        </div>
      </div>
    </div>
  )
}
