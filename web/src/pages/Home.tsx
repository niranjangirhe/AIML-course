import { allModules, course, parts, type Module } from '../data/curriculum'

const topicCount = allModules.reduce((n, m) => n + m.topics.length, 0)
const subtopicCount = allModules.reduce(
  (n, m) => n + m.topics.reduce((k, t) => k + t.subtopics.length, 0),
  0,
)

function ModuleCard({ module }: { module: Module }) {
  return (
    <article className="module" id={module.id}>
      <header className="module-head">
        <span className="module-num">{String(module.number).padStart(2, '0')}</span>
        <div>
          <h3>{module.title}</h3>
          <p className="module-summary">{module.summary}</p>
        </div>
        <span className="badge">Coming soon</span>
      </header>

      <p className="npc-angle">
        <strong>For your NPCs:</strong> {module.npcAngle}
      </p>

      <div className="topics">
        {module.topics.map((topic) => (
          <section key={topic.title} className="topic">
            <h4>{topic.title}</h4>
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
    </article>
  )
}

export default function Home() {
  return (
    <div className="layout">
      <aside className="toc" aria-label="Course contents">
        <p className="toc-title">Contents</p>
        <ol>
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
              <dt>Subtopics</dt>
              <dd>{subtopicCount}</dd>
            </div>
          </dl>
          <p className="goal">
            <strong>The goal.</strong> {course.goal}
          </p>
        </header>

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

        <footer className="footer">Lessons will be added module by module, in order.</footer>
      </main>
    </div>
  )
}
