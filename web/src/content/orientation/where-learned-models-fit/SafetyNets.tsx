import { useEffect, useRef, useState } from 'react'
import { Demo } from './ui'

type Packet = { id: number; x: number; slow: boolean; unsure: boolean; illegal: boolean; caught: number | null; y: number }
type GateId = 'time' | 'conf' | 'legal'

const gates: { id: GateId; at: number; icon: string; name: string; test: (p: Packet) => boolean; catches: string }[] = [
  { id: 'time', at: 0.3, icon: '⏱', name: 'Time limit', test: (p) => p.slow, catches: 'answer came too late for this frame' },
  { id: 'conf', at: 0.55, icon: '🎚', name: 'Confidence check', test: (p) => p.unsure, catches: 'model was not sure enough' },
  { id: 'legal', at: 0.8, icon: '🛡', name: 'Allowed-action check', test: (p) => p.illegal, catches: 'action breaks a game rule' },
]

const W = 620
const LANE = 70

export default function SafetyNets() {
  const [on, setOn] = useState<Record<GateId, boolean>>({ time: true, conf: true, legal: true })
  const [packets, setPackets] = useState<Packet[]>([])
  const [stats, setStats] = useState({ ok: 0, bad: 0, fallback: 0 })
  const live = useRef(on)
  useEffect(() => {
    live.current = on
  }, [on])
  const nextId = useRef(0)

  useEffect(() => {
    let frame = 0
    let ps: Packet[] = []
    const id = window.setInterval(() => {
      frame++
      {
        let next = ps.map((p) => ({ ...p }))
        if (frame % 9 === 0) {
          next.push({
            id: nextId.current++,
            x: 0,
            y: LANE,
            slow: Math.random() < 0.12,
            unsure: Math.random() < 0.18,
            illegal: Math.random() < 0.1,
            caught: null,
          })
        }
        const done: { ok: number; bad: number; fallback: number } = { ok: 0, bad: 0, fallback: 0 }
        next = next.filter((p) => {
          if (p.caught !== null) {
            p.y += 4
            if (p.y > 140) return false
            return true
          }
          const before = p.x
          p.x += 0.012
          for (const [gi, g] of gates.entries()) {
            if (before < g.at && p.x >= g.at && live.current[g.id] && g.test(p)) {
              p.caught = gi
              done.fallback++
            }
          }
          if (p.x >= 1 && p.caught === null) {
            if (p.slow || p.unsure || p.illegal) done.bad++
            else done.ok++
            return false
          }
          return true
        })
        if (done.ok || done.bad || done.fallback) setStats((s) => ({ ok: s.ok + done.ok, bad: s.bad + done.bad, fallback: s.fallback + done.fallback }))
        ps = next
        setPackets(next)
      }
    }, 50)
    return () => window.clearInterval(id)
  }, [])

  const total = stats.ok + stats.bad + stats.fallback || 1

  return (
    <Demo tag="Demo" title="Three safety nets between the model and the player">
      <div className="wlf-nets-toggles">
        {gates.map((g) => (
          <label key={g.id} className="wlf-check">
            <input type="checkbox" checked={on[g.id]} onChange={(e) => setOn((s) => ({ ...s, [g.id]: e.target.checked }))} />
            {g.icon} {g.name}
          </label>
        ))}
        <button className="wlf-btn wlf-btn-ghost" onClick={() => setStats({ ok: 0, bad: 0, fallback: 0 })}>
          Reset counts
        </button>
      </div>
      <svg viewBox={`0 0 ${W} 150`} className="wlf-nets-svg" role="img" aria-label="Model decisions flow toward the player through three gates">
        <line x1={20} x2={W - 40} y1={LANE} y2={LANE} className="wlf-nets-lane" />
        <text x={8} y={LANE - 14} className="wlf-axis-title">
          🤖 model
        </text>
        <text x={W - 6} y={LANE - 14} textAnchor="end" className="wlf-axis-title">
          player 🎮
        </text>
        <rect x={20} y={128} width={W - 60} height={18} rx={6} className="wlf-nets-fallback" />
        <text x={W / 2} y={141} textAnchor="middle" className="wlf-axis">
          📜 fallback rule takes over here
        </text>
        {gates.map((g) => (
          <g key={g.id} className={`wlf-nets-gate ${on[g.id] ? 'is-on' : ''}`} transform={`translate(${20 + g.at * (W - 60)},0)`}>
            <rect x={-6} y={LANE - 30} width={12} height={60} rx={4} />
            <text y={LANE - 38} textAnchor="middle">
              {g.icon}
            </text>
          </g>
        ))}
        {packets.map((p) => {
          const bad = p.slow || p.unsure || p.illegal
          return <circle key={p.id} cx={20 + p.x * (W - 60)} cy={p.y} r={7} className={`wlf-nets-pk ${p.caught !== null ? 'is-caught' : bad ? 'is-bad' : 'is-ok'}`} />
        })}
      </svg>
      <div className="wlf-nets-stats" aria-live="off">
        <div className="is-good">
          <b>{stats.ok}</b> good decisions reached the player
        </div>
        <div className="is-bad">
          <b>{stats.bad}</b> bad decisions reached the player
        </div>
        <div className="is-fb">
          <b>{stats.fallback}</b> caught and replaced by a rule
        </div>
        <div className="wlf-nets-bar" aria-hidden>
          <i className="is-good" style={{ width: `${(stats.ok / total) * 100}%` }} />
          <i className="is-fb" style={{ width: `${(stats.fallback / total) * 100}%` }} />
          <i className="is-bad" style={{ width: `${(stats.bad / total) * 100}%` }} />
        </div>
      </div>
      <p className="wlf-muted wlf-demo-note">
        Red dots are decisions that are late, unsure or against the rules. Switch the nets off one at a time and watch the
        red count climb.
      </p>
    </Demo>
  )
}
