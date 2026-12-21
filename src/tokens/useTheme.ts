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

/** Saves the choice and sets data-theme on <html>. 'system' removes both, so the OS setting applies. */
export function applyTheme(theme: Theme) {
  if (theme === 'system') {
    localStorage.removeItem(KEY)
    delete document.documentElement.dataset.theme
  } else {
    localStorage.setItem(KEY, theme)
    document.documentElement.dataset.theme = theme
  }
}

/**
 * Current theme, `setTheme(name)`, and `themes`: every name that can be chosen.
 * An app passes the names of its own themes as `extraThemes` (their CSS is the app's to load).
 */
export function useTheme(extraThemes: string[] = []) {
  const themes = [...BASIC_THEMES, ...THEMES, ...extraThemes]
  const [theme, setTheme] = useState(() => readStoredTheme(themes))

  useEffect(() => applyTheme(theme), [theme])

  return { theme, setTheme, themes }
}
