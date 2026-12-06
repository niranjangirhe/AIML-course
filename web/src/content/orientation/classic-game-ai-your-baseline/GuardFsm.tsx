import { useState } from 'react'
import { Demo } from './ui'

type State = 'patrol' | 'suspicious' | 'chase' | 'search'
type Event = 'noise' | 'see' | 'hide' | 'wait'

const states: Record<State, { label: string; icon: string; x: number; y: number; doing: string; bark: string }> = {
  patrol: { label: 'Patrol', icon: '🚶', x: 90, y: 150, doing: 'Walks the usual route, whistling.', bark: '“Another quiet night…”' },
  suspicious: { label: 'Suspicious', icon: '❓', x: 300, y: 50, doing: 'Stops, turns toward the sound, walks over slowly.', bark: '“Hm? Who’s there?”' },
  chase: { label: 'Chase', icon: '❗', x: 510, y: 150, doing: 'Runs at you with sword drawn.', bark: '“Intruder! Stop right there!”' },
  search: { label: 'Search', icon: '🔦', x: 300, y: 250, doing: 'Checks hiding spots near where it last saw you.', bark: '“I know you’re here somewhere…”' },
}

const events: Record<Event, { label: string; icon: string }> = {
  noise: { label: 'Make a noise', icon: '🔊' },
  see: { label: 'Step into view', icon: '👀' },
  hide: { label: 'Hide', icon: '📦' },
  wait: { label: 'Wait 10 seconds', icon: '⏳' },
}

// The whole brain of the guard: one table of arrows.
const transitions: { from: State; on: Event; to: State }[] = [
  { from: 'patrol', on: 'noise', to: 'suspicious' },
  { from: 'patrol', on: 'see', to: 'chase' },
  { from: 'suspicious', on: 'see', to: 'chase' },
  { from: 'suspicious', on: 'wait', to: 'patrol' },
  { from: 'chase', on: 'hide', to: 'search' },
  { from: 'search', on: 'see', to: 'chase' },
  { from: 'search', on: 'wait', to: 'patrol' },
  { from: 'search', on: 'noise', to: 'suspicious' },
]

// Curved arrow between two states, bending to one side so opposite arrows don't overlap.
function arc(a: State, b: State) {
  const p = states[a]
  const q = states[b]
  const mx = (p.x + q.x) / 2
  const my = (p.y + q.y) / 2
  const dx = q.x - p.x
  const dy = q.y - p.y
  const len = Math.hypot(dx, dy)
  const nx = -dy / len
  const ny = dx / len
  const bend = 26
  const cx = mx + nx * bend
  const cy = my + ny * bend
  // Trim both ends so the arrow stops at the circle edge (radius 38).
  const toward = (o: { x: number; y: number }, r: number) => {
    const l = Math.hypot(cx - o.x, cy - o.y)
    return { x: o.x + ((cx - o.x) / l) * r, y: o.y + ((cy - o.y) / l) * r }
  }
  const { x: sx, y: sy } = toward(p, 40)
  const { x: ex, y: ey } = toward(q, 44)
  return { d: `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`, lx: mx + nx * (bend + 4), ly: my + ny * (bend + 4) }
}

export default function GuardFsm() {
  const [state, setState] = useState<State>('patrol')
  const [lastEdge, setLastEdge] = useState<number | null>(null)
  const [log, setLog] = useState<string[]>(['Start: Patrol'])
  const [ignored, setIgnored] = useState<Event | null>(null)

  const fire = (e: Event) => {
    const i = transitions.findIndex((t) => t.from === state && t.on === e)
    if (i < 0) {
      setIgnored(e)
      setLastEdge(null)
      setLog((l) => [...l, `${events[e].label} → no arrow from ${states[state].label}, nothing happens`].slice(-6))
      return
    }
    const t = transitions[i]
    setIgnored(null)
    setLastEdge(i)
    setState(t.to)
    setLog((l) => [...l, `${events[e].label} → ${states[t.from].label} ➜ ${states[t.to].label}`].slice(-6))
  }

  const s = states[state]

  return (
    <Demo title="The guard’s finite state machine">
      <div className="cga-fsm">
        <svg viewBox="0 0 600 310" className="cga-fsm-svg" role="img" aria-label={`State diagram, current state ${s.label}`}>
          <defs>
            <marker id="cga-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" className="cga-arrowhead" />
            </marker>
            <marker id="cga-arrow-on" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" className="cga-arrowhead-on" />
            </marker>
          </defs>
          {transitions.map((t, i) => {
            const { d, lx, ly } = arc(t.from, t.to)
            const on = i === lastEdge
            const avail = t.from === state
            return (
              <g key={i} className={`cga-edge ${on ? 'is-on' : ''} ${avail ? 'is-avail' : ''}`}>
                <path d={d} markerEnd={on ? 'url(#cga-arrow-on)' : 'url(#cga-arrow)'} />
                <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle">
                  {events[t.on].icon}
                </text>
              </g>
            )
          })}
          {(Object.keys(states) as State[]).map((k) => {
            const n = states[k]
            return (
              <g key={k} className={`cga-node ${k === state ? 'is-on' : ''}`} transform={`translate(${n.x},${n.y})`}>
                <circle r={38} />
                <text y={-4} textAnchor="middle" fontSize={22}>
                  {n.icon}
                </text>
                <text y={20} textAnchor="middle" className="cga-node-label">
                  {n.label}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="cga-fsm-side">
          <div className="cga-fsm-guard" key={state}>
            <span className="cga-fsm-face">💂</span>
            <div>
              <p className="cga-fsm-bark">{s.bark}</p>
              <p className="cga-muted">{s.doing}</p>
            </div>
          </div>
          <p className="cga-meter-label cga-fsm-you">You, the player:</p>
          <div className="cga-fsm-events">
            {(Object.keys(events) as Event[]).map((e) => (
              <button key={e} className={`cga-btn ${ignored === e ? 'cga-btn-shake' : ''}`} onClick={() => fire(e)}>
                {events[e].icon} {events[e].label}
              </button>
            ))}
          </div>
          <ol className="cga-fsm-log" aria-live="polite">
            {log.map((l, i) => (
              <li key={`${i}-${l}`}>{l}</li>
            ))}
          </ol>
          <button
            className="cga-btn cga-btn-ghost cga-fsm-reset"
            onClick={() => {
              setState('patrol')
              setLastEdge(null)
              setIgnored(null)
              setLog(['Start: Patrol'])
            }}
          >
            Reset
          </button>
        </div>
      </div>
      <p className="cga-muted cga-demo-note">
        Bright arrows leave the current state; those are the only events the guard reacts to right now. Try “Hide” while it
        patrols: there is no arrow for that, so nothing happens.
      </p>
    </Demo>
  )
}
