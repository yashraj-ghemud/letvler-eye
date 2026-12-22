import { useEffect, useState } from 'react'
import Drill from '../../shared/Drill'

const sizeFor = (level: number) => Math.min(7, 3 + Math.floor((level - 1) / 3))

function pattern(level: number): Set<number> {
  const cells = new Set<number>()
  while (cells.size < level + 2) cells.add(Math.floor(Math.random() * sizeFor(level) ** 2))
  return cells
}

function Field({ finish }: { finish: (score: number) => void }) {
  const [level, setLevel] = useState(1)
  const [lives, setLives] = useState(3)
  const [round, setRound] = useState(0)
  const [cells, setCells] = useState(() => pattern(1))
  const [picked, setPicked] = useState<Set<number>>(new Set())
  const [stage, setStage] = useState<'look' | 'recall' | 'pause'>('look')

  useEffect(() => {
    const timer = setTimeout(() => setStage('recall'), 1000 + level * 110)
    return () => clearTimeout(timer)
  }, [round])

  const next = (nextLevel: number) => {
    setStage('pause')
    setTimeout(() => {
      setLevel(nextLevel)
      setCells(pattern(nextLevel))
      setPicked(new Set())
      setStage('look')
      setRound((r) => r + 1)
    }, 700)
  }

  const pick = (cell: number) => {
    if (stage !== 'recall' || picked.has(cell)) return
    const now = new Set(picked).add(cell)
    setPicked(now)
    if (!cells.has(cell)) {
      if (lives === 1) {
        setStage('pause')
        setTimeout(() => finish(level - 1), 700)
      } else {
        setLives(lives - 1)
        next(level)
      }
    } else if ([...cells].every((c) => now.has(c))) {
      next(level + 1)
    }
  }

  const size = sizeFor(level)
  const colour = (cell: number) => {
    if (stage === 'look') return cells.has(cell) ? '#ffb800' : '#1a1a2e'
    if (picked.has(cell)) return cells.has(cell) ? '#ffb800' : '#ff006e'
    return stage === 'pause' && cells.has(cell) ? '#7a5a10' : '#1a1a2e'
  }

  return (
    <div className="w-full max-w-[min(90vw,68vh)]">
      <div className="flex justify-between font-mono text-text-secondary mb-3">
        <span>Level {level}</span>
        <span>{stage === 'look' ? 'Look' : 'Tap what you saw'}</span>
        <span>{lives} {lives === 1 ? 'try' : 'tries'} left</span>
      </div>
      <div className="grid gap-2 aspect-square" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
        {Array.from({ length: size ** 2 }, (_, i) => (
          <button key={i} aria-label={`Cell ${i + 1}`} data-lit={stage === 'look' && cells.has(i)} onClick={() => pick(i)} className="rounded-lg transition-colors duration-150" style={{ background: colour(i) }} />
        ))}
      </div>
    </div>
  )
}

export default function VisualMemory() {
  return (
    <Drill
      title="Visual Memory"
      accent="#ffb800"
      how="A pattern lights up for a moment. Tap the same squares from memory. It grows every level, and you have three tries."
      module="visualMemory"
      stat="bestScore"
      label={(s) => `${s} ${s === 1 ? 'pattern' : 'patterns'} remembered`}
      xp={(s) => s * 8}
    >
      {(finish) => <Field finish={finish} />}
    </Drill>
  )
}
