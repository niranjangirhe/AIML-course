import { useState } from 'react'

const terms = [
  { icon: '📋', word: 'Data', plain: 'The examples the computer learns from. Each one is a single recorded case.', shop: 'Every item Mira has ever sold, one row per item.' },
  { icon: '🔎', word: 'Feature', plain: 'A measurable detail of an example that might help with the answer. The inputs.', shop: 'The item’s level, its type, how worn it is.' },
  { icon: '🏷', word: 'Label', plain: 'The right answer for an example, the thing we want to predict.', shop: 'The price it actually sold for.' },
  { icon: '🧩', word: 'Model', plain: 'A formula that turns features into a guess. Think of a machine with knobs on the side.', shop: '“price = (gold per level × level) + starting price”' },
  { icon: '🎛', word: 'Parameters', plain: 'The knobs inside the model. Their settings decide what the model predicts.', shop: '“gold per level” and “starting price”.' },
  { icon: '🏋️', word: 'Training', plain: 'Turning the knobs, step by step, until the model’s guesses match the labels well.', shop: 'Trying settings until predicted prices match past sales.' },
  { icon: '🔮', word: 'Prediction', plain: 'The model’s guess for an example it has never seen before. Also called inference.', shop: 'A level 12 sword just came in. What should it cost?' },
]

export default function Glossary() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({})
  return (
    <div className="wai-gloss">
      {terms.map((t) => (
        <button
          key={t.word}
          className={`wai-flip ${flipped[t.word] ? 'is-flipped' : ''}`}
          onClick={() => setFlipped((s) => ({ ...s, [t.word]: !s[t.word] }))}
          aria-pressed={!!flipped[t.word]}
        >
          <span className="wai-flip-inner">
            <span className="wai-flip-front">
              <span className="wai-gloss-icon" aria-hidden>
                {t.icon}
              </span>
              <strong>{t.word}</strong>
              <span>{t.plain}</span>
            </span>
            <span className="wai-flip-back">
              <span className="wai-gloss-shop">In Mira’s shop</span>
              <strong>{t.word}</strong>
              <span>{t.shop}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
