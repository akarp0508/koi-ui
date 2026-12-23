import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { beforeAll, expect, test, vi } from 'vitest'
import { ConfirmDialog } from './ConfirmDialog'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

// jsdom has no showModal/close for <dialog>.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true }
  HTMLDialogElement.prototype.close = function () { this.open = false }
})

const CHOICE = {
  label: 'Ask again',
  defaultValue: 'every',
  options: [{ value: 'every', label: 'Every time' }, { value: 'session', label: 'Until I close the app' }],
}

function render(element: React.ReactNode) {
  const host = document.createElement('div')
  document.body.append(host)
  act(() => createRoot(host).render(element))
  return host
}
const buttonNamed = (host: HTMLElement, name: string) => [...host.querySelectorAll('button')].find((button) => button.textContent === name)!

test('Approve gives the preselected choice, and another one after the user picks it', () => {
  const onConfirm = vi.fn()
  const host = render(<ConfirmDialog open title="Approve?" summary="Do it" choice={CHOICE} onConfirm={onConfirm} onReject={vi.fn()} />)
  act(() => buttonNamed(host, 'Approve').click())
  expect(onConfirm).toHaveBeenLastCalledWith('every')

  const second = render(<ConfirmDialog open title="Approve?" summary="Do it" choice={CHOICE} onConfirm={onConfirm} onReject={vi.fn()} />)
  act(() => (second.querySelectorAll('input[type=radio]')[1] as HTMLInputElement).click())
  act(() => buttonNamed(second, 'Approve').click())
  expect(onConfirm).toHaveBeenLastCalledWith('session')
})

test('without a choice, Approve gives undefined', () => {
  const onConfirm = vi.fn()
  const host = render(<ConfirmDialog open title="Approve?" summary="Do it" onConfirm={onConfirm} onReject={vi.fn()} />)
  act(() => buttonNamed(host, 'Approve').click())
  expect(onConfirm).toHaveBeenCalledWith(undefined)
})

test('the reject button and the dialog closing both reject, and only once', () => {
  const onReject = vi.fn()
  const host = render(<ConfirmDialog open title="Approve?" summary="Do it" onConfirm={vi.fn()} onReject={onReject} />)
  act(() => buttonNamed(host, 'Reject').click())
  act(() => host.querySelector('dialog')!.dispatchEvent(new Event('close')))
  expect(onReject).toHaveBeenCalledOnce()
})

test('after an answer, the dialog closing does not reject as well', () => {
  const onConfirm = vi.fn()
  const onReject = vi.fn()
  const host = render(<ConfirmDialog open title="Approve?" summary="Do it" onConfirm={onConfirm} onReject={onReject} />)
  act(() => buttonNamed(host, 'Approve').click())
  act(() => host.querySelector('dialog')!.dispatchEvent(new Event('close')))
  expect(onConfirm).toHaveBeenCalledOnce()
  expect(onReject).not.toHaveBeenCalled()
})
