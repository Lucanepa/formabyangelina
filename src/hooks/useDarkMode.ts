import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

/**
 * Dark mode via a `.dark` class on <html>. Persists the choice and falls back
 * to the OS preference on first visit. Colours flip automatically through the
 * Warm Clay CSS variables — no per-component dark styling needed.
 */
const STORAGE_KEY = 'forma.theme'

function getInitial(): boolean {
  if (typeof window === 'undefined') return false
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'dark') return true
  if (stored === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function useDarkMode() {
  const [dark, setDark] = useState<boolean>(getInitial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  }, [dark])

  // Crossfade the theme switch when the browser supports View Transitions.
  const toggle = useCallback(() => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    const next = !dark
    const apply = () => {
      document.documentElement.classList.toggle('dark', next)
      setDark(next)
    }
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) apply()
    else doc.startViewTransition(() => flushSync(apply))
  }, [dark])

  return { dark, toggle }
}
