// Tracks completed topics in localStorage, shared across components.
import { useSyncExternalStore } from 'react'

const KEY = 'aiml-course-progress-v1'
const listeners = new Set<() => void>()

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

let snapshot = read()

function write(next: string[]) {
  snapshot = next
  localStorage.setItem(KEY, JSON.stringify(next))
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      snapshot = read()
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function useProgress() {
  const done = useSyncExternalStore(subscribe, () => snapshot)
  const set = new Set(done)
  return {
    isDone: (key: string) => set.has(key),
    toggle: (key: string) => write(set.has(key) ? done.filter((k) => k !== key) : [...done, key]),
    count: (keys: string[]) => keys.filter((k) => set.has(k)).length,
  }
}
