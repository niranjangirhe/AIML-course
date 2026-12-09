import { useState } from 'react'
import { Demo } from './ui'

type Q = { id: string; text: string; yes: number; no: number; hint: string }

// Positive points push toward a model, negative toward rules.
const qs: Q[] = [
  { id: 'messy', text: 'Is the input messy or open-ended? (typed text, voice, physics)', yes: 2, no: -1, hint: 'Messy input is where rules break and models shine.' },
  { id: 'solved', text: 'Does a simple rule already solve it perfectly?', yes: -3, no: 1, hint: 'If it isn’t broken, a model only adds cost and risk.' },
  { id: 'critical', text: 'Would one mistake break the game, a quest or the economy?', yes: -2, no: 1, hint: 'Critical paths need guarantees. Keep a rule as the final say.' },
  { id: 'variety', text: 'Would players notice and enjoy more variety here?', yes: 2, no: -1, hint: 'Variety is the payoff that justifies a model.' },
  { id: 'data', text: 'Do you have data, or a way to train it (examples, a simulator)?', yes: 1, no: -2, hint: 'No data, no learning.' },
  { id: 'budget', text: 'Is there time for it? (it can answer in a few frames, not one)', yes: 1, no: -2, hint: 'Next topic: frame budgets decide what can run at all.' },
]

const presets: { name: string; icon: string; a: Record<string, boolean> }[] = [
  { name: 'A door that opens', icon: '🚪', a: { messy: false, solved: true, critical: false, variety: false, data: false, budget: true } },
  { name: 'Guard pathfinding', icon: '🗺', a: { messy: false, solved: true, critical: true, variety: false, data: true, budget: true } },
  { name: 'Understanding typed requests', icon: '⌨️', a: { messy: true, solved: false, critical: false, variety: true, data: true, budget: true } },
  { name: 'Gate guard’s dialogue', icon: '💬', a: { messy: true, solved: false, critical: false, variety: true, data: true, budget: true } },
  { name: 'Quest reward amounts', icon: '💰', a: { messy: false, solved: true, critical: true, variety: false, data: false, budget: true } },
  { name: 'Boss adapting to your style', icon: '🐉', a: { messy: true, solved: false, critical: true, variety: true, data: true, budget: true } },
]

export default function ModelOrRules() {
  const [ans, setAns] = useState<Record<string, boolean>>({})
  const [preset, setPreset] = useState<string | null>(null)
  const answered = qs.filter((q) => ans[q.id] !== undefined)
  const score = answered.reduce((s, q) => s + (ans[q.id] ? q.yes : q.no), 0)
  const complete = answered.length === qs.length
  // Map -12..+8 onto the dial.
  const pos = Math.max(0, Math.min(1, (score + 8) / 15))
  const verdict = !complete
    ? { label: 'Answer all six', icon: '…', tone: 'muted' }
    : score >= 4
      ? { label: 'Use a model, with safety nets', icon: '🤖', tone: 'model' }
      : score >= 0
        ? { label: 'Hybrid: a model suggests, rules decide', icon: '🧩', tone: 'hybrid' }
        : { label: 'Keep it as rules', icon: '📜', tone: 'rules' }

  return (
    <Demo title="Should this job use a model?">
      <div className="wlf-chips">
        {presets.map((p) => (
          <button
            key={p.name}
            className={`wlf-chip ${preset === p.name ? 'is-on' : ''}`}
            onClick={() => {
              setAns(p.a)
              setPreset(p.name)
            }}
          >
            {p.icon} {p.name}
          </button>
        ))}
      </div>
      <div className="wlf-mor">
        <ol className="wlf-mor-qs">
          {qs.map((q) => (
            <li key={q.id}>
              <span>{q.text}</span>
              <div className="wlf-toggle wlf-toggle-sm">
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    className={ans[q.id] === v ? 'is-on' : ''}
                    onClick={() => {
                      setAns((s) => ({ ...s, [q.id]: v }))
                      setPreset(null)
                    }}
                  >
                    {v ? 'Yes' : 'No'}
                  </button>
                ))}
              </div>
              {ans[q.id] !== undefined && <em>{q.hint}</em>}
            </li>
          ))}
        </ol>
        <div className="wlf-mor-dial">
          <svg viewBox="0 0 220 130" role="img" aria-label={verdict.label}>
            <path d="M20,115 A90,90 0 0 1 200,115" className="wlf-dial-track" />
            <path d="M20,115 A90,90 0 0 1 80,30" className="wlf-dial-rules" />
            <path d="M80,30 A90,90 0 0 1 140,30" className="wlf-dial-hybrid" />
            <path d="M140,30 A90,90 0 0 1 200,115" className="wlf-dial-model" />
            <g className="wlf-dial-needle" style={{ transform: `rotate(${-90 + pos * 180}deg)` }}>
              <line x1={110} y1={115} x2={110} y2={42} />
              <circle cx={110} cy={115} r={7} />
            </g>
            <text x={22} y={128} className="wlf-axis">
              rules
            </text>
            <text x={198} y={128} textAnchor="end" className="wlf-axis">
              model
            </text>
          </svg>
          <p className={`wlf-mor-verdict is-${verdict.tone}`} aria-live="polite">
            <span>{verdict.icon}</span> {verdict.label}
          </p>
        </div>
      </div>
    </Demo>
  )
}
