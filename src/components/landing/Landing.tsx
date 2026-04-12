import React from 'react'
import HeroSection from './HeroSection'
import ScrollStory from './ScrollStory'
import CTASection from './CTASection'

export default function Landing() {
  return (
    <div className="min-h-screen bg-void">
      <HeroSection />
      <ScrollStory />
      <CTASection />
    </div>
  )
}
