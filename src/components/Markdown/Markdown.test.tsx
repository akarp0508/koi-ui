import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'
import { Markdown } from './Markdown'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function render(text: string) {
  const host = document.createElement('div')
  act(() => createRoot(host).render(<Markdown>{text}</Markdown>))
  return host
}

test('markdown becomes headings, lists, bold, tables and task lists', () => {
  const host = render('## Plan\n\n- buy below **200**\n- [x] dividend\n\n| a | b |\n|---|---|\n| 1 | 2 |')
  expect(host.querySelector('h2')?.textContent).toBe('Plan')
  expect(host.querySelector('li strong')?.textContent).toBe('200')
  expect(host.querySelector('input[type=checkbox]')).not.toBeNull()
  expect(host.querySelector('td')?.textContent).toBe('1')
})

test('links open outside the app, and raw HTML in the text stays text', () => {
  const host = render('[site](https://example.com)\n\n<script>alert(1)</script><b onclick="x()">hi</b>')
  expect(host.querySelector('a')?.getAttribute('target')).toBe('_blank')
  expect(host.querySelector('script, b')).toBeNull()
})
