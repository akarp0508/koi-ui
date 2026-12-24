import { act, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, expect, test, vi } from 'vitest'
import { Tabs, type Tab } from './Tabs'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let root: Root | undefined
afterEach(() => {
  act(() => root?.unmount())
  document.body.innerHTML = ''
})

const tabs: Tab[] = [
  { id: 'app', label: 'Koifolio', content: <p>Base currency</p> },
  { id: 'general', label: 'General', content: <p>Theme</p> },
  { id: 'ai', label: 'AI', content: <p>Agents</p> },
]

function render(node: React.ReactNode) {
  root = createRoot(document.body.appendChild(document.createElement('div')))
  act(() => root!.render(node))
}

const tab = (name: string) => [...document.querySelectorAll<HTMLElement>('[role="tab"]')].find((element) => element.textContent === name)!
const panel = () => document.querySelector('[role="tabpanel"]')!
const key = (name: string) => act(() => void document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true })))

test('shows the first tab, and a click chooses another', () => {
  render(<Tabs label="Settings" tabs={tabs} />)
  expect(document.querySelector('[role="tablist"]')!.getAttribute('aria-label')).toBe('Settings')
  expect(tab('Koifolio').getAttribute('aria-selected')).toBe('true')
  expect(panel().textContent).toBe('Base currency')
  expect(panel().getAttribute('aria-labelledby')).toBe(tab('Koifolio').id)

  act(() => tab('General').click())
  expect(tab('General').getAttribute('aria-selected')).toBe('true')
  expect(tab('Koifolio').getAttribute('aria-selected')).toBe('false')
  expect(panel().textContent).toBe('Theme')
})

test('only the chosen tab is reached with Tab; the arrow keys, Home and End choose and move the focus, wrapping round', () => {
  render(<Tabs label="Settings" tabs={tabs} />)
  expect([...document.querySelectorAll('[role="tab"]')].map((element) => element.getAttribute('tabindex'))).toEqual(['0', '-1', '-1'])
  tab('Koifolio').focus()
  key('ArrowRight')
  expect(document.activeElement).toBe(tab('General'))
  expect(panel().textContent).toBe('Theme')
  key('End')
  expect(document.activeElement).toBe(tab('AI'))
  key('ArrowRight')
  expect(document.activeElement).toBe(tab('Koifolio'))
  key('ArrowLeft')
  expect(document.activeElement).toBe(tab('AI'))
  key('Home')
  expect(panel().textContent).toBe('Base currency')
})

test('value and onChange control it from outside', () => {
  const onChange = vi.fn()
  function Controlled() {
    const [value, setValue] = useState('ai')
    return <Tabs label="Settings" tabs={tabs} value={value} onChange={(id) => { onChange(id); setValue(id) }} />
  }
  render(<Controlled />)
  expect(panel().textContent).toBe('Agents')
  act(() => tab('General').click())
  expect(onChange).toHaveBeenCalledWith('general')
  expect(panel().textContent).toBe('Theme')
})

test('no tabs draws nothing', () => {
  render(<Tabs label="Settings" tabs={[]} />)
  expect(document.querySelector('.koi-tabs')).toBeNull()
})
