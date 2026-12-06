import { useState } from 'react'

const questions = [
  {
    q: 'Which sentence best describes machine learning?',
    options: ['A person writes every rule by hand', 'The computer works out the rules from examples', 'Any program that handles a lot of data', 'Another word for robots'],
    answer: 1,
    why: 'ML flips normal programming around: data and answers go in, rules come out.',
  },
  {
    q: 'Stealth-game guards whose behavior is entirely written by designers are…',
    options: ['AI, but not machine learning', 'Machine learning', 'Not AI at all'],
    answer: 0,
    why: 'They sense, decide and act, so they are AI. Nothing was learned from data, so it is not ML.',
  },
  {
    q: 'In Mira’s price model, what were the parameters?',
    options: ['The item levels', 'The past selling prices', '“Gold per level” and “starting price”', 'The average miss'],
    answer: 2,
    why: 'Parameters are the knobs. Levels are features, prices are labels, and the average miss is the error.',
  },
  {
    q: 'The thrower keeps overshooting, then falling short, then overshooting by more. What should you change?',
    options: ['Throw more times', 'Lower the learning rate', 'Raise the learning rate', 'Move the target'],
    answer: 1,
    why: 'Each correction is too big. A smaller learning rate makes smaller, steadier adjustments.',
  },
  {
    q: 'An NPC model deciding what to do while someone plays the game is doing…',
    options: ['Training', 'Inference', 'Labeling'],
    answer: 1,
    why: 'Using a trained model with frozen knobs to make a decision is inference.',
  },
  {
    q: 'The dog that learned to reach the bone was using…',
    options: ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning'],
    answer: 2,
    why: 'No answer key, just rewards (+20) and penalties (−20, −1 per step) from trial and error.',
  },
  {
    q: 'Which statement about deep learning is true?',
    options: ['It is a separate field from machine learning', 'It is machine learning with many-layered neural networks', 'It is just another name for AI'],
    answer: 1,
    why: 'Deep learning is a circle inside ML, which is a circle inside AI.',
  },
]

export default function Quiz() {
  const [picked, setPicked] = useState<Record<number, number>>({})
  const done = Object.keys(picked).length
  const score = questions.filter((q, i) => picked[i] === q.answer).length
  return (
    <div className="wai-quiz">
      {questions.map((q, i) => {
        const a = picked[i]
        return (
          <fieldset key={i} className="wai-quiz-q" disabled={a !== undefined}>
            <legend>
              <span className="wai-quiz-n">{i + 1}</span> {q.q}
            </legend>
            <div className="wai-quiz-opts">
              {q.options.map((o, j) => (
                <button
                  key={o}
                  className={`wai-quiz-opt ${a !== undefined && j === q.answer ? 'is-right' : ''} ${a === j && j !== q.answer ? 'is-wrong' : ''}`}
                  onClick={() => setPicked((s) => ({ ...s, [i]: j }))}
                >
                  {o}
                </button>
              ))}
            </div>
            {a !== undefined && (
              <p className="wai-quiz-why" aria-live="polite">
                {a === q.answer ? '✓ Correct. ' : '✗ Not quite. '}
                {q.why}
              </p>
            )}
          </fieldset>
        )
      })}
      <div className="wai-quiz-score" aria-live="polite">
        {done < questions.length ? (
          <span className="wai-muted">
            {done} of {questions.length} answered
          </span>
        ) : (
          <>
            <span className="wai-big">
              {score}/{questions.length}
            </span>
            <span>
              {score === questions.length
                ? 'Perfect. You are ready for the next topic.'
                : score >= 5
                  ? 'Solid. Revisit the sections you missed, then move on.'
                  : 'Worth another pass through the demos before moving on.'}
            </span>
            <button className="wai-btn wai-btn-ghost" onClick={() => setPicked({})}>
              Try again
            </button>
          </>
        )}
      </div>
    </div>
  )
}
