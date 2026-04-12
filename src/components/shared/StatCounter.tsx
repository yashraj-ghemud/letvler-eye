import React, { useEffect, useState, useRef } from 'react'
import { gsap } from 'gsap'

interface StatCounterProps {
  value: number
  suffix?: string
  duration?: number
  className?: string
}

export default function StatCounter({ value, suffix = '', duration = 2, className = '' }: StatCounterProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const counterRef = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true

    const obj = { value: 0 }
    
    gsap.to(obj, {
      value: value,
      duration: duration,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayValue(Math.round(obj.value))
      },
    })
  }, [value, duration])

  return (
    <span ref={counterRef} className={className}>
      {displayValue.toLocaleString()}{suffix}
    </span>
  )
}
