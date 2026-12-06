import { Link, useParams } from 'react-router-dom'
import { researchQuestions, sketchNames } from '../data/curriculum'
import {
  getModule,
  getPart,
  modulePath,
  neighborsOfModule,
  topicKey,
  topicPath,
} from '../lib/course'
import { hasLesson } from '../content/registry'
import { useProgress } from '../hooks/useProgress'
import { topicSlug } from '../lib/course'
import CourseLayout from '../components/CourseLayout'
import Breadcrumbs from '../components/Breadcrumbs'
import PrevNext from '../components/PrevNext'
import NotFound from './NotFound'

export default function ModulePage() {
  const { moduleId } = useParams()
  const module = getModule(moduleId)
  const { isDone, count } = useProgress()
  if (!module) return <NotFound />

  const { part, number: partNumber } = getPart(module)
  const { prev, next } = neighborsOfModule(module)
  const keys = module.topics.map((t) => topicKey(module, t))
  const done = count(keys)
  const firstOpen = module.topics.find((t) => !isDone(topicKey(module, t))) ?? module.topics[0]

  return (
    <CourseLayout module={module}>
      <Breadcrumbs
        items={[
          { label: 'Roadmap', to: '/' },
          { label: `Part ${partNumber}: ${part.title}`, to: `/#${part.id}` },
          { label: `Module ${module.number}` },
        ]}
      />

      <header className="page-head">
        <p className="eyebrow">
          Module {module.number} · {module.level}
        </p>
        <h1>{module.title}</h1>
        <p className="subtitle">{module.summary}</p>

        <div className="module-actions">
          <Link to={topicPath(module, firstOpen)} className="button button-primary">
            {done === 0 ? 'Start module' : done === keys.length ? 'Review module' : 'Continue'}
          </Link>
          <span className="module-progress">
            <span className="progress-bar">
              <span style={{ width: `${(done / keys.length) * 100}%` }} />
            </span>
            {done} of {keys.length} topics complete
          </span>
        </div>
      </header>

      <p className="npc-angle">
        <strong>For your NPCs:</strong> {module.npcAngle}
      </p>

      {(module.rqs.length > 0 || module.sketches.length > 0) && (
        <div className="links">
          {module.rqs.map((q) => (
            <span key={q} className="tag tag-rq" title={researchQuestions.find((r) => r.id === q)?.question}>
              {q}: {researchQuestions.find((r) => r.id === q)?.question}
            </span>
          ))}
          {module.sketches.map((s) => (
            <span key={s} className="tag tag-sketch">
              {s}: {sketchNames[s]}
            </span>
          ))}
        </div>
      )}

      <section className="topic-list-section">
        <h2>Topics</h2>
        <ol className="topic-list">
          {module.topics.map((t, i) => {
            const key = topicKey(module, t)
            return (
              <li key={t.title}>
                <Link to={topicPath(module, t)} className={`topic-row ${isDone(key) ? 'is-done' : ''}`}>
                  <span className="topic-index">{isDone(key) ? '✓' : i + 1}</span>
                  <span className="topic-body">
                    <span className="topic-title">{t.title}</span>
                    <span className="topic-subs">{t.subtopics.join(' · ')}</span>
                  </span>
                  <span className="topic-status">
                    {hasLesson(module.id, topicSlug(t)) ? 'Ready' : 'Coming soon'}
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="project-box">
        <p className="project-label">Hands-on project</p>
        <p>{module.project}</p>
      </section>

      <PrevNext
        prev={prev && { to: modulePath(prev), label: prev.title, caption: `Module ${prev.number}` }}
        next={next && { to: modulePath(next), label: next.title, caption: `Module ${next.number}` }}
      />
    </CourseLayout>
  )
}
