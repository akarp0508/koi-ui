import { useEffect, useState } from 'react'
import { THEMES } from '../themes'

/** 'system' follows the OS; the rest are names that match a `data-theme` block in CSS. */
export type Theme = string

const KEY = 'koi-ui.theme'
const BASIC_THEMES = ['system', 'light', 'dark']

/** The saved choice, or 'system' when nothing (or a theme that is no longer available) is saved. */
export function readStoredTheme(available: string[]): Theme {
  const value = localStorage.getItem(KEY)
  return value && value !== 'system' && available.includes(value) ? value : 'system'
}

/**
 * Saves the choice and sets data-theme on <html>. 'system' removes both, so the OS setting applies.
 * `base` is set as data-base for a theme from a file (see useThemeFiles): its built-in colours underneath.
 */
export function applyTheme(theme: Theme, base?: 'light' | 'dark') {
  const root = document.documentElement
  if (base) root.dataset.base = base
  else delete root.dataset.base
  if (theme === 'system') {
    localStorage.removeItem(KEY)
    delete root.dataset.theme
  } else {
    localStorage.setItem(KEY, theme)
    root.dataset.theme = theme
  }
}

/**
 * Current theme, `setTheme(name)`, and `themes`: every name that can be chosen.
 * An app passes the names of its own themes as `extraThemes` (their CSS is the app's to load), and for
 * themes from files their `bases` (both from useThemeFiles).
 */
export function useTheme(extraThemes: string[] = [], bases: Record<string, 'light' | 'dark'> = {}) {
  const themes = [...BASIC_THEMES, ...THEMES, ...extraThemes]
  const [theme, setTheme] = useState(() => readStoredTheme(themes))
  const base = bases[theme]

  useEffect(() => applyTheme(theme, base), [theme, base])

  return { theme, setTheme, themes }
}
