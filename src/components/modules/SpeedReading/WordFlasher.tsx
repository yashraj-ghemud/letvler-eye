import React, { useEffect, useRef, useState } from 'react'
import { useWPM } from '../../../hooks/useWPM'
import { audioEngine } from '../../../hooks/useAudio'
import { getRandomFact, tokenizeSentence } from './content/worldFacts'
import { SessionConfig } from './ConfigScreen'

interface WordFlasherProps {
  config: SessionConfig
  onComplete: (stats: SessionStats) => void
}

export interface SessionStats {
  wordsRead: number
  averageWPM: number
  duration: number
}

export default function WordFlasher({ config, onComplete }: WordFlasherProps) {
  const [words, setWords] = useState<string[]>([])
  const [currentWord, setCurrentWord] = useState('')
  const [isPaused, setIsPaused] = useState(false)
  const [sessionActive, setSessionActive] = useState(false)
  const [startTime, setStartTime] = useState<number>(0)
  const [wordsRead, setWordsRead] = useState(0)
  
  const { wpm, currentWordIndex, start, pause, reset, setWPM: setWPMValue } = useWPM(config.wpm)
  const wordRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load content
    const fact = getRandomFact()
    const tokenized = tokenizeSentence(fact)
    setWords(tokenized)
    setSessionActive(true)
    setStartTime(Date.now())
    start()
  }, [])

  useEffect(() => {
    if (!sessionActive || isPaused) return

    if (currentWordIndex < words.length) {
      const word = words[currentWordIndex]
      setCurrentWord(word)
      setWordsRead(currentWordIndex + 1)
      audioEngine.playWordFlash()

      // Chromatic aberration effect
      if (wordRef.current) {
        wordRef.current.style.textShadow = '2px 0 #ff006e, -2px 0 #00f5ff'
        setTimeout(() => {
          if (wordRef.current) {
            wordRef.current.style.textShadow = 'none'
          }
        }, 60)
      }
    } else {
      // Load new fact
      const newFact = getRandomFact()
      const tokenized = tokenizeSentence(newFact)
      setWords(tokenized)
      reset()
      start()
    }
  }, [currentWordIndex, words, sessionActive, isPaused, start, reset])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        if (isPaused) {
          setIsPaused(false)
          start()
        } else {
          setIsPaused(true)
          pause()
        }
      }
      if (e.code === 'Escape') {
        const stats: SessionStats = {
          wordsRead,
          averageWPM: wpm,
          duration: (Date.now() - startTime) / 1000,
        }
        onComplete(stats)
      }
      if (e.code === 'ArrowUp') {
        setWPMValue(wpm + 10)
      }
      if (e.code === 'ArrowDown') {
        setWPMValue(wpm - 10)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isPaused, wpm, start, pause, wordsRead, startTime, onComplete, setWPMValue])

  const getFontSizeClass = () => {
    switch (config.fontSize) {
      case 'small': return 'text-3xl'
      case 'medium': return 'text-5xl'
      case 'large': return 'text-7xl'
    }
  }

  const getORPIndex = (word: string) => {
    return Math.floor(word.length * 0.3)
  }

  const renderWordWithORP = (word: string) => {
    const orpIndex = getORPIndex(word)
    const beforeORP = word.slice(0, orpIndex)
    const orpChar = word[orpIndex]
    const afterORP = word.slice(orpIndex + 1)

    return (
      <span>
        {beforeORP}
        <span className="text-neon-cyan">{orpChar}</span>
        {afterORP}
      </span>
    )
  }

  const handleEndSession = () => {
    const stats: SessionStats = {
      wordsRead,
      averageWPM: wpm,
      duration: (Date.now() - startTime) / 1000,
    }
    onComplete(stats)
  }

  return (
    <div className="min-h-screen bg-void flex flex-col">
      {/* HUD */}
      <div className="fixed top-4 left-4 right-4 flex justify-between items-center z-50">
        <div className="glass px-4 py-2 rounded-lg font-mono text-neon-cyan">
          {wpm} WPM
        </div>
        <div className="glass px-4 py-2 rounded-lg font-mono text-text-secondary">
          {wordsRead} words
        </div>
      </div>

      {/* Word Display */}
      <div className="flex-1 flex items-center justify-center px-4">
        {isPaused ? (
          <div className="glass p-8 rounded-2xl text-center">
            <div className="font-display text-4xl font-bold mb-4 text-neon-cyan">
              Paused
            </div>
            <div className="font-mono text-text-secondary mb-6">
              Press SPACE to resume
            </div>
            <button
              onClick={handleEndSession}
              className="font-mono px-6 py-3 border border-neon-pink text-neon-pink rounded-lg hover:bg-neon-pink hover:text-void transition-all"
            >
              End Session
            </button>
          </div>
        ) : (
          <div
            ref={wordRef}
            className={`font-mono ${getFontSizeClass()} text-center transition-all duration-75`}
            style={{
              textShadow: 'none',
            }}
          >
            {renderWordWithORP(currentWord)}
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-deep">
        <div 
          className="h-full bg-neon-cyan transition-all duration-300"
          style={{ width: `${(currentWordIndex / words.length) * 100}%` }}
        />
      </div>

      {/* Controls Hint */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 font-mono text-xs text-text-muted">
        SPACE: Pause/Resume | ESC: End | ↑↓: Adjust WPM
      </div>
    </div>
  )
}
