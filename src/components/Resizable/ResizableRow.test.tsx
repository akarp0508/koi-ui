import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { ResizableRow } from './ResizableRow'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function render(element: React.ReactNode) {
  const host = document.createElement('div')
  document.body.append(host)
  act(() => createRoot(host).render(element))
  return host
}

const press = (element: Element, key: string) => act(() => { element.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })) })

test('two blocks get the split and the height, and the arrow keys move the bars within the limits', () => {
  const onSplitChange = vi.fn()
  const onHeightChange = vi.fn()
  const host = render(
    <ResizableRow label="Chart" split={0.79} height={300} onSplitChange={onSplitChange} onHeightChange={onHeightChange} minHeight={290}>
      <p>chart</p>
      <p>bars</p>
    </ResizableRow>,
  )
  const row = host.querySelector<HTMLElement>('.koi-resizable-row')!
  expect(row.style.height).toBe('300px')
  expect(row.style.getPropertyValue('--koi-resizable-split')).toBe('0.79')

  const [splitBar, heightBar] = host.querySelectorAll('[role="separator"]')
  expect(splitBar.getAttribute('aria-label')).toBe('Chart: split')
  press(splitBar, 'ArrowRight')
  expect(onSplitChange).toHaveBeenLastCalledWith(0.8) // no further than 80%
  press(heightBar, 'ArrowUp')
  expect(onHeightChange).toHaveBeenLastCalledWith(290) // no lower than minHeight
  act(() => { heightBar.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })) })
  expect(onHeightChange).toHaveBeenLastCalledWith(undefined) // a double-click resets
})

test('one block has no split bar', () => {
  const host = render(<ResizableRow label="Holdings"><p>table</p></ResizableRow>)
  expect(host.querySelectorAll('[role="separator"]')).toHaveLength(1)
  expect(host.querySelector<HTMLElement>('.koi-resizable-row')!.style.height).toBe('')
})
