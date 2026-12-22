import { useRef, useState } from 'react'
import Drill, { useFrames } from '../../shared/Drill'

const wave = (t: number, period: number) => Math.sin((t / period) * Math.PI * 2)

// Each step lasts ten seconds. `path` gives the dot's place, from -1 to 1 on both axes.
const STEPS: { say: string; path?: (t: number) => [number, number] }[] = [
  { say: 'Follow the dot from side to side. Move your eyes, not your head.', path: (t) => [wave(t, 5), 0] },
  { say: 'Now up and down.', path: (t) => [0, wave(t, 5)] },
  { say: 'A slow circle.', path: (t) => [wave(t, 5), Math.cos((t / 5) * Math.PI * 2)] },
  { say: 'A figure of eight.', path: (t) => [wave(t, 10), wave(t, 5)] },
  { say: 'Look at the farthest thing you can see. A window is perfect.' },
  { say: 'Close your eyes and let them rest. You will hear a soft tone at the end.' },
]
const EACH = 10

function tone() {
  const ctx = new AudioContext()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.frequency.value = 528
  gain.gain.setValueAtTime(0.0001, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.1)
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4)
  osc.connect(gain).connect(ctx.destination)
  osc.start()
  osc.stop(ctx.currentTime + 1.5)
  osc.onended = () => ctx.close()
}

function Field({ finish }: { finish: (score: number) => void }) {
  const dot = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)

  useFrames((t) => {
    const index = Math.floor(t / EACH)
    if (index >= STEPS.length) {
      tone()
      finish(1)
      return false
    }
    setStep(index)
    const place = STEPS[index].path?.(t % EACH)
    if (dot.current) {
      dot.current.style.opacity = place ? '1' : '0'
      if (place) {
        dot.current.style.left = `${50 + place[0] * 44}%`
        dot.current.style.top = `${50 + place[1] * 42}%`
      }
    }
  })

  return (
    <div className="w-full max-w-4xl">
      <p role="status" className="font-serif text-2xl text-text-primary text-center min-h-[4rem]">{STEPS[step].say}</p>
      <div className="relative h-[55vh] rounded-2xl bg-deep border border-elevated">
        <div ref={dot} className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: '#00f5ff' }} />
      </div>
      <div className="flex justify-center gap-2 mt-4">
        {STEPS.map((_, i) => <span key={i} className="w-8 h-1.5 rounded-full" style={{ background: i <= step ? '#00f5ff' : '#1a1a2e' }} />)}
      </div>
    </div>
  )
}

export default function EyeFlex() {
  return (
    <Drill
      title="Eye Flex"
      accent="#00f5ff"
      how="One minute away from the text. Follow the dot, look into the distance, then rest."
      module="eyeFlex"
      stat="totalMinutes"
      adds
      label={() => 'One minute well spent'}
      xp={() => 20}
    >
      {(finish) => <Field finish={finish} />}
    </Drill>
  )
}
