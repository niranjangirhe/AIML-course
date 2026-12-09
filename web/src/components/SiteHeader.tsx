import { Link, NavLink } from 'react-router-dom'
import { course } from '../data/curriculum'
import { allTopics, topicKey } from '../lib/course'
import { useProgress } from '../hooks/useProgress'
import ThemeToggle from './ThemeToggle'

export default function SiteHeader() {
  const { count } = useProgress()
  const done = count(allTopics.map((r) => topicKey(r.module, r.topic)))
  const pct = Math.round((done / allTopics.length) * 100)

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">◆</span>
          {course.title}
        </Link>
        <nav className="site-nav">
          <NavLink to="/" end>
            Roadmap
          </NavLink>
          <span className="progress-pill" title={`${done} of ${allTopics.length} topics complete`}>
            <span className="progress-bar">
              <span style={{ width: `${pct}%` }} />
            </span>
            {pct}%
          </span>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
