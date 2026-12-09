import { useState } from 'react'
import { Demo } from './ui'

// What the "is this traveller a threat?" classifier said about 16 travellers at the gate, and whether it was right.
const calls = [
  { conf: 0.99, right: true },
  { conf: 0.97, right: true },
  { conf: 0.96, right: true },
  { conf: 0.94, right: false },
  { conf: 0.93, right: true },
  { conf: 0.91, right: true },
  { conf: 0.88, right: true },
  { conf: 0.85, right: true },
  { conf: 0.82, right: false },
  { conf: 0.78, right: true },
  { conf: 0.74, right: false },
  { conf: 0.7, right: true },
  { conf: 0.66, right: false },
  { conf: 0.61, right: false },
  { conf: 0.57, right: true },
  { conf: 0.53, right: false },
]

const X0 = 30
const X1 = 590
const x = (c: number) => X0 + ((c - 0.5) / 0.5) * (X1 - X0)

export default function ConfidenceGate() {
  const [th, setTh] = useState(0.8)
  const trusted = calls.filter((c) => c.conf >= th)
  const mistakes = trusted.filter((c) => !c.right).length
  const fallbacks = calls.length - trusted.length
  const good = trusted.length - mistakes

  return (
    <Demo title="How sure must the model be before the guard trusts it?">
      <svg viewBox="0 0 620 150" className="wlf-gate-svg" role="img" aria-label="Model decisions placed by confidence, with a threshold line">
        <rect x={X0} y={20} width={x(th) - X0} height={80} className="wlf-gate-fallback" />
        <rect x={x(th)} y={20} width={X1 - x(th)} height={80} className="wlf-gate-trust" />
        <text x={(X0 + x(th)) / 2} y={14} textAnchor="middle" className="wlf-axis-title">
          {th > 0.56 ? '📜 fallback rule' : ''}
        </text>
        <text x={(x(th) + X1) / 2} y={14} textAnchor="middle" className="wlf-axis-title">
          {th < 0.94 ? '🤖 model decides' : ''}
        </text>
        {calls.map((c, i) => (
          <g key={i} className={`wlf-gate-dot ${c.conf >= th ? (c.right ? 'is-good' : 'is-bad') : 'is-fb'}`} transform={`translate(${x(c.conf)},${i % 2 ? 72 : 48})`}>
            <circle r={10} />
            <text y={4} textAnchor="middle">
              {c.conf >= th ? (c.right ? '✓' : '✗') : '·'}
            </text>
          </g>
        ))}
        <line x1={x(th)} x2={x(th)} y1={16} y2={104} className="wlf-gate-line" />
        {[0.5, 0.6, 0.7, 0.8, 0.9, 1].map((t) => (
          <text key={t} x={x(t)} y={122} textAnchor="middle" className="wlf-axis">
            {Math.round(t * 100)}%
          </text>
        ))}
        <text x={310} y={142} textAnchor="middle" className="wlf-axis-title">
          How sure the model says it is →
        </text>
      </svg>
      <label className="wlf-slider">
        <span>
          Trust the model only above <b>{Math.round(th * 100)}%</b>
        </span>
        <input type="range" min={0.5} max={1} step={0.01} value={th} onChange={(e) => setTh(+e.target.value)} />
      </label>
      <div className="wlf-gate-stats" aria-live="polite">
        <div className="is-good">
          <span className="wlf-big">{good}</span>
          <span>right calls by the model</span>
        </div>
        <div className="is-bad">
          <span className="wlf-big">{mistakes}</span>
          <span>mistakes players will see (armed raider let in, honest farmer arrested)</span>
        </div>
        <div className="is-fb">
          <span className="wlf-big">{fallbacks}</span>
          <span>handed to the safe rule: “search their bags, then let them in”</span>
        </div>
      </div>
      <p className="wlf-muted wlf-demo-note">
        Slide right and mistakes vanish, but the model does less and less. Slide left and the guard becomes clever but
        unreliable. Notice the 94% mistake: no threshold catches every error, which is why the hard rules stay.
      </p>
    </Demo>
  )
}
