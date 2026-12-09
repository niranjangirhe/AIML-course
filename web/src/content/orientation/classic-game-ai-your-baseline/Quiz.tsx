import { useState } from 'react'

const questions = [
  {
    q: 'What is the main goal of game AI?',
    options: ['To beat the player as often as possible', 'To make the game fun and believable', 'To learn from every player'],
    answer: 1,
    why: 'Game AI is there to create a good experience. An unbeatable guard is bad design.',
  },
  {
    q: 'A* finds paths faster than Dijkstra mainly because…',
    options: ['It uses a faster computer', 'It guesses the remaining distance and searches toward the goal first', 'It ignores walls'],
    answer: 1,
    why: 'The heuristic (a distance guess) points the search at the goal, so it checks fewer squares.',
  },
  {
    q: 'The guard is in “Patrol” and you press “Hide”. Nothing happens. Why?',
    options: ['A bug in the game', 'There is no arrow for that event leaving Patrol', 'The guard is learning'],
    answer: 1,
    why: 'A state machine only reacts to events that have an arrow out of the current state.',
  },
  {
    q: 'In a behavior tree, a Sequence node…',
    options: ['Runs children in order and stops at the first failure', 'Tries children until one succeeds', 'Picks a random child'],
    answer: 0,
    why: 'Sequence = “do all of these in order”. Selector = “try these until one works”.',
  },
  {
    q: 'In utility AI, how does the villager decide?',
    options: ['It follows the first rule that matches', 'It scores every option and picks the highest', 'It plans several steps ahead'],
    answer: 1,
    why: 'Each option gets a score from response curves; the best score wins.',
  },
  {
    q: 'What does a GOAP designer write?',
    options: ['The full plan for every situation', 'Small actions with preconditions, effects and costs', 'A table of states and arrows'],
    answer: 1,
    why: 'The planner chains small actions into a plan that reaches the goal at the lowest cost.',
  },
  {
    q: 'Why is a hand-built utility-AI NPC the baseline for your thesis?',
    options: [
      'Because models are always worse',
      'A learned model must beat a solid hand-built NPC on speed, consistency and adaptability to be worth it',
      'Because utility AI is a kind of machine learning',
    ],
    answer: 1,
    why: 'A baseline is the honest bar. If a model can’t beat good classic AI, it isn’t earning its cost.',
  },
]

export default function Quiz() {
  const [picked, setPicked] = useState<Record<number, number>>({})
  const done = Object.keys(picked).length
  const score = questions.filter((q, i) => picked[i] === q.answer).length
  return (
    <div className="cga-quiz">
      {questions.map((q, i) => {
        const a = picked[i]
        return (
          <fieldset key={i} className="cga-quiz-q" disabled={a !== undefined}>
            <legend>
              <span className="cga-quiz-n">{i + 1}</span> {q.q}
            </legend>
            <div className="cga-quiz-opts">
              {q.options.map((o, j) => (
                <button
                  key={o}
                  className={`cga-quiz-opt ${a !== undefined && j === q.answer ? 'is-right' : ''} ${a === j && j !== q.answer ? 'is-wrong' : ''}`}
                  onClick={() => setPicked((s) => ({ ...s, [i]: j }))}
                >
                  {o}
                </button>
              ))}
            </div>
            {a !== undefined && (
              <p className="cga-quiz-why" aria-live="polite">
                {a === q.answer ? '✓ Correct. ' : '✗ Not quite. '}
                {q.why}
              </p>
            )}
          </fieldset>
        )
      })}
      <div className="cga-quiz-score" aria-live="polite">
        {done < questions.length ? (
          <span className="cga-muted">
            {done} of {questions.length} answered
          </span>
        ) : (
          <>
            <span className="cga-big">
              {score}/{questions.length}
            </span>
            <span>
              {score === questions.length
                ? 'Perfect. You know the classic toolbox.'
                : score >= 5
                  ? 'Solid. Revisit the sections you missed, then move on.'
                  : 'Worth another pass through the demos before moving on.'}
            </span>
            <button className="cga-btn cga-btn-ghost" onClick={() => setPicked({})}>
              Try again
            </button>
          </>
        )}
      </div>
    </div>
  )
}
