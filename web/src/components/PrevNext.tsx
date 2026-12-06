import { Link } from 'react-router-dom'

type Target = { to: string; label: string; caption: string }

export default function PrevNext({ prev, next }: { prev?: Target; next?: Target }) {
  return (
    <nav className="prev-next" aria-label="Previous and next">
      {prev ? (
        <Link to={prev.to} className="pn pn-prev">
          <span className="pn-caption">← {prev.caption}</span>
          <span className="pn-label">{prev.label}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={next.to} className="pn pn-next">
          <span className="pn-caption">{next.caption} →</span>
          <span className="pn-label">{next.label}</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}
