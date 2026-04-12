import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useNavigate } from 'react-router-dom'
import ParticleField from '../shared/ParticleField'
import NeonButton from '../shared/NeonButton'

export default function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!containerRef.current) return

    const tl = gsap.timeline()

    tl.fromTo(textRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
    )

    tl.fromTo(buttonRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' },
      '-=0.5'
    )

  }, [])

  const handleStart = () => {
    navigate('/dashboard')
  }

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleField particleCount={500} />
      
      <div className="grain-overlay" />
      
      <div className="relative z-10 text-center px-4">
        <h2
          ref={textRef}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold mb-12"
          style={{ opacity: 0 }}
        >
          Ready to see differently?
        </h2>

        <button
          ref={buttonRef}
          onClick={handleStart}
          className="font-display text-2xl md:text-3xl px-12 py-6 border-2 border-neon-cyan text-neon-cyan rounded-lg transition-all duration-300 hover:scale-105 hover:bg-neon-cyan hover:text-void"
          style={{
            boxShadow: '0 0 40px rgba(0, 245, 255, 0.3)',
            textShadow: '0 0 20px rgba(0, 245, 255, 0.5)',
          }}
        >
          Start Training →
        </button>
      </div>
    </section>
  )
}
