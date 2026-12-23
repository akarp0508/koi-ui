import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { Card } from './Card'
import { Columns } from './Columns'
import { Heading } from './Heading'
import { Stack } from './Stack'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function render(element: React.ReactNode) {
  const host = document.createElement('div')
  document.body.append(host)
  act(() => createRoot(host).render(element))
  return host
}

test('a heading looks like its level unless a size is given', () => {
  const host = render(
    <>
      <Heading level={1}>One</Heading>
      <Heading level={2}>Two</Heading>
      <Heading level={2} size="small">Small two</Heading>
    </>,
  )
  expect(host.querySelector('h1')?.className).toContain('koi-heading-title')
  expect(host.querySelectorAll('h2')[0].className).toContain('koi-heading-section')
  expect(host.querySelectorAll('h2')[1].className).toContain('koi-heading-small')
})

test('heading actions sit in the heading row', () => {
  const host = render(<Heading level={2} actions={<button>Add</button>}>Title</Heading>)
  expect(host.querySelector('.koi-heading-row button')?.textContent).toBe('Add')
})

test('a titled card is a section named by its title', () => {
  const host = render(<Card title="To do">content</Card>)
  const section = host.querySelector('section')!
  const heading = host.querySelector('h3')!
  expect(section.getAttribute('aria-labelledby')).toBe(heading.id)
})

test('a card with onClick is one button that calls it', () => {
  const onClick = vi.fn()
  const host = render(<Card onClick={onClick}>Task</Card>)
  const button = host.querySelector('button')!
  act(() => button.click())
  expect(onClick).toHaveBeenCalledOnce()
})

test('Columns passes its minimum width on as a CSS variable', () => {
  const host = render(<Columns min="12rem"><div /></Columns>)
  expect((host.querySelector('.koi-columns') as HTMLElement).style.getPropertyValue('--koi-columns-min')).toBe('12rem')
})

test('Stack turns its gap into a spacing token', () => {
  const host = render(<Stack gap={2}><div /><div /></Stack>)
  expect((host.querySelector('.koi-stack') as HTMLElement).style.getPropertyValue('--koi-stack-gap')).toBe('var(--space-2)')
})

test('Stack fill adds the class that makes it as tall as its parent', () => {
  const host = render(<Stack fill><div /></Stack>)
  expect(host.querySelector('.koi-stack')?.classList.contains('koi-stack-fill')).toBe(true)
})

test('a card shows its leading element before the title', () => {
  const host = render(<Card title="To do" leading={<span data-testid="grip" />}>content</Card>)
  const row = host.querySelector('.koi-card-title')!
  expect(row.firstElementChild?.getAttribute('data-testid')).toBe('grip')
})
