import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { audioEngine } from '../../../hooks/useAudio'

interface CountdownScreenProps {
  onComplete: () => void
}

export default function CountdownScreen({ onComplete }: CountdownScreenProps) {
  const [count, setCount] = useState<number>(3)
  const [showGo, setShowGo] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const numberRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline()

    const animateCount = (num: number) => {
      setCount(num)
      setShowGo(false)
      
      gsap.fromTo(numberRef.current,
        { scale: 0, opacity: 0, rotation: -180 },
        { 
          scale: 2, 
          opacity: 1, 
          rotation: 0,
          duration: 0.8,
          ease: 'elastic.out(1, 0.5)'
        }
      )

      audioEngine.playCountdownBeep(num)
    }

    animateCount(3)

    const timer1 = setTimeout(() => animateCount(2), 1000)
    const timer2 = setTimeout(() => animateCount(1), 2000)
    const timer3 = setTimeout(() => {
      setShowGo(true)
      audioEngine.playGoSound()
      
      gsap.fromTo(containerRef.current,
        { backgroundColor: '#ffffff' },
        { 
          backgroundColor: '#06060a',
          duration: 0.1,
          onComplete: () => {
            setTimeout(onComplete, 200)
          }
        }
      )
    }, 3000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [onComplete])

  const getCountColor = () => {
    if (showGo) return 'text-white'
    if (count === 3) return 'text-neon-violet'
    if (count === 2) return 'text-neon-cyan'
    return 'text-neon-lime'
  }

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-void flex items-center justify-center"
    >
      <div 
        ref={numberRef}
        className={`font-display font-black ${showGo ? 'text-9xl' : 'text-8xl'} ${getCountColor()}`}
      >
        {showGo ? 'GO!' : count}
      </div>
    </div>
  )
}
