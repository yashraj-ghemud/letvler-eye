import { PointerEvent, useRef, useState } from 'react'
import Drill, { useFrames } from '../../shared/Drill'

const LENGTH = 30
const REACH = 42

// Smooth wandering path in 0..1. `seed` keeps the decoys on their own routes.
const wander = (t: number, seed: number) => ({
  x: 0.5 + 0.27 * Math.sin(t * 0.83 + seed * 2.1) + 0.17 * Math.sin(t * 1.71 + seed * 4.7),
  y: 0.5 + 0.25 * Math.cos(t * 0.97 + seed * 3.3) + 0.17 * Math.sin(t * 1.43 + seed * 1.9),
})

function Field({ finish }: { finish: (score: number) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const dots = useRef<(HTMLDivElement | null)[]>([])
  const pointer = useRef({ x: -999, y: -999 })
  const lock = useRef({ now: 0, best: 0 })
  const [view, setView] = useState({ left: LENGTH, now: 0, on: false })

  useFrames((t, dt) => {
    const area = box.current
    if (!area) return
    const speed = 0.8 + t / 40
    dots.current.forEach((dot, i) => {
      if (!dot) return
      const p = wander(t * speed, i)
      dot.style.transform = `translate(${p.x * area.clientWidth}px, ${p.y * area.clientHeight}px) translate(-50%, -50%)`
      if (i === 0) {
        const on = Math.hypot(p.x * area.clientWidth - pointer.current.x, p.y * area.clientHeight - pointer.current.y) < REACH
        lock.current.now = on ? lock.current.now + dt : 0
        lock.current.best = Math.max(lock.current.best, lock.current.now)
        setView({ left: Math.max(0, LENGTH - t), now: lock.current.now, on })
      }
    })
    if (t >= LENGTH) {
      finish(Math.round(lock.current.best * 10) / 10)
      return false
    }
  })

  const track = (e: PointerEvent) => {
    const rect = box.current!.getBoundingClientRect()
    pointer.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  return (
    <div className="w-full max-w-4xl">
      <div className="flex justify-between font-mono text-text-secondary mb-3">
        <span>Locked for {view.now.toFixed(1)} s</span>
        <span>{Math.ceil(view.left)} s left</span>
      </div>
      <div
        ref={box}
        onPointerMove={track}
        onPointerDown={track}
        className="relative h-[60vh] rounded-2xl bg-deep border border-elevated overflow-hidden touch-none cursor-crosshair"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            ref={(el) => { dots.current[i] = el }}
            className="absolute left-0 top-0 rounded-full"
            style={i === 0
              ? { width: 44, height: 44, background: '#b4ff00', boxShadow: view.on ? '0 0 0 10px rgba(180,255,0,.25)' : 'none' }
              : { width: 30, height: 30, background: '#8888aa', opacity: 0.55 }}
          />
        ))}
      </div>
    </div>
  )
}

export default function FocusLock() {
  return (
    <Drill
      title="Focus Lock"
      accent="#b4ff00"
      how="Keep your pointer or finger on the green dot for 30 seconds. Ignore the grey ones. Your longest unbroken hold counts."
      module="focusLock"
      stat="bestDuration"
      label={(s) => `${s} seconds held`}
      xp={(s) => s * 4}
    >
      {(finish) => <Field finish={finish} />}
    </Drill>
  )
}
