import { useState } from 'react'
import { Demo } from './ui'

const names = ['Patrol', 'Suspicious', 'Chase', 'Search', 'Flee', 'Heal', 'Call for help', 'Take cover', 'Reload', 'Eat', 'Sleep', 'Chat', 'Climb', 'Swim']

export default function StateExplosion() {
  const [n, setN] = useState(4)
  const cx = 170
  const cy = 150
  const R = 118
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) }
  })
  const arrows = n * (n - 1)
  const pct = Math.min(1, arrows / (14 * 13))

  return (
    <Demo tag="Demo" title="The state explosion">
      <div className="cga-explode">
        <svg viewBox="0 0 340 300" role="img" aria-label={`${n} states and up to ${arrows} possible arrows`}>
          {pts.map((p, i) =>
            pts.map((q, j) =>
              j > i ? <line key={`${i}-${j}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} className="cga-explode-edge" style={{ animationDelay: `${(i + j) * 25}ms` }} /> : null,
            ),
          )}
          {pts.map((p, i) => (
            <g key={names[i]} className="cga-explode-node" transform={`translate(${p.x},${p.y})`}>
              <circle r={n > 9 ? 8 : 11} />
              <text y={-15} textAnchor="middle">
                {names[i]}
              </text>
            </g>
          ))}
        </svg>
        <div className="cga-explode-side">
          <label className="cga-slider">
            <span>
              Number of states <b>{n}</b>
            </span>
            <input type="range" min={2} max={14} value={n} onChange={(e) => setN(+e.target.value)} />
          </label>
          <div className="cga-explode-stat">
            <span className="cga-big">{arrows}</span>
            <span className="cga-muted">possible arrows to think about (each state to each other state)</span>
          </div>
          <div className="cga-meter-bar cga-meter-hot">
            <i style={{ width: `${pct * 100}%` }} />
          </div>
          <p className="cga-muted">
            {n <= 4
              ? 'Easy to hold in your head.'
              : n <= 7
                ? 'Getting busy. Did you remember what happens if the guard hears a noise while reloading?'
                : 'Spaghetti. Every new state must be wired to almost every old one, and bugs hide in the missing arrows.'}
          </p>
        </div>
      </div>
    </Demo>
  )
}
