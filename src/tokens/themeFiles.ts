import { useEffect, useMemo } from 'react'
import { THEMES } from '../themes'

/** A theme described as data (e.g. a JSON file the app read): its name, its base and colour tokens. */
export type ThemeFile = {
  name: string
  /** The built-in theme that gives every colour left out, and whether native controls look light or dark. Default light. */
  base?: 'light' | 'dark'
  /** CSS variable name to colour, e.g. { '--accent': '#5fd38d' }. Only the colour tokens below are used. */
  tokens: Record<string, string>
}

/** The colour tokens a theme may set. Spacing, fonts and sizes stay the same in every theme. */
export const THEME_COLOR_TOKENS = [
  '--bg', '--surface', '--text', '--muted', '--border', '--accent', '--on-accent',
  '--danger', '--on-danger', '--warning', '--gain', '--loss', '--brand', '--brand-outline',
]

const NAME = /^[a-z0-9][a-z0-9-]*$/
const CACHE_KEY = 'koi-ui.theme-files'
const STYLE_ID = 'koi-ui-theme-files'
const BUILT_IN = ['light', 'dark', ...THEMES]

/** Whether `value` is a CSS colour (asks the browser; a simple check where it can't, as in tests). */
function isColour(value: string): boolean {
  if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function') return CSS.supports('color', value)
  return /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\([^;{}]*\)|[a-z]+)$/i.test(value.trim())
}

/** The files with only what may be used: valid names, the colour tokens, valid colours. */
export function cleanThemeFiles(files: ThemeFile[]): ThemeFile[] {
  return files
    .filter((file) => NAME.test(file.name) && file.name !== 'system')
    .map((file) => ({
      name: file.name,
      base: file.base === 'dark' ? 'dark' : 'light',
      tokens: Object.fromEntries(
        Object.entries(file.tokens).filter(([token, value]) => THEME_COLOR_TOKENS.includes(token) && typeof value === 'string' && isColour(value)),
      ),
    }))
}

/**
 * The CSS of the themes. A name of a theme that already exists (`builtIn`) overrides its colours; a new
 * name is a theme of its own on top of its base (the `data-base` attribute `applyTheme` sets).
 */
export function themeFilesCss(files: ThemeFile[], builtIn: string[]): string {
  return cleanThemeFiles(files)
    .map((file) => {
      const lines = Object.entries(file.tokens).map(([token, value]) => `  ${token}: ${value};`)
      if (!builtIn.includes(file.name)) lines.unshift(`  color-scheme: ${file.base};`)
      return `:root[data-theme='${file.name}'] {\n${lines.join('\n')}\n}`
    })
    .join('\n')
}

/** The last theme files used, so the app has its colours before it has read them again. */
function cachedThemeFiles(): ThemeFile[] {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) ?? '[]')
    return Array.isArray(cached) ? cached : []
  } catch {
    return []
  }
}

/**
 * Applies themes described as data and gives what `useTheme` needs: the names of the new themes and their
 * bases. `files` undefined means "not read yet": the files used last time apply until then.
 * `builtIn` names the themes that exist already (overridden, not added).
 */
export function useThemeFiles(files: ThemeFile[] | undefined, builtIn: string[] = BUILT_IN) {
  const used = useMemo(() => cleanThemeFiles(files ?? cachedThemeFiles()), [files])
  const css = themeFilesCss(used, builtIn)

  useEffect(() => {
    if (files) localStorage.setItem(CACHE_KEY, JSON.stringify(used))
    let style = document.getElementById(STYLE_ID)
    if (!style) {
      style = document.createElement('style')
      style.id = STYLE_ID
      document.head.append(style) // after koi-ui's own CSS, so its rules win
    }
    style.textContent = css
  }, [files, used, css])

  return useMemo(() => {
    const added = used.filter((file) => !builtIn.includes(file.name))
    return {
      names: added.map((file) => file.name),
      bases: Object.fromEntries(added.map((file) => [file.name, file.base ?? 'light'])) as Record<string, 'light' | 'dark'>,
    }
  }, [used, builtIn])
}
