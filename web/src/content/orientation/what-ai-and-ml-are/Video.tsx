import { useState } from 'react'

// A YouTube video that loads only when clicked (privacy-enhanced youtube-nocookie domain).
export default function Video({ id, title, channel, why }: { id: string; title: string; channel: string; why: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="wai-video">
      <div className="wai-video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className="wai-video-poster" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="wai-video-play" aria-hidden>
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <span className="wai-video-tag">Watch</span>
        <strong>{title}</strong>
        <span className="wai-muted"> · {channel}</span>
        <p>{why}</p>
      </figcaption>
    </figure>
  )
}
