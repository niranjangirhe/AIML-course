import { useState } from 'react'
import { Demo } from './ui'

type Size = 'cls' | 's06' | 's17' | 's8'

const sizes: Record<Size, { name: string; params: number; ms: number; adapt: number; cons: number }> = {
  cls: { name: 'Classifier only', params: 0.15, ms: 8, adapt: 45, cons: 0.97 },
  s06: { name: 'Classifier + 0.6B language model', params: 0.75, ms: 140, adapt: 75, cons: 0.92 },
  s17: { name: 'Classifier + 1.7B language model', params: 1.85, ms: 320, adapt: 82, cons: 0.94 },
  s8: { name: 'One 8B model for everything', params: 8, ms: 1100, adapt: 90, cons: 0.93 },
}

type Metric = { id: string; icon: string; name: string; unit: string; pass: (v: number) => boolean; goal: string; max: number; higherBetter: boolean }

const metrics: Metric[] = [
  { id: 'lat', icon: '⏱', name: 'Response latency', unit: 'ms', pass: (v) => v <= 200, goal: 'event to action under 200 ms', max: 1200, higherBetter: false },
  { id: 'smooth', icon: '🎞', name: 'Worst frame', unit: 'ms', pass: (v) => v <= 16.7, goal: 'no frame over 16.7 ms', max: 120, higherBetter: false },
  { id: 'mem', icon: '💾', name: 'Memory', unit: 'GB', pass: (v) => v <= 2, goal: 'under 2 GB free next to the game', max: 10, higherBetter: false },
  { id: 'cons', icon: '🎯', name: 'Behavioral consistency', unit: '%', pass: (v) => v >= 98, goal: '98% of test scenarios in character', max: 100, higherBetter: true },
  { id: 'adapt', icon: '🌱', name: 'Adaptability', unit: '/100', pass: (v) => v > 20, goal: 'better than the rule baseline (20)', max: 100, higherBetter: true },
]

const baseline: Record<string, number> = { lat: 1, smooth: 12, mem: 0, cons: 100, adapt: 20 }

export default function Scorecard() {
  const [size, setSize] = useState<Size>('s06')
  const [int4, setInt4] = useState(true)
  const [thread, setThread] = useState(true)
  const [temp0, setTemp0] = useState(false)
  const [nets, setNets] = useState(true)

  const s = sizes[size]
  const lat = s.ms * (int4 ? 0.6 : 1)
  const mem = s.params * (int4 ? 0.5 : 2) * 1.2
  const smooth = thread ? 12.5 : 11.5 + lat
  let cons = s.cons + (temp0 ? 0.03 : 0) + (nets ? 0.05 : 0) - (int4 ? 0.01 : 0)
  cons = Math.min(0.995, cons) * 100
  const adapt = s.adapt - (temp0 ? 8 : 0) - (nets ? 4 : 0)
  const yours: Record<string, number> = { lat, smooth, mem, cons, adapt }
  const allPass = metrics.every((m) => m.pass(yours[m.id]))

  const fmt = (m: Metric, v: number) => (m.unit === 'GB' ? v.toFixed(2) : m.unit === '%' ? v.toFixed(1) : Math.round(v).toString())

  return (
    <Demo title="Build your own learned guard and score it against the baseline">
      <div className="cst-sc-ctrl">
        <div>
          <p className="cst-meter-label">Models inside the guard</p>
          <div className="cst-chips">
            {(Object.keys(sizes) as Size[]).map((k) => (
              <button key={k} className={`cst-chip ${size === k ? 'is-on' : ''}`} onClick={() => setSize(k)}>
                {sizes[k].name}
              </button>
            ))}
          </div>
        </div>
        <div className="cst-sc-checks">
          <label className="cst-check">
            <input type="checkbox" checked={int4} onChange={(e) => setInt4(e.target.checked)} />
            🗜 4-bit weights
          </label>
          <label className="cst-check">
            <input type="checkbox" checked={thread} onChange={(e) => setThread(e.target.checked)} />
            🧵 Background thread
          </label>
          <label className="cst-check">
            <input type="checkbox" checked={temp0} onChange={(e) => setTemp0(e.target.checked)} />
            🌡 Temperature 0
          </label>
          <label className="cst-check">
            <input type="checkbox" checked={nets} onChange={(e) => setNets(e.target.checked)} />
            🛡 Rule safety nets
          </label>
        </div>
      </div>

      <table className="cst-sc-table">
        <thead>
          <tr>
            <th>Metric</th>
            <th>📜 Rule-based guard (baseline)</th>
            <th>🤖 Your guard</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((m) => {
            const v = yours[m.id]
            const b = baseline[m.id]
            const pass = m.pass(v)
            return (
              <tr key={m.id}>
                <th>
                  {m.icon} {m.name}
                  <em>{m.goal}</em>
                </th>
                <td>
                  <span className="cst-sc-bar">
                    <i className="is-base" style={{ width: `${Math.min(100, (b / m.max) * 100)}%` }} />
                  </span>
                  {fmt(m, b)} {m.unit}
                </td>
                <td className={pass ? 'is-pass' : 'is-fail'}>
                  <span className="cst-sc-bar">
                    <i style={{ width: `${Math.min(100, (v / m.max) * 100)}%` }} />
                  </span>
                  {fmt(m, v)} {m.unit} {pass ? '✓' : '✗'}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className={`cst-sc-verdict ${allPass ? 'is-good' : 'is-bad'}`} aria-live="polite">
        <span className="cst-big">{allPass ? '🏆' : '🔧'}</span>
        <span>
          {allPass
            ? 'Your guard passes every constraint and adapts better than the baseline. That is the bar the thesis sets.'
            : 'Not yet. A model only earns its place if it passes every row, not just the interesting one.'}
        </span>
      </div>
      <p className="cst-muted cst-demo-note">
        These numbers are illustrative, chosen to show the trade-offs. You will measure real ones on your own hardware later in the course.
      </p>
    </Demo>
  )
}
