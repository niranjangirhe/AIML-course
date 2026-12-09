import { useState } from 'react'

const myths = [
  { myth: 'AI understands what it is doing.', fact: 'Models find patterns in data. A language model predicts likely next words; it can sound certain and still be wrong.' },
  { myth: 'Machine learning is magic.', fact: 'It is careful knob-turning to shrink an error, exactly like the house-price line, just with far more knobs.' },
  { myth: 'AI is neutral and objective.', fact: 'A model copies the patterns in its examples, including their gaps and biases. Bad examples in, bad behavior out.' },
  { myth: 'Bigger models are always better.', fact: 'A small model focused on one job can be faster, cheaper and more reliable. That is the bet behind on-device NPCs.' },
  { myth: 'Once trained, a model is finished.', fact: 'The world changes: spammers invent new tricks, players find new strategies. Models need checking and retraining.' },
  { myth: 'If it runs fast enough, it is ready.', fact: 'Your prototypes ran fast, yet their NPCs still made choices no designer would sign off on. Reliable behavior is the hard part.' },
]

export default function MythCards() {
  const [open, setOpen] = useState<Record<number, boolean>>({})
  return (
    <div className="wai-myths">
      {myths.map((m, i) => (
        <button key={i} className={`wai-flip wai-myth ${open[i] ? 'is-flipped' : ''}`} onClick={() => setOpen((s) => ({ ...s, [i]: !s[i] }))} aria-pressed={!!open[i]}>
          <span className="wai-flip-inner">
            <span className="wai-flip-front">
              <span className="wai-myth-tag">Myth</span>
              <strong>“{m.myth}”</strong>
              <span className="wai-muted">Tap to flip</span>
            </span>
            <span className="wai-flip-back">
              <span className="wai-myth-tag is-fact">Reality</span>
              <span>{m.fact}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
