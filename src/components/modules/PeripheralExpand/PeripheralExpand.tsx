import { useEffect, useRef, useState } from 'react'
import Drill from '../../shared/Drill'

const ROUNDS = 16
const SIDES = ['Right', 'Lower right', 'Down', 'Lower left', 'Left', 'Upper left', 'Up', 'Upper right']
const KEYS: Record<string, number> = { ArrowRight: 0, ArrowDown: 2, ArrowLeft: 4, ArrowUp: 6, 6: 0, 3: 1, 2: 2, 1: 3, 4: 4, 7: 5, 8: 6, 9: 7 }
const spot = (side: number, distance: number) => ({
  left: `${50 + Math.cos((side * Math.PI) / 4) * distance}%`,
  top: `${50 + Math.sin((side * Math.PI) / 4) * distance}%`,
})

function Field({ finish }: { finish: (score: number) => void }) {
  const [round, setRound] = useState(0)
  const [flash, setFlash] = useState(false)
  const [mark, setMark] = useState<{ side: number; ok: boolean } | null>(null)
  const target = useRef(0)
  const open = useRef(false)
  const hits = useRef(0)
  // The dot moves outwards and flashes for less time as the rounds go by.
  const distance = 16 + (round / (ROUNDS - 1)) * 18
  const shownFor = 260 - (round / (ROUNDS - 1)) * 140

  useEffect(() => {
    target.current = Math.floor(Math.random() * 8)
    const wait = 700 + Math.random() * 900
    const on = setTimeout(() => { setFlash(true); open.current = true }, wait)
    const off = setTimeout(() => setFlash(false), wait + shownFor)
    return () => { clearTimeout(on); clearTimeout(off) }
  }, [round])

  const answer = (side: number) => {
    if (!open.current) return
    open.current = false
    const ok = side === target.current
    if (ok) hits.current += 1
    setMark({ side: target.current, ok })
    setTimeout(() => {
      setMark(null)
      if (round + 1 === ROUNDS) finish(Math.round((hits.current / ROUNDS) * 100))
      else setRound(round + 1)
    }, 450)
  }

  useEffect(() => {
    const press = (e: KeyboardEvent) => { if (e.key in KEYS) { e.preventDefault(); answer(KEYS[e.key]) } }
    window.addEventListener('keydown', press)
    return () => window.removeEventListener('keydown', press)
  })

  return (
    <div className="w-full max-w-[min(90vw,70vh)]">
      <p className="font-mono text-text-secondary text-center mb-3">Round {round + 1} of {ROUNDS}</p>
      <div className="relative aspect-square">
        <div className="absolute inset-[9%] rounded-full bg-deep border border-elevated" />
        <div className="absolute left-1/2 top-1/2 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-text-primary" />
        {flash && <div data-flash={target.current} className="absolute w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ ...spot(target.current, distance), background: '#c77dff' }} />}
        {SIDES.map((name, side) => (
          <button
            key={name}
            aria-label={name}
            onClick={() => answer(side)}
            className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-surface text-text-primary"
            style={{ ...spot(side, 44), borderColor: mark?.side === side ? (mark.ok ? '#b4ff00' : '#ff006e') : '#6b4fa0' }}
          >
            <span className="inline-block" style={{ transform: `rotate(${side * 45}deg)` }}>→</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default function PeripheralExpand() {
  return (
    <Drill
      title="Peripheral Expand"
      accent="#c77dff"
      how="Stare at the white dot. Another dot will flash somewhere around it. Press the arrow on that side without moving your eyes. Arrow keys and the number pad work too."
      module="peripheralExpand"
      stat="bestScore"
      label={(s) => `${s}% caught`}
      xp={(s) => s * 0.8}
    >
      {(finish) => <Field finish={finish} />}
    </Drill>
  )
}
