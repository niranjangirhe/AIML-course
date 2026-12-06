import { useState } from 'react'
import { Demo } from './ui'

const PER_CALL = 2.5 // ms for one NPC's model call
const BUDGET = 3 // ms of each frame the AI is allowed

export default function ManyNpcs() {
  const [count, setCount] = useState(24)
  const [batch, setBatch] = useState(false)
  const [lod, setLod] = useState(false)
  const [every, setEvery] = useState(1)

  // NPCs are placed on a 10-wide grid; the player stands in the middle of the top rows.
  const npcs = Array.from({ length: count }, (_, i) => {
    const gx = i % 10
    const gy = Math.floor(i / 10)
    const dist = Math.hypot(gx - 4.5, gy - 0.5)
    return { i, near: dist < 3.2 }
  })
  const smart = lod ? npcs.filter((n) => n.near).length : count
  // Batching: one call handles many NPCs at once for only a little more cost.
  const callMs = batch ? (smart > 0 ? PER_CALL + smart * 0.15 : 0) : smart * PER_CALL
  const perFrame = callMs / every
  const ok = perFrame <= BUDGET
  const react = Math.round((every * 1000) / 60)

  return (
    <Demo title="One NPC is easy. What about a whole town?">
      <div className="cst-crowd" aria-label={`${count} NPCs, ${smart} using the model`}>
        <span className="cst-crowd-player" style={{ left: '50%' }}>
          🧑
        </span>
        {npcs.map((n) => (
          <span key={n.i} className={`cst-npc ${!lod || n.near ? 'is-smart' : 'is-rules'}`} style={{ animationDelay: `${(n.i % 7) * 60}ms` }}>
            {!lod || n.near ? '🤖' : '📜'}
          </span>
        ))}
      </div>
      <div className="cst-many-ctrl">
        <label className="cst-slider">
          <span>
            NPCs in the scene <b>{count}</b>
          </span>
          <input type="range" min={1} max={80} value={count} onChange={(e) => setCount(+e.target.value)} />
        </label>
        <label className="cst-slider">
          <span>
            Each NPC thinks every <b>{every}</b> frame{every > 1 ? 's' : ''} <em>(reacts within ~{react} ms)</em>
          </span>
          <input type="range" min={1} max={12} value={every} onChange={(e) => setEvery(+e.target.value)} />
        </label>
        <label className="cst-check">
          <input type="checkbox" checked={batch} onChange={(e) => setBatch(e.target.checked)} />
          📦 Batch: ask the model about many NPCs in one call
        </label>
        <label className="cst-check">
          <input type="checkbox" checked={lod} onChange={(e) => setLod(e.target.checked)} />
          🔭 Level of detail: only NPCs near the player use the model
        </label>
      </div>
      <div className="cst-many-out" aria-live="polite">
        <div className="cst-meter-bar cst-meter-hot">
          <i style={{ width: `${Math.min(100, (perFrame / (BUDGET * 3)) * 100)}%` }} />
          <span className="cst-many-mark" style={{ left: '33.3%' }} />
        </div>
        <p className={ok ? 'cst-good' : 'cst-bad'}>
          <b>{perFrame.toFixed(1)} ms</b> of AI per frame (allowed: {BUDGET} ms). {ok ? 'Fits.' : 'Too slow: try batching, level of detail or thinking less often.'}
        </p>
      </div>
    </Demo>
  )
}
