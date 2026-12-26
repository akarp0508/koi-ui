import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'
import { Button } from './Button'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

test('a button with an icon keeps its label (for screen readers) next to the hidden-from-them icon', () => {
  const host = document.createElement('div')
  act(() => createRoot(host).render(<Button icon="+">Add transaction</Button>))
  const button = host.querySelector('button')!
  expect(button.classList.contains('koi-button-with-icon')).toBe(true)
  expect(button.querySelector('.koi-button-glyph')?.getAttribute('aria-hidden')).toBe('true')
  expect(button.classList.contains('koi-button-icon')).toBe(false) // the icon-only variant's class, which turns text grey
  expect(button.querySelector('.koi-button-label')?.textContent).toBe('Add transaction')
})
