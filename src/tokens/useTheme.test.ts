import { beforeEach, expect, test } from 'vitest'
import { applyTheme, readStoredTheme } from './useTheme'

const AVAILABLE = ['system', 'light', 'dark', 'ocean']

beforeEach(() => {
  localStorage.clear()
  delete document.documentElement.dataset.theme
})

test('nothing saved means system', () => {
  expect(readStoredTheme(AVAILABLE)).toBe('system')
})

test('an unknown saved value means system', () => {
  localStorage.setItem('koi-ui.theme', 'purple')
  expect(readStoredTheme(AVAILABLE)).toBe('system')
})

test('dark is saved and set on <html>', () => {
  applyTheme('dark')
  expect(readStoredTheme(AVAILABLE)).toBe('dark')
  expect(document.documentElement.dataset.theme).toBe('dark')
})

test('system clears the saved choice and data-theme', () => {
  applyTheme('light')
  applyTheme('system')
  expect(readStoredTheme(AVAILABLE)).toBe('system')
  expect(document.documentElement.dataset.theme).toBeUndefined()
})

test('a custom theme is kept when it is available', () => {
  applyTheme('ocean')
  expect(readStoredTheme(AVAILABLE)).toBe('ocean')
})

test('a saved theme that is no longer available means system', () => {
  applyTheme('ocean')
  expect(readStoredTheme(['system', 'light', 'dark'])).toBe('system')
})
