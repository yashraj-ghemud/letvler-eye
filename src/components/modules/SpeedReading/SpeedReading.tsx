import React, { useState } from 'react'
import ConfigScreen, { SessionConfig } from './ConfigScreen'
import CountdownScreen from './CountdownScreen'
import WordFlasher, { SessionStats } from './WordFlasher'
import SessionResults from './SessionResults'

type Screen = 'config' | 'countdown' | 'reading' | 'results'

export default function SpeedReading() {
  const [screen, setScreen] = useState<Screen>('config')
  const [config, setConfig] = useState<SessionConfig | null>(null)
  const [stats, setStats] = useState<SessionStats | null>(null)

  const handleStart = (sessionConfig: SessionConfig) => {
    setConfig(sessionConfig)
    setScreen('countdown')
  }

  const handleCountdownComplete = () => {
    setScreen('reading')
  }

  const handleReadingComplete = (sessionStats: SessionStats) => {
    setStats(sessionStats)
    setScreen('results')
  }

  const handleReset = () => {
    setScreen('config')
    setConfig(null)
    setStats(null)
  }

  switch (screen) {
    case 'config':
      return <ConfigScreen onStart={handleStart} />
    case 'countdown':
      return <CountdownScreen onComplete={handleCountdownComplete} />
    case 'reading':
      return config ? (
        <WordFlasher config={config} onComplete={handleReadingComplete} />
      ) : null
    case 'results':
      return stats ? (
        <SessionResults stats={stats} onTrainAgain={handleReset} />
      ) : null
    default:
      return <ConfigScreen onStart={handleStart} />
  }
}
