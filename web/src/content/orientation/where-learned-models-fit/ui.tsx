// Small building blocks used only by the "Where learned models fit" lesson (classes prefixed wlf-).
import { useState, type ReactNode } from 'react'
import { slugify } from '../../../lib/course'

export function Section({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  return (
    <section id={slugify(title)} className="lesson-section wlf-section">
      <p className="wlf-kicker">{kicker}</p>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function Callout({ kind, title, children }: { kind: 'analogy' | 'npc' | 'key' | 'warn'; title?: string; children: ReactNode }) {
  const label = { analogy: 'Everyday analogy', npc: 'In your game', key: 'Key idea', warn: 'Watch out' }[kind]
  const icon = { analogy: '💡', npc: '🎮', key: '🔑', warn: '⚠️' }[kind]
  return (
    <aside className={`wlf-callout wlf-callout-${kind}`}>
      <span className="wlf-callout-icon" aria-hidden>
        {icon}
      </span>
      <div>
        <p className="wlf-callout-label">{title ?? label}</p>
        {children}
      </div>
    </aside>
  )
}

export function Demo({ tag = 'Try it', title, right, children }: { tag?: string; title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <div className="wlf-demo">
      <div className="wlf-demo-head">
        <span className="wlf-demo-tag">{tag}</span>
        <span>{title}</span>
        {right && <span className="wlf-demo-right">{right}</span>}
      </div>
      {children}
    </div>
  )
}

// A YouTube video that loads only when clicked (privacy-enhanced youtube-nocookie domain).
export function Video({ id, title, channel, why }: { id: string; title: string; channel: string; why: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="wlf-video">
      <div className="wlf-video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className="wlf-video-poster" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="wlf-video-play" aria-hidden>
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <span className="wlf-video-tag">Watch</span>
        <strong>{title}</strong>
        <span className="wlf-muted"> · {channel}</span>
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
    <div className="wlf-quiz">
      {questions.map((q, i) => {
        const a = picked[i]
        return (
          <fieldset key={i} className="wlf-quiz-q" disabled={a !== undefined}>
            <legend>
              <span className="wlf-quiz-n">{i + 1}</span> {q.q}
            </legend>
            <div className="wlf-quiz-opts">
              {q.options.map((o, j) => (
                <button
                  key={o}
                  className={`wlf-quiz-opt ${a !== undefined && j === q.answer ? 'is-right' : ''} ${a === j && j !== q.answer ? 'is-wrong' : ''}`}
                  onClick={() => setPicked((s) => ({ ...s, [i]: j }))}
                >
                  {o}
                </button>
              ))}
            </div>
            {a !== undefined && (
              <p className="wlf-quiz-why" aria-live="polite">
                {a === q.answer ? '✓ Correct. ' : '✗ Not quite. '}
                {q.why}
              </p>
            )}
          </fieldset>
        )
      })}
      <div className="wlf-quiz-score" aria-live="polite">
        {done < questions.length ? (
          <span className="wlf-muted">
            {done} of {questions.length} answered
          </span>
        ) : (
          <>
            <span className="wlf-big">
              {score}/{questions.length}
            </span>
            <span>
              {score === questions.length
                ? perfect
                : score >= questions.length - 2
                  ? 'Solid. Revisit the sections you missed, then move on.'
                  : 'Worth another pass through the demos before moving on.'}
            </span>
            <button className="wlf-btn wlf-btn-ghost" onClick={() => setPicked({})}>
              Try again
            </button>
          </>
        )}
      </div>
    </div>
  )
}
