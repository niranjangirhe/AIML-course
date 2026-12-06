import { useEffect, useRef, useState } from 'react'
import { Demo } from './ui'

type World = { customers: number; stock: number; hunger: number; hour: number; suspicion: number }
type InputKey = keyof World

const inputs: Record<InputKey, { label: string; icon: string; min: number; max: number; step: number; unit: string }> = {
  customers: { label: 'Customers waiting', icon: '🧑‍🤝‍🧑', min: 0, max: 5, step: 1, unit: '' },
  stock: { label: 'Shelf stock', icon: '📦', min: 0, max: 100, step: 1, unit: '%' },
  hunger: { label: 'Mira’s hunger', icon: '🍞', min: 0, max: 100, step: 1, unit: '%' },
  hour: { label: 'Time of day', icon: '🕰', min: 8, max: 22, step: 0.1, unit: ':00' },
  suspicion: { label: 'How shifty the customer looks', icon: '🦹', min: 0, max: 100, step: 1, unit: '%' },
}

const norm = (k: InputKey, v: number) => (v - inputs[k].min) / (inputs[k].max - inputs[k].min)
const sigmoid = (x: number, mid: number, steep: number) => 1 / (1 + Math.exp(-(x - mid) * steep))

// Each option is scored by a response curve on its main input, times a modifier from the rest of the world.
type Option = { id: string; label: string; icon: string; input: InputKey; curveName: string; curve: (x: number) => number; mod: (w: World) => number; modNote: string }

const options: Option[] = [
  {
    id: 'serve',
    label: 'Serve customers',
    icon: '🛎',
    input: 'customers',
    curveName: 'rises with the queue',
    curve: (x) => (x === 0 ? 0 : 0.45 + 0.5 * x),
    mod: (w) => 1 - (w.suspicion / 100) * 0.5,
    modNote: 'lower if the customer looks shifty',
  },
  {
    id: 'watch',
    label: 'Keep an eye on the shifty one',
    icon: '👀',
    input: 'suspicion',
    curveName: 'slow, then sharp (squared)',
    curve: (x) => x * x,
    mod: (w) => (w.customers > 0 ? 1 : 0.15),
    modNote: 'only matters if someone is in the shop',
  },
  {
    id: 'restock',
    label: 'Restock the shelves',
    icon: '📦',
    input: 'stock',
    curveName: 'urgent as stock runs out',
    curve: (x) => 0.9 * Math.pow(1 - x, 1.6),
    mod: (w) => (w.customers > 2 ? 0.6 : 1),
    modNote: 'waits if a crowd is queuing',
  },
  {
    id: 'eat',
    label: 'Eat lunch',
    icon: '🍞',
    input: 'hunger',
    curveName: 'S-curve: ignored, then urgent',
    curve: (x) => 0.95 * sigmoid(x, 0.72, 14),
    mod: () => 1,
    modNote: 'nothing else changes it',
  },
  {
    id: 'close',
    label: 'Close up for the night',
    icon: '🔒',
    input: 'hour',
    curveName: 'flat, then climbs after 8 pm',
    curve: (x) => (x < 12 / 14 ? 0.04 : 0.5 + ((x - 12 / 14) / (2 / 14)) * 0.5),
    mod: (w) => (w.customers > 0 ? 0.55 : 1),
    modNote: 'waits for the last customers',
  },
  {
    id: 'polish',
    label: 'Polish the counter',
    icon: '✨',
    input: 'hour',
    curveName: 'always a little (fallback)',
    curve: () => 0.15,
    mod: () => 1,
    modNote: 'a constant: the “nothing better to do” option',
  },
]

const scoreAll = (w: World) => options.map((o) => ({ o, s: Math.max(0, Math.min(1, o.curve(norm(o.input, w[o.input])) * o.mod(w))) }))
const winnerOf = (w: World) => scoreAll(w).reduce((a, b) => (b.s > a.s ? b : a)).o

const START: World = { customers: 2, stock: 60, hunger: 30, hour: 10, suspicion: 10 }

export default function MiraUtility() {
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
    let w: World = { customers: 1, stock: 70, hunger: 20, hour: 8, suspicion: 5 }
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
      if (pick.id === 'eat') n.hunger = Math.max(0, w.hunger - 45)
      if (pick.id === 'serve') {
        n.customers = Math.max(0, w.customers - 1)
        n.stock = Math.max(0, w.stock - 9)
      }
      if (pick.id === 'restock') n.stock = Math.min(100, w.stock + 40)
      if (pick.id === 'watch') n.suspicion = Math.max(0, w.suspicion - 40)
      if (n.hour < 20 && rand() < 0.45) n.customers = Math.min(5, n.customers + 1)
      n.suspicion = rand() < 0.08 ? 85 : Math.max(0, n.suspicion - 4)
      if (pick.id === 'close' || n.hour >= 22) {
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
    <Demo title="Mira scores every option and does the best one">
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
            Mira chooses: <strong>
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
          <p className="cga-muted">The curve is where the designer’s taste lives: its shape decides when Mira starts to care.</p>
        </div>
      </div>

      <div className="cga-demo-foot">
        <button className="cga-btn cga-btn-primary" onClick={playDay} disabled={playing}>
          ▶ Play a whole day
        </button>
        <button className="cga-btn cga-btn-ghost" onClick={() => setWorld(START)} disabled={playing}>
          Reset
        </button>
        <div className="cga-ut-ribbon" aria-label="What Mira chose through the day">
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
