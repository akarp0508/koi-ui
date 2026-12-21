import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'
import { Field } from './Field'
import { Input } from './controls'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function render(element: React.ReactNode) {
  const host = document.createElement('div')
  document.body.append(host)
  act(() => createRoot(host).render(element))
  return host
}

test('the label points at the input and the error describes it', () => {
  const host = render(
    <Field label="Email" hint="Work address" error="Enter a valid email">
      <Input />
    </Field>,
  )
  const input = host.querySelector('input')!
  expect(host.querySelector('label')!.htmlFor).toBe(input.id)
  expect(input.getAttribute('aria-invalid')).toBe('true')
  const describedBy = input.getAttribute('aria-describedby')!.split(' ')
  expect(describedBy.map((id) => document.getElementById(id)?.textContent)).toEqual(['Work address', 'Enter a valid email'])
})

test('without an error the input is not marked invalid', () => {
  const host = render(<Field label="Name"><Input /></Field>)
  expect(host.querySelector('input')!.hasAttribute('aria-invalid')).toBe(false)
})
