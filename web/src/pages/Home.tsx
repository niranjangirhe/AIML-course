import { Link } from 'react-router-dom'
import { modulePath, topicKey, topicPath } from '../lib/course'
import { useProgress } from '../hooks/useProgress'
import {
  allModules,
  course,
  parts,
  researchQuestions,
  sketchNames,
  type Module,
} from '../data/curriculum'

const topicCount = allModules.reduce((n, m) => n + m.topics.length, 0)

function modulesFor(rq: string) {
  return allModules.filter((m) => m.rqs.includes(rq) && m.id !== 'capstone')
}

function ModuleCard({ module }: { module: Module }) {
  const { isDone, count } = useProgress()
  const done = count(module.topics.map((t) => topicKey(module, t)))
  return (
    <article className="module" id={module.id}>
      <header className="module-head">
        <span className="module-num">{String(module.number).padStart(2, '0')}</span>
        <div>
          <h3>
            <Link to={modulePath(module)} className="module-title-link">
              {module.title}
            </Link>
          </h3>
          <p className="module-summary">{module.summary}</p>
        </div>
        <div className="module-meta">
          <span className={`level level-${module.level.toLowerCase()}`}>{module.level}</span>
          {done > 0 && (
            <span className="badge">
              {done}/{module.topics.length} done
            </span>
          )}
        </div>
      </header>

      <p className="npc-angle">
        <strong>For your NPCs:</strong> {module.npcAngle}
      </p>

      {(module.rqs.length > 0 || module.sketches.length > 0) && (
        <div className="links">
          {module.rqs.map((q) => (
            <a key={q} href="#questions" className="tag tag-rq" title={researchQuestions.find((r) => r.id === q)?.question}>
              {q}
            </a>
          ))}
          {module.sketches.map((s) => (
            <span key={s} className="tag tag-sketch">
              {s}: {sketchNames[s]}
            </span>
          ))}
        </div>
      )}

      <div className="topics">
        {module.topics.map((topic) => (
          <section key={topic.title} className="topic">
            <h4>
              <Link to={topicPath(module, topic)}>
                {isDone(topicKey(module, topic)) && <span className="done-mark">✓ </span>}
                {topic.title}
              </Link>
            </h4>
            <ul>
              {topic.subtopics.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="project">
        <span className="project-label">Hands-on</span>
        {module.project}
      </p>

      <Link to={modulePath(module)} className="module-open">
        Open module {module.number} →
      </Link>
    </article>
  )
}

export default function Home() {
  return (
    <div className="layout">
      <aside className="toc" aria-label="Course contents">
        <p className="toc-title">Contents</p>
        <ol>
          <li>
            <a href="#goal" className="toc-part">
              The end goal
            </a>
          </li>
          {parts.map((part, i) => (
            <li key={part.id}>
              <a href={`#${part.id}`} className="toc-part">
                <span>Part {i + 1}</span> {part.title}
              </a>
              <ol>
                {part.modules.map((m) => (
                  <li key={m.id}>
                    <a href={`#${m.id}`}>
                      <span className="toc-num">{m.number}</span> {m.title}
                    </a>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </aside>

      <main className="content">
        <header className="hero">
          <p className="eyebrow">A hands-on course</p>
          <h1>{course.title}</h1>
          <p className="subtitle">{course.subtitle}</p>
          <dl className="stats">
            <div>
              <dt>Parts</dt>
              <dd>{parts.length}</dd>
            </div>
            <div>
              <dt>Modules</dt>
              <dd>{allModules.length}</dd>
            </div>
            <div>
              <dt>Topics</dt>
              <dd>{topicCount}</dd>
            </div>
            <div>
              <dt>Research questions</dt>
              <dd>{researchQuestions.length}</dd>
            </div>
          </dl>
        </header>

        <section id="goal" className="goal-section">
          <h2>The end goal</h2>
          <blockquote className="thesis">{course.thesis}</blockquote>
          <p className="gap">{course.gap}</p>
          <div className="metrics">
            {course.metrics.map((m) => (
              <div key={m.name} className="metric">
                <h4>{m.name}</h4>
                <p>{m.detail}</p>
              </div>
            ))}
          </div>

          <h3 id="questions" className="questions-title">
            Where each research question is prepared
          </h3>
          <ul className="questions">
            {researchQuestions.map((q) => (
              <li key={q.id}>
                <span className="tag tag-rq">{q.id}</span>
                <div>
                  <p className="question">{q.question}</p>
                  <p className="question-modules">
                    {modulesFor(q.id).map((m, i) => (
                      <span key={m.id}>
                        {i > 0 && ' · '}
                        <a href={`#${m.id}`}>
                          {m.number} {m.title}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="roadmap" aria-label="Roadmap at a glance">
          <h2>Roadmap at a glance</h2>
          <ol className="path">
            {parts.map((part, i) => (
              <li key={part.id}>
                <a href={`#${part.id}`}>
                  <span className="path-step">Part {i + 1}</span>
                  <span className="path-title">{part.title}</span>
                  <span className="path-modules">
                    Modules {part.modules[0].number}–{part.modules[part.modules.length - 1].number}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {parts.map((part, i) => (
          <section key={part.id} id={part.id} className="part">
            <header className="part-head">
              <p className="eyebrow">Part {i + 1}</p>
              <h2>{part.title}</h2>
              <p>{part.tagline}</p>
            </header>
            {part.modules.map((m) => (
              <ModuleCard key={m.id} module={m} />
            ))}
          </section>
        ))}

        <footer className="footer">Lessons are added module by module. Topics marked “Coming soon” have an outline only.</footer>
      </main>
    </div>
  )
}
