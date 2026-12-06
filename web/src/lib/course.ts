// Navigation helpers derived from the curriculum data.
import { allModules, parts, type Module, type Part, type Topic } from '../data/curriculum'

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’'"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const topicSlug = (topic: Topic) => slugify(topic.title)

export const modulePath = (m: Module) => `/modules/${m.id}`
export const topicPath = (m: Module, t: Topic) => `/modules/${m.id}/${topicSlug(t)}`
export const topicKey = (m: Module, t: Topic) => `${m.id}/${topicSlug(t)}`

export type TopicRef = {
  module: Module
  topic: Topic
  /** 1-based position inside its module. */
  index: number
}

/** Every topic in course order, used for previous/next links across modules. */
export const allTopics: TopicRef[] = allModules.flatMap((module) =>
  module.topics.map((topic, i) => ({ module, topic, index: i + 1 })),
)

export function getModule(id: string | undefined): Module | undefined {
  return allModules.find((m) => m.id === id)
}

export function getPart(module: Module): { part: Part; number: number } {
  const i = parts.findIndex((p) => p.modules.includes(module))
  return { part: parts[i], number: i + 1 }
}

export function getTopic(module: Module, slug: string | undefined): Topic | undefined {
  return module.topics.find((t) => topicSlug(t) === slug)
}

export function neighborsOfModule(module: Module) {
  const i = allModules.indexOf(module)
  return { prev: allModules[i - 1], next: allModules[i + 1] }
}

export function neighborsOfTopic(module: Module, topic: Topic) {
  const i = allTopics.findIndex((r) => r.module === module && r.topic === topic)
  return { prev: allTopics[i - 1], next: allTopics[i + 1] }
}
