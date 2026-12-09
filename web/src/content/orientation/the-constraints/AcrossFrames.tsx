import { useEffect, useRef, useState } from 'react'
import { Demo } from './ui'

type Plan = 'once' | 'slice' | 'thread'

const N = 20
const BASE = 11.5 // ms the rest of the game needs every frame
const BUDGET = 1000 / 60
const MODEL = 40 // ms of model work
const EVENT = 3 // frame where the player knocks over a vase

const plans: Record<Plan, { icon: string; name: string; how: string }> = {
  once: { icon: '🧱', name: 'All in one frame', how: 'Run the whole model the moment the event happens.' },
  slice: { icon: '🍰', name: 'Slice it across frames', how: 'Do 5 ms of model work per frame until it is done.' },
  thread: { icon: '🧵', name: 'Background thread', how: 'Run it on another CPU core; the game keeps drawing.' },
}

function simulate(plan: Plan) {
  const main = Array.from({ length: N }, () => BASE)
  const bg = Array.from({ length: N }, () => 0)
  let ready = EVENT
  if (plan === 'once') {
    main[EVENT] += MODEL
    ready = EVENT
  } else if (plan === 'slice') {
    const per = 5
    const frames = Math.ceil(MODEL / per)
    for (let i = 0; i < frames; i++) main[EVENT + i] += per
    ready = EVENT + frames - 1
  } else {
    const frames = Math.ceil(MODEL / BUDGET)
    for (let i = 0; i < frames; i++) bg[EVENT + i] = i === frames - 1 ? MODEL - BUDGET * (frames - 1) : BUDGET
    main[EVENT] += 0.5
    ready = EVENT + frames - 1
  }
  // Real elapsed time per frame: at least the 60 fps slot, longer if the frame overran.
  const dur = main.map((m) => Math.max(BUDGET, m))
  const start = dur.reduce<number[]>((acc, _d, i) => [...acc, i === 0 ? 0 : acc[i - 1] + dur[i - 1]], [])
  const delay = start[ready] + dur[ready] - start[EVENT]
  return { main, bg, ready, delay, dur }
}

const H = 150
const y = (ms: number) => H - (ms / 55) * H

export default function AcrossFrames() {
  const [plan, setPlan] = useState<Plan>('once')
  const [head, setHead] = useState(N)
  const timer = useRef<number | undefined>(undefined)
  const sim = simulate(plan)
  const W = 600
  const bw = W / N

  const play = () => {
    window.clearInterval(timer.current)
    setHead(0)
    timer.current = window.setInterval(() => {
      setHead((h) => {
        if (h >= N) {
          window.clearInterval(timer.current)
          return h
        }
        return h + 1
      })
    }, 180)
  }

  useEffect(() => {
    play()
    return () => window.clearInterval(timer.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan])

  const stutter = sim.main.some((m) => m > BUDGET)
  const reacted = head > sim.ready

  return (
    <Demo title="Where does a 40 ms model fit at 60 fps?">
      <div className="cst-plans" role="radiogroup">
        {(Object.keys(plans) as Plan[]).map((p) => (
          <button key={p} role="radio" aria-checked={plan === p} className={plan === p ? 'is-on' : ''} onClick={() => setPlan(p)}>
            <span>{plans[p].icon}</span>
            <strong>{plans[p].name}</strong>
            <em>{plans[p].how}</em>
          </button>
        ))}
      </div>
      <svg viewBox={`-34 -14 ${W + 44} ${H + (plan === 'thread' ? 70 : 34)}`} className="cst-af-svg" role="img" aria-label="Frame times over 20 frames">
        <line x1={0} x2={W} y1={y(BUDGET)} y2={y(BUDGET)} className="cst-budget-line" />
        <text x={-6} y={y(BUDGET) + 4} textAnchor="end" className="cst-axis">
          16.7
        </text>
        <text x={-6} y={H} textAnchor="end" className="cst-axis">
          0 ms
        </text>
        {sim.main.map((m, i) => {
          const shown = i < head
          const base = Math.min(m, BASE)
          return (
            <g key={i} className={shown ? 'is-shown' : 'is-hidden'}>
              <rect x={i * bw + 4} y={y(base)} width={bw - 8} height={H - y(base)} className="cst-af-base" />
              {m > BASE && <rect x={i * bw + 4} y={y(m)} width={bw - 8} height={y(BASE) - y(m)} className={`cst-af-model ${m > BUDGET ? 'is-over' : ''}`} />}
              {plan === 'thread' && sim.bg[i] > 0 && <rect x={i * bw + 4} y={H + 30} width={bw - 8} height={(sim.bg[i] / BUDGET) * 26} className="cst-af-model" />}
            </g>
          )
        })}
        <g className="cst-af-event" transform={`translate(${EVENT * bw + bw / 2},0)`}>
          <line y1={-6} y2={H} />
          <text x={-4} y={-2} textAnchor="end">
            🏺 vase smashes
          </text>
        </g>
        {reacted && (
          <g className="cst-af-react" transform={`translate(${(sim.ready + 1) * bw},0)`}>
            <line y1={14} y2={H} />
            <text x={4} y={24} textAnchor="start">
              💂 “Who’s there?”
            </text>
          </g>
        )}
        {plan === 'thread' && (
          <text x={0} y={H + 24} className="cst-axis">
            second CPU core
          </text>
        )}
        <line x1={(head / N) * W} x2={(head / N) * W} y1={-10} y2={H} className="cst-af-head" />
      </svg>
      <div className="cst-af-stats" aria-live="polite">
        <div className={stutter ? 'is-bad' : 'is-good'}>
          <b>{stutter ? 'Stutter!' : 'Smooth'}</b>
          <span>{stutter ? `One frame took ${Math.max(...sim.main).toFixed(0)} ms. Players feel a hitch.` : 'Every frame stays under 16.7 ms.'}</span>
        </div>
        <div className={sim.delay <= 200 ? 'is-good' : 'is-bad'}>
          <b>{Math.round(sim.delay)} ms</b>
          <span>from the crash to the guard’s reaction (target: under 200 ms)</span>
        </div>
      </div>
      <div className="cst-demo-foot">
        <button className="cst-btn" onClick={play}>
          ↻ Replay
        </button>
        <span className="cst-muted">A person needs about 250 ms to react to something. An NPC that answers in 100 ms already feels instant.</span>
      </div>
    </Demo>
  )
}
