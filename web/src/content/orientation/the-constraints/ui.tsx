// Small building blocks used only by the "The constraints" lesson (classes prefixed cst-).
import { useState, type ReactNode } from 'react'
import { slugify } from '../../../lib/course'

export function Section({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  return (
    <section id={slugify(title)} className="lesson-section cst-section">
      <p className="cst-kicker">{kicker}</p>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function Callout({ kind, title, children }: { kind: 'analogy' | 'npc' | 'key' | 'warn'; title?: string; children: ReactNode }) {
  const label = { analogy: 'Everyday analogy', npc: 'In your game', key: 'Key idea', warn: 'Watch out' }[kind]
  const icon = { analogy: '💡', npc: '🎮', key: '🔑', warn: '⚠️' }[kind]
  return (
    <aside className={`cst-callout cst-callout-${kind}`}>
      <span className="cst-callout-icon" aria-hidden>
        {icon}
      </span>
      <div>
        <p className="cst-callout-label">{title ?? label}</p>
        {children}
      </div>
    </aside>
  )
}

export function Demo({ tag = 'Try it', title, right, children }: { tag?: string; title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <div className="cst-demo">
      <div className="cst-demo-head">
        <span className="cst-demo-tag">{tag}</span>
        <span>{title}</span>
        {right && <span className="cst-demo-right">{right}</span>}
      </div>
      {children}
    </div>
  )
}

// A YouTube video that loads only when clicked (privacy-enhanced youtube-nocookie domain).
export function Video({ id, title, channel, why }: { id: string; title: string; channel: string; why: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="cst-video">
      <div className="cst-video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className="cst-video-poster" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="cst-video-play" aria-hidden>
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <span className="cst-video-tag">Watch</span>
        <strong>{title}</strong>
        <span className="cst-muted"> · {channel}</span>
        <p>{why}</p>
      </figcaption>
    </figure>
  )
}

export function Quiz({ questions, perfect }: { questions: { q: string; options: string[]; answer: number; why: string }[]; perfect: string }) {
  const [picked, setPicked] = useState<Record<number, number>>({})
  const done = Object.keys(picked).length
  const score = questions.filter((q, i) => picked[i] === q.answer).length
  return (
    <div className="cst-quiz">
      {questions.map((q, i) => {
        const a = picked[i]
        return (
          <fieldset key={i} className="cst-quiz-q" disabled={a !== undefined}>
            <legend>
              <span className="cst-quiz-n">{i + 1}</span> {q.q}
            </legend>
            <div className="cst-quiz-opts">
              {q.options.map((o, j) => (
                <button
                  key={o}
                  className={`cst-quiz-opt ${a !== undefined && j === q.answer ? 'is-right' : ''} ${a === j && j !== q.answer ? 'is-wrong' : ''}`}
                  onClick={() => setPicked((s) => ({ ...s, [i]: j }))}
                >
                  {o}
                </button>
              ))}
            </div>
            {a !== undefined && (
              <p className="cst-quiz-why" aria-live="polite">
                {a === q.answer ? '✓ Correct. ' : '✗ Not quite. '}
                {q.why}
              </p>
            )}
          </fieldset>
        )
      })}
      <div className="cst-quiz-score" aria-live="polite">
        {done < questions.length ? (
          <span className="cst-muted">
            {done} of {questions.length} answered
          </span>
        ) : (
          <>
            <span className="cst-big">
              {score}/{questions.length}
            </span>
            <span>
              {score === questions.length
                ? perfect
                : score >= questions.length - 2
                  ? 'Solid. Revisit the sections you missed, then move on.'
                  : 'Worth another pass through the demos before moving on.'}
            </span>
            <button className="cst-btn cst-btn-ghost" onClick={() => setPicked({})}>
              Try again
            </button>
          </>
        )}
      </div>
    </div>
  )
}
