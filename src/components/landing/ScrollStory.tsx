import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GlowCard from '../shared/GlowCard'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollStory() {
  const scene1Ref = useRef<HTMLDivElement>(null)
  const scene2Ref = useRef<HTMLDivElement>(null)
  const scene3Ref = useRef<HTMLDivElement>(null)
  const scene4Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scenes = [scene1Ref, scene2Ref, scene3Ref, scene4Ref]

    scenes.forEach((sceneRef, index) => {
      if (!sceneRef.current) return

      gsap.fromTo(sceneRef.current,
        {
          y: 100,
          opacity: 0,
          scale: 0.9,
          filter: 'blur(20px)',
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          filter: 'blur(0)',
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sceneRef.current,
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <div className="relative z-10 bg-void">
      {/* Scene 1 - The Problem */}
      <div ref={scene1Ref} className="scene-card min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 text-center text-neon-cyan">
            The Problem
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="glass p-8 rounded-xl">
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center blur-sm">
                <span className="font-mono text-text-muted">BLURRED VISION</span>
              </div>
            </div>
            <div className="text-center md:text-left">
              <p className="font-serif text-xl md:text-2xl text-text-primary mb-6">
                Your eyes process 36,000 bits of data per second.
              </p>
              <p className="font-mono text-lg text-text-secondary">
                But are they trained?
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scene 2 - The Science */}
      <div ref={scene2Ref} className="scene-card min-h-screen flex items-center justify-center px-4 py-20 bg-deep">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 text-neon-violet">
            The Science
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <GlowCard glowColor="violet">
              <div className="text-5xl mb-4">🧠</div>
              <h3 className="font-mono text-neon-violet mb-2">RETINA</h3>
              <p className="font-serif text-text-secondary text-sm">
                120 million rod cells for night vision
              </p>
            </GlowCard>
            <GlowCard glowColor="violet">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="font-mono text-neon-violet mb-2">OPTIC NERVE</h3>
              <p className="font-serif text-text-secondary text-sm">
                Transmits visual data at 100m/s
              </p>
            </GlowCard>
            <GlowCard glowColor="violet">
              <div className="text-5xl mb-4">👁️</div>
              <h3 className="font-mono text-neon-violet mb-2">BRAIN</h3>
              <p className="font-serif text-text-secondary text-sm">
                Processes 30% of cortex for vision
              </p>
            </GlowCard>
          </div>
          <div className="font-mono text-2xl text-neon-cyan">
            Average reading speed: <span className="font-bold">238 WPM</span>
          </div>
        </div>
      </div>

      {/* Scene 3 - The Training */}
      <div ref={scene3Ref} className="scene-card min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-12 text-center text-neon-lime">
            The Training
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Speed Reading', icon: '📖', color: 'cyan' as const },
              { name: 'Focus Lock', icon: '🎯', color: 'lime' as const },
              { name: 'Peripheral Expand', icon: '👁️', color: 'violet' as const },
              { name: 'Color Sharp', icon: '🌈', color: 'pink' as const },
              { name: 'Visual Memory', icon: '🧩', color: 'amber' as const },
              { name: 'Eye Flex', icon: '🔋', color: 'cyan' as const },
            ].map((module, index) => (
              <GlowCard key={index} glowColor={module.color} className="text-center">
                <div className="text-4xl mb-4">{module.icon}</div>
                <h3 className="font-mono text-sm uppercase tracking-wider mb-2">{module.name}</h3>
                <p className="font-serif text-text-secondary text-xs">
                  Interactive training module
                </p>
              </GlowCard>
            ))}
          </div>
        </div>
      </div>

      {/* Scene 4 - The Results */}
      <div ref={scene4Ref} className="scene-card min-h-screen flex items-center justify-center px-4 py-20 bg-deep">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-12 text-neon-pink">
            The Results
          </h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <GlowCard glowColor="pink">
              <div className="font-mono text-5xl font-bold text-neon-pink mb-2">2x</div>
              <p className="font-serif text-text-secondary">Reading Speed Improvement</p>
            </GlowCard>
            <GlowCard glowColor="pink">
              <div className="font-mono text-5xl font-bold text-neon-pink mb-2">40%</div>
              <p className="font-serif text-text-secondary">Visual Field Expansion</p>
            </GlowCard>
          </div>
          <p className="font-serif text-xl text-text-primary mb-8">
            Join thousands training their vision daily
          </p>
        </div>
      </div>
    </div>
  )
}
