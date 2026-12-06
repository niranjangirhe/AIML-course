import { useState } from 'react'

const fams = ['Supervised', 'Unsupervised', 'Reinforcement'] as const

const problems = [
  { text: 'You have 5,000 recorded boss fights, each marked “player won” or “player lost”. Predict how a new fight will end.', answer: 0, why: 'Every example has an answer (won or lost) to learn from.' },
  { text: 'You have logs from 10,000 players and nobody has labeled them. Find groups of players who play alike.', answer: 1, why: 'No answers, just structure to discover.' },
  { text: 'A racing-game car drives itself. It gets points for speed and loses points for crashing, and improves lap after lap.', answer: 2, why: 'It learns from rewards and penalties through trial and error.' },
  { text: 'Photos of 2,000 swords, each tagged common, rare or legendary. Sort new swords automatically.', answer: 0, why: 'The tags are the answers. Learning from tagged examples is supervised.' },
]

export default function FamilyQuiz() {
  const [picked, setPicked] = useState<Record<number, number>>({})
  return (
    <div className="wai-fq">
      {problems.map((p, i) => {
        const a = picked[i]
        return (
          <div key={i} className="wai-fq-item">
            <p>{p.text}</p>
            <div className="wai-fq-btns">
              {fams.map((f, j) => (
                <button
                  key={f}
                  className={`wai-btn ${a === j ? (j === p.answer ? 'is-right' : 'is-wrong') : ''} ${a !== undefined && j === p.answer ? 'is-answer' : ''}`}
                  onClick={() => setPicked((s) => ({ ...s, [i]: j }))}
                >
                  {f}
                </button>
              ))}
            </div>
            {a !== undefined && (
              <p className="wai-fq-why" aria-live="polite">
                {a === p.answer ? '✓ Right. ' : `✗ Not quite, it’s ${fams[p.answer].toLowerCase()}. `}
                {p.why}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
