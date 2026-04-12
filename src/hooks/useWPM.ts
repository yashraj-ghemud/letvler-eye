import { useState, useEffect, useRef } from 'react'

export function useWPM(initialWPM: number = 200) {
  const [wpm, setWPM] = useState(initialWPM)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const intervalRef = useRef<number | null>(null)

  const getWordDuration = (wordsPerMinute: number) => {
    return (60 / wordsPerMinute) * 1000 // Convert to milliseconds
  }

  const start = () => setIsPlaying(true)
  const pause = () => setIsPlaying(false)
  const reset = () => {
    setIsPlaying(false)
    setCurrentWordIndex(0)
  }

  const adjustWPM = (delta: number) => {
    setWPM((prev) => Math.max(60, Math.min(1000, prev + delta)))
  }

  const setWPMValue = (value: number) => {
    setWPM(Math.max(60, Math.min(1000, value)))
  }

  useEffect(() => {
    if (isPlaying && intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        setCurrentWordIndex((prev) => prev + 1)
      }, getWordDuration(wpm))
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPlaying, wpm])

  return {
    wpm,
    isPlaying,
    currentWordIndex,
    start,
    pause,
    reset,
    adjustWPM,
    setWPM: setWPMValue,
    wordDuration: getWordDuration(wpm),
  }
}
