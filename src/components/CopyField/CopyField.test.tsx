import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { CopyField } from './CopyField'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function render() {
  const host = document.createElement('div')
  document.body.append(host)
  act(() => createRoot(host).render(<CopyField label="Token" value="abc123" />))
  return host
}

test('shows the value read-only and copies it, then says Copied', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  const host = render()
  const input = host.querySelector('input')!
  expect(input.value).toBe('abc123')
  expect(input.readOnly).toBe(true)
  const button = host.querySelector('button')!
  await act(async () => button.click())
  expect(writeText).toHaveBeenCalledWith('abc123')
  expect(button.textContent).toBe('Copied')
})

test('stays on Copy when the clipboard refuses', async () => {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockRejectedValue(new Error('no')) }, configurable: true })
  const host = render()
  const button = host.querySelector('button')!
  await act(async () => button.click())
  expect(button.textContent).toBe('Copy')
})
