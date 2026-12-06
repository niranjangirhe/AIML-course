import { useState } from 'react'

const rows = [
  { q: 'When?', train: 'Before the game ships (and now and then after)', infer: 'Every time the NPC makes a decision' },
  { q: 'Where?', train: 'The developer’s computer or a cloud GPU', infer: 'The player’s own PC, console or phone' },
  { q: 'How long?', train: 'Minutes to weeks', infer: 'Milliseconds, ideally inside one frame' },
  { q: 'Do the knobs change?', train: 'Yes, that is the whole point', infer: 'No, they are frozen' },
  { q: 'Needs right answers?', train: 'Yes, lots of examples', infer: 'No, it produces the answers' },
]

const events = [
  { in: '🗡 Player draws a weapon in the shop', out: '😠 “Put that away!”' },
  { in: '💰 Player pays full price', out: '😊 “A pleasure doing business.”' },
  { in: '🫳 Player pockets a potion', out: '🚨 Calls the guard' },
  { in: '👋 Regular customer returns', out: '🙂 “Back again? The usual?”' },
]

export default function TrainVsInfer() {
  const [i, setI] = useState(0)
  const ev = events[i]
  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Illustration</span>
        <span>One model, two lives</span>
      </div>
      <div className="wai-tvi">
        <div className="wai-tvi-stage wai-tvi-train">
          <p className="wai-tvi-h">1 · Training</p>
          <div className="wai-tvi-feed" aria-hidden>
            <span>📋</span>
            <span>📋</span>
            <span>📋</span>
            <span>📋</span>
          </div>
          <div className="wai-tvi-box">
            <span className="wai-tvi-knob" aria-hidden>
              🎛
            </span>
            <span>knobs turning…</span>
          </div>
          <p className="wai-muted">Thousands of past shop visits, with what Mira should have done.</p>
        </div>
        <div className="wai-tvi-arrow" aria-hidden>
          →
        </div>
        <div className="wai-tvi-stage wai-tvi-file">
          <p className="wai-tvi-h">2 · Saved model</p>
          <div className="wai-tvi-doc" aria-hidden>
            <span>🔒</span>
            <span>mira.model</span>
          </div>
          <p className="wai-muted">The knob settings, frozen into a file and shipped with the game.</p>
        </div>
        <div className="wai-tvi-arrow" aria-hidden>
          →
        </div>
        <div className="wai-tvi-stage wai-tvi-infer">
          <p className="wai-tvi-h">3 · Inference</p>
          <button className="wai-tvi-event" onClick={() => setI((i + 1) % events.length)} key={i}>
            <span className="wai-tvi-in">{ev.in}</span>
            <span className="wai-tvi-zap" aria-hidden>
              ⚡ 12 ms
            </span>
            <span className="wai-tvi-out">{ev.out}</span>
          </button>
          <p className="wai-muted">On the player’s device. Click for the next event.</p>
        </div>
      </div>
      <table className="wai-table">
        <thead>
          <tr>
            <th />
            <th>Training</th>
            <th>Inference</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.q}>
              <th>{r.q}</th>
              <td>{r.train}</td>
              <td>{r.infer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
