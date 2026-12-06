import { Suspense, createElement } from 'react'
import { useParams } from 'react-router-dom'
import {
  getModule,
  getPart,
  getTopic,
  modulePath,
  neighborsOfTopic,
  slugify,
  topicKey,
  topicPath,
  topicSlug,
} from '../lib/course'
import { getLesson } from '../content/registry'
import { useProgress } from '../hooks/useProgress'
import CourseLayout from '../components/CourseLayout'
import Breadcrumbs from '../components/Breadcrumbs'
import PrevNext from '../components/PrevNext'
import NotFound from './NotFound'

export default function TopicPage() {
  const { moduleId, topicId } = useParams()
  const module = getModule(moduleId)
  const topic = module && getTopic(module, topicId)
  const { isDone, toggle } = useProgress()
  if (!module || !topic) return <NotFound />

  const { number: partNumber, part } = getPart(module)
  const index = module.topics.indexOf(topic) + 1
  const key = topicKey(module, topic)
  const done = isDone(key)
  const { prev, next } = neighborsOfTopic(module, topic)
  const Lesson = getLesson(module.id, topicSlug(topic))

  const onThisPage = (
    <nav aria-label="On this page" className="on-this-page">
      <p className="toc-title">On this page</p>
      <ol>
        {topic.subtopics.map((s) => (
          <li key={s}>
            <a href={`#${slugify(s)}`}>{s}</a>
          </li>
        ))}
      </ol>
    </nav>
  )

  // Lessons give their sections the ids of the subtopics, so the outline works for both.
  return (
    <CourseLayout module={module} aside={onThisPage}>
      <Breadcrumbs
        items={[
          { label: 'Roadmap', to: '/' },
          { label: `Part ${partNumber}: ${part.title}`, to: `/#${part.id}` },
          { label: `Module ${module.number}: ${module.title}`, to: modulePath(module) },
          { label: topic.title },
        ]}
      />

      <header className="page-head">
        <p className="eyebrow">
          Module {module.number} · Topic {index} of {module.topics.length}
        </p>
        <h1>{topic.title}</h1>
      </header>

      <article className="lesson">
        {Lesson ? (
          <Suspense fallback={<p className="muted">Loading lesson…</p>}>
            {/* getLesson caches each lazy component, so its identity is stable across renders. */}
            {createElement(Lesson)}
          </Suspense>
        ) : (
          <>
            <div className="placeholder-note">
              This lesson hasn’t been written yet. Its sections are outlined below.
            </div>
            {topic.subtopics.map((s) => (
              <section key={s} id={slugify(s)} className="lesson-section">
                <h2>{s}</h2>
                <div className="placeholder-block">
                  <span>Lesson content coming soon</span>
                </div>
              </section>
            ))}
          </>
        )}
      </article>

      <div className="complete-row">
        <button
          type="button"
          className={`button ${done ? 'button-done' : 'button-primary'}`}
          onClick={() => toggle(key)}
          aria-pressed={done}
        >
          {done ? '✓ Completed' : 'Mark as complete'}
        </button>
      </div>

      <PrevNext
        prev={
          prev && {
            to: topicPath(prev.module, prev.topic),
            label: prev.topic.title,
            caption: prev.module === module ? 'Previous topic' : `Module ${prev.module.number}`,
          }
        }
        next={
          next
            ? {
                to: topicPath(next.module, next.topic),
                label: next.topic.title,
                caption: next.module === module ? 'Next topic' : `Module ${next.module.number}`,
              }
            : undefined
        }
      />
    </CourseLayout>
  )
}
