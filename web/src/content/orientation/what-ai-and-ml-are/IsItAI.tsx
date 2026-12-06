import { useState } from 'react'

type Item = {
  icon: string
  name: string
  desc: string
  ai: boolean
  tag: string
  tone: 'learned' | 'rules' | 'none' | 'edge'
  why: string
}

const items: Item[] = [
  {
    icon: '🧮',
    name: 'Calculator',
    desc: 'Works out 1,234 × 5,678 instantly.',
    ai: false,
    tag: 'Not AI',
    tone: 'none',
    why: 'Fast is not the same as smart. It follows one fixed recipe with nothing to sense and nothing to decide.',
  },
  {
    icon: '🤳',
    name: 'Face unlock',
    desc: 'Recognizes you in dim light, with glasses, from an angle.',
    ai: true,
    tag: 'AI · learned from data',
    tone: 'learned',
    why: 'Nobody could write rules for “what your face looks like” from every angle. The system learned it from huge numbers of example faces.',
  },
  {
    icon: '💂',
    name: 'Stealth-game guards',
    desc: 'Patrol, hear noises, search for you, call for help.',
    ai: true,
    tag: 'AI · hand-written rules',
    tone: 'rules',
    why: 'This is classic game AI. The guards sense, decide and act, but every behavior was written by a designer. AI does not have to learn.',
  },
  {
    icon: '🌡',
    name: 'Thermostat',
    desc: 'Turns the heating on when the room drops below 20 °C.',
    ai: false,
    tag: 'Borderline, mostly not AI',
    tone: 'edge',
    why: 'It senses and acts, but with one fixed rule and no real decision. A few textbooks call it the simplest possible “agent”; most people would not call it AI.',
  },
  {
    icon: '📧',
    name: 'Spam filter',
    desc: 'Moves junk mail out of your inbox.',
    ai: true,
    tag: 'AI · learned from data',
    tone: 'learned',
    why: 'Modern filters learn from millions of emails that people marked as spam or not spam, and keep relearning as spammers change tricks.',
  },
  {
    icon: '♟',
    name: 'Chess engine',
    desc: 'Beats every human player alive.',
    ai: true,
    tag: 'AI · rules, and often learning too',
    tone: 'rules',
    why: 'Classic engines search millions of moves ahead using scoring rules written by experts. Newer ones also learn by playing millions of games against themselves.',
  },
]

export default function IsItAI() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({})
  const answered = Object.keys(answers).length
  const correct = items.filter((it, i) => answers[i] === it.ai).length

  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Game</span>
        <span>Is it AI?</span>
        <span className="wai-demo-score">
          {answered}/{items.length} answered{answered === items.length && ` · ${correct} match the usual answer`}
        </span>
      </div>
      <div className="wai-isai-grid">
        {items.map((it, i) => {
          const a = answers[i]
          const done = a !== undefined
          return (
            <div key={it.name} className={`wai-isai-card ${done ? 'is-done' : ''}`}>
              <div className="wai-isai-top">
                <span className="wai-isai-icon" aria-hidden>
                  {it.icon}
                </span>
                <div>
                  <strong>{it.name}</strong>
                  <p>{it.desc}</p>
                </div>
              </div>
              {!done ? (
                <div className="wai-isai-btns">
                  <button className="wai-btn" onClick={() => setAnswers((s) => ({ ...s, [i]: true }))}>
                    It’s AI
                  </button>
                  <button className="wai-btn" onClick={() => setAnswers((s) => ({ ...s, [i]: false }))}>
                    Not AI
                  </button>
                </div>
              ) : (
                <div className="wai-isai-reveal" aria-live="polite">
                  <span className={`wai-pill wai-pill-${it.tone}`}>{it.tag}</span>
                  <span className="wai-isai-you">
                    {a === it.ai ? '✓ Same as most people' : it.tone === 'edge' ? '≈ Fair, it’s debatable' : '✗ Most would disagree'}
                  </span>
                  <p>{it.why}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
      {answered === items.length && (
        <div className="wai-demo-foot">
          <span className="wai-muted">
            Notice the two kinds of AI: some was <strong>written by hand</strong>, some was{' '}
            <strong>learned from data</strong>. The learned kind is machine learning.
          </span>
          <button className="wai-btn wai-btn-ghost" onClick={() => setAnswers({})}>
            Reset
          </button>
        </div>
      )}
    </div>
  )
}
