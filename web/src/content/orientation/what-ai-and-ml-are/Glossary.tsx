import { useState } from 'react'

const terms = [
  { icon: '📋', word: 'Data', plain: 'The examples the computer learns from. Each one is a single recorded case.', ex: 'Every house sold in the town last year, one row per house.' },
  { icon: '🔎', word: 'Feature', plain: 'A measurable detail of an example that might help with the answer. The inputs.', ex: 'Its size in m², number of bedrooms, distance to the station.' },
  { icon: '🏷', word: 'Label', plain: 'The right answer for an example, the thing we want to predict.', ex: 'The price it actually sold for.' },
  { icon: '🧩', word: 'Model', plain: 'A formula that turns features into a guess. Think of a machine with knobs on the side.', ex: '“price = (price per m² × size) + base price”' },
  { icon: '🎛', word: 'Parameters', plain: 'The knobs inside the model. Their settings decide what the model predicts.', ex: '“price per m²” and “base price”.' },
  { icon: '🏋️', word: 'Training', plain: 'Turning the knobs, step by step, until the model’s guesses match the labels well.', ex: 'Trying settings until predicted prices match past sales.' },
  { icon: '🔮', word: 'Prediction', plain: 'The model’s guess for an example it has never seen before. Also called inference.', ex: 'A 120 m² house just came on the market. What will it sell for?' },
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
              <span className="wai-gloss-shop">In the house-price example</span>
              <strong>{t.word}</strong>
              <span>{t.ex}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
