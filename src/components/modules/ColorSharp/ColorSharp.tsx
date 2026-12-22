import { useMemo, useState } from 'react'
import Drill, { useFrames } from '../../shared/Drill'

const SECONDS = 45

function Field({ finish }: { finish: (score: number) => void }) {
  const [level, setLevel] = useState(1)
  const [left, setLeft] = useState(SECONDS)
  const [penalty, setPenalty] = useState(0)

  const board = useMemo(() => {
    const size = Math.min(7, 2 + Math.floor(level / 3))
    const hue = Math.random() * 360
    const light = 45 + Math.random() * 15
    const gap = Math.max(1.6, 18 * 0.88 ** level) * (Math.random() < 0.5 ? -1 : 1)
    return { size, odd: Math.floor(Math.random() * size * size), base: `hsl(${hue} 65% ${light}%)`, other: `hsl(${hue} 65% ${light + gap}%)` }
  }, [level])

  useFrames((t) => {
    const remaining = SECONDS - t - penalty
    setLeft(Math.max(0, remaining))
    if (remaining <= 0) {
      finish(level - 1)
      return false
    }
  })

  return (
    <div className="w-full max-w-[min(90vw,68vh)]">
      <div className="flex justify-between font-mono text-text-secondary mb-3">
        <span>Level {level}</span>
        <span>{Math.ceil(left)} s left</span>
      </div>
      <div className="grid gap-2 aspect-square" style={{ gridTemplateColumns: `repeat(${board.size}, 1fr)` }}>
        {Array.from({ length: board.size ** 2 }, (_, i) => (
          <button
            key={`${level}-${i}`}
            aria-label={`Tile ${i + 1}`}
            onClick={() => (i === board.odd ? setLevel(level + 1) : setPenalty(penalty + 3))}
            className="rounded-lg"
            style={{ background: i === board.odd ? board.other : board.base }}
          />
        ))}
      </div>
    </div>
  )
}

export default function ColorSharp() {
  return (
    <Drill
      title="Color Sharp"
      accent="#ff4d94"
      how="One tile is a slightly different shade. Find it. The difference shrinks every level. You have 45 seconds, and a wrong tap costs three."
      module="colorSharp"
      stat="bestScore"
      label={(s) => `${s} ${s === 1 ? 'level' : 'levels'} cleared`}
      xp={(s) => s * 5}
    >
      {(finish) => <Field finish={finish} />}
    </Drill>
  )
}
