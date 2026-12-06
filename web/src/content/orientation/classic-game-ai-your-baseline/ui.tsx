// Small building blocks used only by the "Classic game AI" lesson (classes prefixed cga-).
import { useState, type ReactNode } from 'react'
import { slugify } from '../../../lib/course'

export function Section({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  return (
    <section id={slugify(title)} className="lesson-section cga-section">
      <p className="cga-kicker">{kicker}</p>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function Callout({ kind, title, children }: { kind: 'analogy' | 'npc' | 'key' | 'warn'; title?: string; children: ReactNode }) {
  const label = { analogy: 'Everyday analogy', npc: 'In your game', key: 'Key idea', warn: 'Where it breaks' }[kind]
  const icon = { analogy: '💡', npc: '🎮', key: '🔑', warn: '⚠️' }[kind]
  return (
    <aside className={`cga-callout cga-callout-${kind}`}>
      <span className="cga-callout-icon" aria-hidden>
        {icon}
      </span>
      <div>
        <p className="cga-callout-label">{title ?? label}</p>
        {children}
      </div>
    </aside>
  )
}

export function Demo({ tag = 'Try it', title, right, children }: { tag?: string; title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <div className="cga-demo">
      <div className="cga-demo-head">
        <span className="cga-demo-tag">{tag}</span>
        <span>{title}</span>
        {right && <span className="cga-demo-right">{right}</span>}
      </div>
      {children}
    </div>
  )
}

// A YouTube video that loads only when clicked (privacy-enhanced youtube-nocookie domain).
export function Video({ id, title, channel, why }: { id: string; title: string; channel: string; why: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="cga-video">
      <div className="cga-video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className="cga-video-poster" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="cga-video-play" aria-hidden>
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <span className="cga-video-tag">Watch</span>
        <strong>{title}</strong>
        <span className="cga-muted"> · {channel}</span>
        <p>{why}</p>
      </figcaption>
    </figure>
  )
}
