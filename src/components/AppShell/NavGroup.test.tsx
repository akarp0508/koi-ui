import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { NavGroup } from './NavGroup'
import { NavItem } from './NavItem'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function render(element: React.ReactNode) {
  const host = document.createElement('div')
  document.body.append(host)
  act(() => createRoot(host).render(element))
  return host
}

const press = (element: Element, key: string, altKey = true) =>
  act(() => void element.dispatchEvent(new KeyboardEvent('keydown', { key, altKey, bubbles: true })))

test('a plain NavGroup has no grips', () => {
  const host = render(<NavGroup title="Boards"><NavItem id="a" href="#a">A</NavItem></NavGroup>)
  expect(host.querySelector('.koi-nav-grip')).toBeNull()
})

test('with onMove, items with an id get a grip, and Alt+Up / Alt+Down move them one place', () => {
  const onMove = vi.fn()
  const host = render(
    <NavGroup title="Boards" onMove={onMove}>
      <NavItem id="a" href="#a">A</NavItem>
      <NavItem id="b" href="#b">B</NavItem>
      <NavItem href="#new">+ New</NavItem>
    </NavGroup>,
  )
  // Grips for the pointer, hidden from screen readers (they use Alt+arrows)
  expect([...host.querySelectorAll('.koi-nav-grip')].map((grip) => grip.getAttribute('aria-hidden'))).toEqual(['true', 'true'])
  // The item without an id stays last, outside the sortable ones
  expect(host.querySelector('.koi-nav-dock')?.textContent).not.toContain('+ New')

  const [a, b] = host.querySelectorAll('a')
  press(a, 'ArrowDown')
  expect(onMove).toHaveBeenLastCalledWith('a', 1)
  press(b, 'ArrowUp')
  expect(onMove).toHaveBeenLastCalledWith('b', 0)
  press(a, 'ArrowUp') // already first
  press(b, 'ArrowDown', false) // no Alt
  expect(onMove).toHaveBeenCalledTimes(2)
})
