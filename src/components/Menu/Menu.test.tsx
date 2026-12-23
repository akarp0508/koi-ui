import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeAll, expect, test, vi } from 'vitest'
import { Menu, MenuItem } from './Menu'

// jsdom has no popover: a small stand-in for showing, hiding and the button's popovertarget.
beforeAll(() => {
  const setOpen = (element: HTMLElement, open: boolean) => {
    if (element.dataset.open === String(open)) return
    element.dataset.open = String(open)
    element.dispatchEvent(Object.assign(new Event('toggle'), { newState: open ? 'open' : 'closed' }))
  }
  HTMLElement.prototype.showPopover = function () { setOpen(this, true) }
  HTMLElement.prototype.hidePopover = function () { setOpen(this, false) }
  document.addEventListener('click', (event) => {
    const target = (event.target as HTMLElement).closest('[popovertarget]')?.getAttribute('popovertarget')
    const list = target && document.getElementById(target)
    if (list) setOpen(list, list.dataset.open !== 'true')
  })
})
;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let root: Root | undefined
afterEach(() => {
  act(() => root?.unmount())
  document.body.innerHTML = ''
})

const click = (element: Element) => act(() => (element as HTMLElement).click())
const key = (element: Element, name: string) => act(() => void element.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true })))
const button = () => document.querySelector<HTMLElement>('[aria-label="Board options"][aria-haspopup]')!
const item = (name: string) => [...document.querySelectorAll('[role="menuitem"]')].find((element) => element.textContent === name)!

function setup() {
  const rename = vi.fn()
  const remove = vi.fn()
  const host = document.body.appendChild(document.createElement('div'))
  root = createRoot(host)
  act(() => root!.render(
    <Menu label="Board options">
      <MenuItem onSelect={rename}>Rename</MenuItem>
      <MenuItem danger onSelect={remove}>Delete board</MenuItem>
    </Menu>,
  ))
  const list = document.querySelector<HTMLElement>('[role="menu"]')!
  return { rename, remove, list, isOpen: () => list.dataset.open === 'true' }
}

test('the button opens the list with the focus on the first item; choosing one closes it', () => {
  const { rename, isOpen } = setup()
  click(button())
  expect(isOpen()).toBe(true)
  expect(document.activeElement?.textContent).toBe('Rename')
  click(item('Rename'))
  expect(rename).toHaveBeenCalledOnce()
  expect(isOpen()).toBe(false)
})

test('the arrow keys move between the items, round the ends', () => {
  const { list } = setup()
  click(button())
  key(list, 'ArrowDown')
  expect(document.activeElement?.textContent).toBe('Delete board')
  key(list, 'ArrowDown')
  expect(document.activeElement?.textContent).toBe('Rename')
  key(list, 'ArrowUp')
  expect(document.activeElement?.textContent).toBe('Delete board')
})

test('a danger item has the danger look', () => {
  setup()
  expect(item('Delete board').className).toContain('koi-menu-item-danger')
})

test('near the right and bottom edges the list moves left and up to fit', () => {
  const { list } = setup()
  vi.spyOn(button(), 'getBoundingClientRect').mockReturnValue({ left: innerWidth - 30, right: innerWidth - 10, top: innerHeight - 30, bottom: innerHeight - 10 } as DOMRect)
  vi.spyOn(list, 'getBoundingClientRect').mockReturnValue({ width: 160, height: 80 } as DOMRect)
  click(button())
  expect(list.style.left).toBe(`${innerWidth - 10 - 160}px`)
  expect(list.style.top).toBe(`${innerHeight - 30 - 4 - 80}px`)
})
