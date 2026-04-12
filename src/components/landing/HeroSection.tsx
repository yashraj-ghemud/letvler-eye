import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useNavigate } from 'react-router-dom'
import ParticleField from '../shared/ParticleField'
import NeonButton from '../shared/NeonButton'
import { Eye } from 'lucide-react'

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const eyeRef = useRef<SVGSVGElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!containerRef.current) return

    const tl = gsap.timeline()

    // Eye dilation animation
    tl.fromTo(eyeRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: 'elastic.out(1, 0.5)' }
    )

    // Text reveal character by character
    tl.fromTo(textRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
      '-=0.5'
    )

    // Subtitle fade in after 2s
    tl.to(subtitleRef.current,
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '+=0.5'
    )

    // CTA button pulse into existence
    tl.fromTo(ctaRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' },
      '-=0.3'
    )

    // Continuous heartbeat pulse on eye
    gsap.to(eyeRef.current, {
      scale: 1.05,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

  }, [])

  const handleStart = () => {
    navigate('/dashboard')
  }

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleField />
      
      <div className="grain-overlay" />
      
      <div className="relative z-10 text-center px-4">
        {/* Animated Eye */}
        <div className="mb-8 flex justify-center">
          <Eye
            ref={eyeRef}
            className="w-32 h-32 md:w-48 md:h-48 text-neon-cyan"
            style={{ filter: 'drop-shadow(0 0 30px rgba(0, 245, 255, 0.5))' }}
          />
        </div>

        {/* Main Title */}
        <h1
          ref={textRef}
          className="font-display text-5xl md:text-7xl lg:text-9xl font-extrabold mb-6 tracking-tight"
          style={{ opacity: 0 }}
        >
          Can you really see?
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-mono text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto"
          style={{ opacity: 0, transform: 'translateY(20px)' }}
        >
          Most people only use 40% of their visual potential.
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          onClick={handleStart}
          className="font-mono uppercase tracking-wider px-8 py-4 text-lg border-2 border-neon-cyan text-neon-cyan rounded-lg transition-all duration-300 hover:scale-105 hover:bg-neon-cyan hover:text-void animate-pulse-glow"
        >
          Begin Your Journey →
        </button>
      </div>
    </section>
  )
}
