// Lesson content lives in this folder, one file per topic:
//
//   src/content/<module-id>/<topic-slug>.tsx   (default export: a React component)
//
// Example: src/content/python/numpy.tsx shows up at /modules/python/numpy.
// Files are found automatically and loaded only when their page is opened.
// A topic without a file shows a placeholder.
import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

const files = import.meta.glob<{ default: ComponentType }>('./*/*.tsx')

const cache = new Map<string, LazyExoticComponent<ComponentType>>()

export function getLesson(moduleId: string, topicSlug: string) {
  const key = `${moduleId}/${topicSlug}`
  const loader = files[`./${key}.tsx`]
  if (!loader) return undefined
  if (!cache.has(key)) cache.set(key, lazy(loader))
  return cache.get(key)
}

export function hasLesson(moduleId: string, topicSlug: string) {
  return `./${moduleId}/${topicSlug}.tsx` in files
}
