import { useEffect, useState } from 'react'

const examples = [
  {
    id: 'guard',
    icon: '💂',
    name: 'Guard NPC',
    steps: [
      'Hears footsteps 8 metres away, behind the crates.',
      '“Footsteps where nobody should be. Probably an intruder. Go and look.”',
      'Draws a sword and walks toward the sound.',
    ],
  },
  {
    id: 'vacuum',
    icon: '🤖',
    name: 'Robot vacuum',
    steps: [
      'Its bumper touches a chair leg.',
      '“Something is in the way. Turn and keep cleaning.”',
      'Backs up, turns 30°, and drives on.',
    ],
  },
  {
    id: 'phone',
    icon: '📱',
    name: 'Face unlock',
    steps: [
      'The camera sees a face in front of the screen.',
      '“Does this face match the owner’s? Yes, 99% sure.”',
      'Unlocks the phone.',
    ],
  },
  {
    id: 'music',
    icon: '🎧',
    name: 'Music app',
    steps: [
      'You skipped three slow songs in a row.',
      '“They want something upbeat right now.”',
      'Puts faster songs next in the queue.',
    ],
  },
]

const phases = [
  { label: 'Sense', icon: '👁', hint: 'take in the world' },
  { label: 'Think', icon: '🧠', hint: 'decide what it means' },
  { label: 'Act', icon: '✋', hint: 'do something' },
]

// Node positions on the loop (viewBox 300 x 260).
const nodes = [
  { x: 150, y: 52 },
  { x: 252, y: 200 },
  { x: 48, y: 200 },
]

export default function SenseThinkAct() {
  const [exampleId, setExampleId] = useState('guard')
  const [phase, setPhase] = useState(0)
  const [playing, setPlaying] = useState(true)
  const example = examples.find((e) => e.id === exampleId)!

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setPhase((p) => (p + 1) % 3), 1800)
    return () => window.clearInterval(id)
  }, [playing])

  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Demo</span>
        <span>The sense → think → act loop</span>
      </div>
      <div className="wai-chips" role="tablist" aria-label="Example">
        {examples.map((e) => (
          <button
            key={e.id}
            role="tab"
            aria-selected={e.id === exampleId}
            className={`wai-chip ${e.id === exampleId ? 'is-on' : ''}`}
            onClick={() => {
              setExampleId(e.id)
              setPhase(0)
            }}
          >
            <span aria-hidden>{e.icon}</span> {e.name}
          </button>
        ))}
      </div>

      <div className="wai-sta">
        <svg viewBox="0 0 300 260" className="wai-sta-svg" role="img" aria-label="A loop of three steps: sense, think, act">
          <defs>
            <marker id="sta-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" className="wai-fill-muted" />
            </marker>
          </defs>
          {nodes.map((n, i) => {
            const m = nodes[(i + 1) % 3]
            // Shorten each arrow so it stops at the node circles.
            const dx = m.x - n.x
            const dy = m.y - n.y
            const len = Math.hypot(dx, dy)
            const r = 42
            return (
              <line
                key={i}
                x1={n.x + (dx / len) * r}
                y1={n.y + (dy / len) * r}
                x2={m.x - (dx / len) * (r + 4)}
                y2={m.y - (dy / len) * (r + 4)}
                className={`wai-sta-edge ${phase === i ? 'is-live' : ''}`}
                markerEnd="url(#sta-arrow)"
              />
            )
          })}
          <text x="150" y="150" textAnchor="middle" className="wai-sta-center">
            {example.icon}
          </text>
          {nodes.map((n, i) => (
            <g key={phases[i].label} className={`wai-sta-node ${phase === i ? 'is-on' : ''}`}>
              <circle cx={n.x} cy={n.y} r={38} />
              <text x={n.x} y={n.y - 4} textAnchor="middle" className="wai-sta-icon">
                {phases[i].icon}
              </text>
              <text x={n.x} y={n.y + 18} textAnchor="middle" className="wai-sta-label">
                {phases[i].label}
              </text>
            </g>
          ))}
        </svg>

        <ol className="wai-sta-steps" aria-live="polite">
          {phases.map((p, i) => (
            <li
              key={p.label}
              className={phase === i ? 'is-on' : ''}
              onClick={() => {
                setPhase(i)
                setPlaying(false)
              }}
            >
              <span className="wai-sta-step-label">
                {p.icon} {p.label} <em>{p.hint}</em>
              </span>
              <span>{example.steps[i]}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="wai-demo-foot">
        <button className="wai-btn" onClick={() => setPlaying((v) => !v)}>
          {playing ? '⏸ Pause' : '▶ Play'}
        </button>
        <span className="wai-muted">Click a step to stop on it. A game NPC runs this loop many times per second.</span>
      </div>
    </div>
  )
}
