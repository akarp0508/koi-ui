import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { Chat, type ChatMessage } from './Chat'
import { Drawer } from '../Drawer/Drawer'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function render(element: React.ReactNode) {
  const host = document.createElement('div')
  document.body.append(host)
  act(() => createRoot(host).render(element))
  return host
}

function type(textarea: HTMLTextAreaElement, text: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
  act(() => {
    setter.call(textarea, text)
    textarea.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

const press = (textarea: HTMLTextAreaElement, init: KeyboardEventInit) =>
  act(() => void textarea.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init })))

test('shows the messages with their roles, or the empty text', () => {
  const messages: ChatMessage[] = [
    { id: '1', role: 'user', text: 'Hi' },
    { id: '2', role: 'note', text: 'Used cards_list' },
    { id: '3', role: 'agent', text: 'Hello' },
  ]
  const host = render(<Chat messages={messages} onSend={vi.fn()} />)
  expect([...host.querySelectorAll('.koi-chat-message')].map((el) => el.getAttribute('data-role'))).toEqual(['user', 'note', 'agent'])
  expect(render(<Chat messages={[]} onSend={vi.fn()} empty="Ask something" />).textContent).toContain('Ask something')
})

test('tool messages in a row become one group, a lone tool stays a line, and the agent text splits groups', () => {
  const tool = (id: string, name: string): ChatMessage => ({ id, role: 'tool', text: `Used ${name}`, details: 'Input: {}' })
  const host = render(
    <Chat
      messages={[
        tool('1', 'a'), tool('2', 'b'), tool('3', 'c'),
        { id: '4', role: 'agent', text: 'Done.' },
        tool('5', 'd'),
      ]}
      onSend={vi.fn()}
    />,
  )
  const groups = host.querySelectorAll('.koi-chat-tools')
  expect(groups).toHaveLength(1)
  expect(groups[0].querySelector(':scope > summary')!.textContent).toBe('Used 3 tools')
  expect(groups[0].querySelectorAll(':scope > details')).toHaveLength(3)
  expect((groups[0] as HTMLDetailsElement).open).toBe(false)
  const lone = host.querySelectorAll('.koi-chat-messages > details[data-role="tool"]:not(.koi-chat-tools)')
  expect([...lone].map((el) => el.querySelector('summary')!.textContent)).toEqual(['Used d'])
})

test('the group line can be worded by the app', () => {
  const host = render(
    <Chat
      messages={[{ id: '1', role: 'tool', text: 'x' }, { id: '2', role: 'tool', text: 'y' }]}
      onSend={vi.fn()}
      toolsLabel={(count) => `${count} Werkzeuge`}
    />,
  )
  expect(host.querySelector('.koi-chat-tools > summary')!.textContent).toBe('2 Werkzeuge')
})

test('a note with details is collapsed until expanded', () => {
  const host = render(<Chat messages={[{ id: '1', role: 'note', text: 'Used cards_list', details: 'Input: {}' }]} onSend={vi.fn()} />)
  const details = host.querySelector('details')!
  expect(details.querySelector('summary')!.textContent).toBe('Used cards_list')
  expect(details.open).toBe(false)
  expect(details.querySelector('pre')!.textContent).toBe('Input: {}')
})

test('Enter sends the trimmed text and clears the box; Shift+Enter and empty text do not send', () => {
  const onSend = vi.fn()
  const host = render(<Chat messages={[]} onSend={onSend} />)
  const box = host.querySelector('textarea')!
  press(box, { key: 'Enter' })
  expect(onSend).not.toHaveBeenCalled()
  type(box, '  hello  ')
  press(box, { key: 'Enter', shiftKey: true })
  expect(onSend).not.toHaveBeenCalled()
  press(box, { key: 'Enter' })
  expect(onSend).toHaveBeenCalledWith('hello')
  expect(box.value).toBe('')
})

test('while busy nothing is sent and the Send button is off; New chat calls back', () => {
  const onSend = vi.fn()
  const onNewChat = vi.fn()
  const host = render(<Chat messages={[]} onSend={onSend} busy onNewChat={onNewChat} />)
  const box = host.querySelector('textarea')!
  type(box, 'wait')
  press(box, { key: 'Enter' })
  expect(onSend).not.toHaveBeenCalled()
  const buttons = [...host.querySelectorAll('button')]
  expect(buttons.find((b) => b.textContent === 'Send')!.disabled).toBe(true)
  act(() => buttons.find((b) => b.textContent === 'New chat')!.click())
  expect(onNewChat).toHaveBeenCalledOnce()
})

test('Drawer shows its title and content only while open, and closes with the button and Escape', () => {
  const onClose = vi.fn()
  const closed = render(<Drawer open={false} title="Chat" onClose={onClose}>Inside</Drawer>)
  expect(closed.textContent).toBe('')
  const host = render(<Drawer open title="Chat" onClose={onClose}>Inside</Drawer>)
  expect(host.querySelector('h2')!.textContent).toBe('Chat')
  expect(host.textContent).toContain('Inside')
  act(() => host.querySelector<HTMLButtonElement>('.koi-drawer-close')!.click())
  act(() => void host.querySelector('aside')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
  expect(onClose).toHaveBeenCalledTimes(2)
})

test('a message can end with a small action button', () => {
  const onClick = vi.fn()
  const host = render(<Chat messages={[{ id: '1', role: 'tool', text: 'Used cards_move', details: 'Input: {}', action: { label: 'Undo', onClick } }]} onSend={() => {}} />)
  const button = [...host.querySelectorAll('button')].find((candidate) => candidate.textContent === 'Undo')!
  const details = host.querySelector('details')!
  act(() => button.click())
  expect(onClick).toHaveBeenCalledTimes(1)
  expect(details.open).toBe(false)
})
