import { useEffect, useRef, useState } from 'react'
import { Demo } from './ui'

type World = { friends: number; boredom: number; hunger: number; hour: number; danger: number }
type InputKey = keyof World

// A Sims-style villager: needs that grow over the day, each turned into a score by a response curve.
const inputs: Record<InputKey, { label: string; icon: string; min: number; max: number; step: number; unit: string }> = {
  friends: { label: 'Friends nearby', icon: '🧑‍🤝‍🧑', min: 0, max: 5, step: 1, unit: '' },
  boredom: { label: 'Boredom', icon: '🥱', min: 0, max: 100, step: 1, unit: '%' },
  hunger: { label: 'Hunger', icon: '🍞', min: 0, max: 100, step: 1, unit: '%' },
  hour: { label: 'Time of day', icon: '🕰', min: 8, max: 22, step: 0.1, unit: ':00' },
  danger: { label: 'How close the wolf is', icon: '🐺', min: 0, max: 100, step: 1, unit: '%' },
}

const norm = (k: InputKey, v: number) => (v - inputs[k].min) / (inputs[k].max - inputs[k].min)
const sigmoid = (x: number, mid: number, steep: number) => 1 / (1 + Math.exp(-(x - mid) * steep))

// Each option is scored by a response curve on its main input, times a modifier from the rest of the world.
type Option = { id: string; label: string; icon: string; input: InputKey; curveName: string; curve: (x: number) => number; mod: (w: World) => number; modNote: string }

const options: Option[] = [
  {
    id: 'chat',
    label: 'Chat with friends',
    icon: '💬',
    input: 'friends',
    curveName: 'rises with the crowd',
    curve: (x) => (x === 0 ? 0 : 0.45 + 0.5 * x),
    mod: (w) => 1 - (w.danger / 100) * 0.5,
    modNote: 'lower while a wolf is prowling',
  },
  {
    id: 'flee',
    label: 'Run from the wolf',
    icon: '🏃',
    input: 'danger',
    curveName: 'slow, then sharp (squared)',
    curve: (x) => x * x,
    mod: () => 1,
    modNote: 'nothing else changes it',
  },
  {
    id: 'play',
    label: 'Play the guitar',
    icon: '🎸',
    input: 'boredom',
    curveName: 'grows with boredom',
    curve: (x) => 0.95 * Math.pow(x, 1.2),
    mod: (w) => (w.friends > 2 ? 0.6 : 1),
    modNote: 'waits if a crowd of friends is around',
  },
  {
    id: 'eat',
    label: 'Eat a meal',
    icon: '🍞',
    input: 'hunger',
    curveName: 'S-curve: ignored, then urgent',
    curve: (x) => 0.95 * sigmoid(x, 0.72, 14),
    mod: () => 1,
    modNote: 'nothing else changes it',
  },
  {
    id: 'sleep',
    label: 'Go to bed',
    icon: '🛏',
    input: 'hour',
    curveName: 'flat, then climbs after 8 pm',
    curve: (x) => (x < 12 / 14 ? 0.04 : 0.5 + ((x - 12 / 14) / (2 / 14)) * 0.5),
    mod: (w) => (w.friends > 0 ? 0.55 : 1),
    modNote: 'stays up a little if friends are still around',
  },
  {
    id: 'idle',
    label: 'Wander the village',
    icon: '🚶',
    input: 'hour',
    curveName: 'always a little (fallback)',
    curve: () => 0.1,
    mod: () => 1,
    modNote: 'a constant: the “nothing better to do” option',
  },
]

const scoreAll = (w: World) => options.map((o) => ({ o, s: Math.max(0, Math.min(1, o.curve(norm(o.input, w[o.input])) * o.mod(w))) }))
const winnerOf = (w: World) => scoreAll(w).reduce((a, b) => (b.s > a.s ? b : a)).o

const START: World = { friends: 2, boredom: 40, hunger: 30, hour: 10, danger: 10 }

export default function VillagerUtility() {
  const [world, setWorld] = useState<World>(START)
  const [focus, setFocus] = useState('eat')
  const [timeline, setTimeline] = useState<string[]>([])
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearInterval(timer.current), [])

  const scores = scoreAll(world)
  const best = winnerOf(world)
  const f = options.find((o) => o.id === focus)!

  const playDay = () => {
    window.clearInterval(timer.current)
    setTimeline([])
    setPlaying(true)
    let w: World = { friends: 1, boredom: 30, hunger: 20, hour: 8, danger: 5 }
    let seed = 3
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    setWorld(w)
    timer.current = window.setInterval(() => {
      const pick = winnerOf(w)
      setTimeline((t) => [...t, pick.id])
      const n = { ...w }
      n.hour = Math.min(22, w.hour + 0.2)
      n.hunger = Math.min(100, w.hunger + 2.4)
      n.boredom = Math.min(100, w.boredom + 6)
      if (pick.id === 'eat') n.hunger = Math.max(0, w.hunger - 45)
      if (pick.id === 'chat') {
        n.friends = Math.max(0, w.friends - 1)
        n.boredom = Math.max(0, w.boredom - 6)
      }
      if (pick.id === 'play') n.boredom = Math.max(0, w.boredom - 35)
      if (pick.id === 'flee') n.danger = Math.max(0, w.danger - 40)
      if (n.hour < 20 && rand() < 0.45) n.friends = Math.min(5, n.friends + 1)
      n.danger = rand() < 0.08 ? 85 : Math.max(0, n.danger - 4)
      if (pick.id === 'sleep' || n.hour >= 22) {
        window.clearInterval(timer.current)
        setPlaying(false)
      }
      w = n
      setWorld(n)
    }, 140)
  }

  // Response curve plot for the option in focus.
  const PW = 220
  const PH = 120
  const pts = Array.from({ length: 51 }, (_, i) => {
    const x = i / 50
    return `${x * PW},${PH - Math.max(0, Math.min(1, f.curve(x))) * PH}`
  }).join(' ')
  const cx = norm(f.input, world[f.input])
  const cy = Math.max(0, Math.min(1, f.curve(cx)))

  return (
    <Demo title="A Sims-style villager scores every option and does the best one">
      <div className="cga-ut">
        <div className="cga-ut-inputs">
          {(Object.keys(inputs) as InputKey[]).map((k) => (
            <label key={k} className="cga-slider">
              <span>
                {inputs[k].icon} {inputs[k].label}{' '}
                <b>
                  {k === 'hour' ? `${Math.floor(world.hour)}:${String(Math.round((world.hour % 1) * 60)).padStart(2, '0')}` : `${Math.round(world[k])}${inputs[k].unit}`}
                </b>
              </span>
              <input
                type="range"
                min={inputs[k].min}
                max={inputs[k].max}
                step={inputs[k].step}
                value={world[k]}
                disabled={playing}
                onChange={(e) => setWorld((w) => ({ ...w, [k]: +e.target.value }))}
              />
            </label>
          ))}
        </div>
        <div className="cga-ut-bars">
          {scores
            .slice()
            .sort((a, b) => b.s - a.s)
            .map(({ o, s }) => (
              <button key={o.id} className={`cga-ut-bar ${o === best ? 'is-best' : ''} ${o.id === focus ? 'is-focus' : ''}`} onClick={() => setFocus(o.id)}>
                <span className="cga-ut-name">
                  {o.icon} {o.label}
                </span>
                <span className="cga-ut-track">
                  <i style={{ width: `${s * 100}%` }} />
                </span>
                <span className="cga-ut-num">{s.toFixed(2)}</span>
              </button>
            ))}
          <p className="cga-ut-choice" aria-live="polite">
            The villager chooses: <strong>
              {best.icon} {best.label}
            </strong>
          </p>
        </div>
      </div>

      <div className="cga-ut-curve">
        <svg viewBox={`-30 -10 ${PW + 44} ${PH + 40}`} role="img" aria-label={`Response curve for ${f.label}`}>
          <line x1={0} y1={PH} x2={PW} y2={PH} className="cga-grid" />
          <line x1={0} y1={0} x2={0} y2={PH} className="cga-grid" />
          <text x={-6} y={4} textAnchor="end" className="cga-axis">
            1
          </text>
          <text x={-6} y={PH} textAnchor="end" className="cga-axis">
            0
          </text>
          <polyline points={pts} className="cga-ut-line" />
          <line x1={cx * PW} x2={cx * PW} y1={PH} y2={PH - cy * PH} className="cga-ut-drop" />
          <circle cx={cx * PW} cy={PH - cy * PH} r={6} className="cga-ut-dot" />
          <text x={PW / 2} y={PH + 24} textAnchor="middle" className="cga-axis-title">
            {inputs[f.input].label} →
          </text>
        </svg>
        <div>
          <p className="cga-meter-label">Response curve (click a bar to switch)</p>
          <p>
            <strong>
              {f.icon} {f.label}
            </strong>
            : {f.curveName}. Then multiplied by a modifier: {f.modNote}.
          </p>
          <p className="cga-muted">The curve is where the designer’s taste lives: its shape decides when the villager starts to care.</p>
        </div>
      </div>

      <div className="cga-demo-foot">
        <button className="cga-btn cga-btn-primary" onClick={playDay} disabled={playing}>
          ▶ Play a whole day
        </button>
        <button className="cga-btn cga-btn-ghost" onClick={() => setWorld(START)} disabled={playing}>
          Reset
        </button>
        <div className="cga-ut-ribbon" aria-label="What the villager chose through the day">
          {timeline.map((id, i) => (
            <i key={i} className={`cga-ut-c-${id}`} title={options.find((o) => o.id === id)!.label} />
          ))}
        </div>
      </div>
      <div className="cga-legend-row">
        {options.map((o) => (
          <span key={o.id}>
            <i className={`cga-sw cga-ut-c-${o.id}`} /> {o.label}
          </span>
        ))}
      </div>
    </Demo>
  )
}
