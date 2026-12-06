import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { parts, type Module } from '../data/curriculum'
import { modulePath, topicKey, topicPath } from '../lib/course'
import { useProgress } from '../hooks/useProgress'

export default function CourseSidebar({ current }: { current: Module }) {
  const { isDone, count } = useProgress()
  const [open, setOpen] = useState<Set<string>>(() => new Set([current.id]))
  const [prevCurrent, setPrevCurrent] = useState(current.id)

  // Keep the current module expanded when navigating between modules.
  if (prevCurrent !== current.id) {
    setPrevCurrent(current.id)
    setOpen((s) => new Set(s).add(current.id))
  }

  const toggle = (id: string) =>
    setOpen((s) => {
      const next = new Set(s)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <aside className="course-sidebar" aria-label="Course navigation">
      <Link to="/" className="sidebar-back">
        ← Course roadmap
      </Link>
      {parts.map((part, pi) => (
        <div key={part.id} className="sidebar-part">
          <p className="sidebar-part-title">
            <span>Part {pi + 1}</span> {part.title}
          </p>
          <ul>
            {part.modules.map((m) => {
              const keys = m.topics.map((t) => topicKey(m, t))
              const done = count(keys)
              const isOpen = open.has(m.id)
              return (
                <li key={m.id} className={m.id === current.id ? 'is-current' : undefined}>
                  <div className="sidebar-module">
                    <button
                      type="button"
                      className="sidebar-toggle"
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${m.title}`}
                      onClick={() => toggle(m.id)}
                    >
                      {isOpen ? '▾' : '▸'}
                    </button>
                    <NavLink to={modulePath(m)} end className="sidebar-module-link">
                      <span className="toc-num">{m.number}</span>
                      <span className="sidebar-module-title">{m.title}</span>
                      {done > 0 && (
                        <span className="sidebar-count">
                          {done}/{keys.length}
                        </span>
                      )}
                    </NavLink>
                  </div>
                  {isOpen && (
                    <ol className="sidebar-topics">
                      {m.topics.map((t, ti) => (
                        <li key={t.title}>
                          <NavLink to={topicPath(m, t)}>
                            <span className={`check ${isDone(topicKey(m, t)) ? 'is-done' : ''}`} aria-hidden="true">
                              {isDone(topicKey(m, t)) ? '✓' : ti + 1}
                            </span>
                            {t.title}
                          </NavLink>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </aside>
  )
}
