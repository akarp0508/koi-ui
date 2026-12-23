import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { beforeEach, expect, test } from 'vitest'
import { cleanThemeFiles, themeFilesCss, useThemeFiles, type ThemeFile } from './themeFiles'
import { applyTheme } from './useTheme'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const forest: ThemeFile = { name: 'forest', base: 'dark', tokens: { '--bg': '#0f1a14', '--accent': '#5fd38d' } }

beforeEach(() => {
  localStorage.clear()
  document.getElementById('koi-ui-theme-files')?.remove()
  delete document.documentElement.dataset.theme
  delete document.documentElement.dataset.base
})

test('only colour tokens with valid colours and plain names are kept', () => {
  const files = cleanThemeFiles([
    { name: 'forest', tokens: { '--bg': '#0f1a14', '--space-1': '9rem', '--accent': 'red; } body { display: none', '--text': 'rgb(1, 2, 3)' } },
    { name: 'Bad Name', tokens: { '--bg': '#000' } },
    { name: 'system', tokens: { '--bg': '#000' } },
  ])
  expect(files).toEqual([{ name: 'forest', base: 'light', tokens: { '--bg': '#0f1a14', '--text': 'rgb(1, 2, 3)' } }])
})

test('a new theme gets its colour scheme; an override of a built-in one only its colours', () => {
  const css = themeFilesCss([forest, { name: 'dark', tokens: { '--accent': '#ff8800' } }], ['light', 'dark', 'ocean'])
  expect(css).toBe(
    ":root[data-theme='forest'] {\n  color-scheme: dark;\n  --bg: #0f1a14;\n  --accent: #5fd38d;\n}\n" +
      ":root[data-theme='dark'] {\n  --accent: #ff8800;\n}",
  )
})

function Probe({ files, seen }: { files: ThemeFile[] | undefined; seen: (value: ReturnType<typeof useThemeFiles>) => void }) {
  seen(useThemeFiles(files))
  return null
}

function renderProbe(files: ThemeFile[] | undefined) {
  let value: ReturnType<typeof useThemeFiles> | undefined
  const host = document.createElement('div')
  const root = createRoot(host)
  act(() => root.render(<Probe files={files} seen={(seen) => (value = seen)} />))
  return { value: () => value!, unmount: () => act(() => root.unmount()) }
}

test('useThemeFiles adds the CSS and gives the new names and bases', () => {
  const probe = renderProbe([forest, { name: 'ocean', tokens: { '--accent': '#00ffff' } }])
  expect(probe.value()).toEqual({ names: ['forest'], bases: { forest: 'dark' } })
  expect(document.getElementById('koi-ui-theme-files')?.textContent).toContain(":root[data-theme='forest']")
  probe.unmount()
})

test('before the files are read, the ones used last time apply', () => {
  renderProbe([forest]).unmount()
  document.getElementById('koi-ui-theme-files')?.remove()
  const probe = renderProbe(undefined)
  expect(probe.value().names).toEqual(['forest'])
  expect(document.getElementById('koi-ui-theme-files')?.textContent).toContain('#5fd38d')
  probe.unmount()
})

test('a theme from a file sets its base on <html>; a built-in one clears it', () => {
  applyTheme('forest', 'dark')
  expect(document.documentElement.dataset).toMatchObject({ theme: 'forest', base: 'dark' })
  applyTheme('ocean')
  expect(document.documentElement.dataset.base).toBeUndefined()
})
