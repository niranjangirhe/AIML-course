// Light/dark theme, stored on <html data-theme>. The inline script in index.html
// sets it before first paint so there is no flash. Until the reader picks a theme,
// it follows the system setting (and keeps following it if that changes).
import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'aiml-theme'
const listeners = new Set<() => void>()
const media = window.matchMedia('(prefers-color-scheme: dark)')

function stored(): Theme | null {
  try {
    const t = localStorage.getItem(KEY)
    return t === 'light' || t === 'dark' ? t : null
  } catch {
    return null
  }
}

function current(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onSystem = () => {
    if (!stored()) apply(media.matches ? 'dark' : 'light')
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) apply(stored() ?? (media.matches ? 'dark' : 'light'))
  }
  media.addEventListener('change', onSystem)
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    media.removeEventListener('change', onSystem)
    window.removeEventListener('storage', onStorage)
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, current)
  return {
    theme,
    toggle: () => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(KEY, next)
      } catch {
        // Private mode etc.: the choice just won't persist.
      }
      apply(next)
    },
  }
}
