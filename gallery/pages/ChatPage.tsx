import { useEffect, useRef, useState } from 'react'
import { Button, Chat, Drawer, type ChatMessage } from '../../src'
import { Example, Page } from '../Page'

const REPLY = 'There are three cards in "To do". The oldest is "Buy milk".'

/** A pretend agent: shows two tool calls (grouped), then types its reply word by word. */
function useFakeAgent() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [busy, setBusy] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const send = (text: string) => {
    const id = String(Date.now())
    setBusy(true)
    setMessages((all) => [...all, { id: `${id}u`, role: 'user', text }])
    // Two tool calls in a row show as one group; a lone call would stay a single line.
    timers.current.push(setTimeout(() => setMessages((all) => [...all, { id: `${id}n1`, role: 'tool', text: 'Used board_show', details: 'Input:\n{}\n\nResult:\n{"columns": 3}' }]), 400))
    timers.current.push(setTimeout(() => setMessages((all) => [...all, { id: `${id}n2`, role: 'tool', text: 'Used cards_list', details: 'Input:\n{"limit": 5}\n\nResult:\n{"total": 3}' }]), 700))
    REPLY.split(' ').forEach((_, index, words) => {
      timers.current.push(setTimeout(() => {
        const partial = words.slice(0, index + 1).join(' ')
        setMessages((all) => [...all.filter((m) => m.id !== `${id}a`), { id: `${id}a`, role: 'agent', text: partial }])
        if (index === words.length - 1) setBusy(false)
      }, 900 + index * 120))
    })
  }
  return { messages, busy, send, reset: () => setMessages([]) }
}

export function ChatPage() {
  const agent = useFakeAgent()
  const [open, setOpen] = useState(false)

  return (
    <Page title="Drawer and Chat" intro="Drawer is a side panel that does not block the page. Chat is a message list with a text box; it knows nothing about who answers, so the app feeds it messages and handles sending.">
      <Example
        title="Chat in a Drawer"
        code={`<Drawer open={open} title="Chat" onClose={() => setOpen(false)}>
  <Chat messages={messages} onSend={send} busy={busy} onNewChat={reset} empty="Ask something about your data." />
</Drawer>`}
      >
        <Button onClick={() => setOpen(true)}>Open chat</Button>
        <p>The page behind the panel stays usable. Enter sends, Shift+Enter makes a new line, Escape closes.</p>
        <Drawer open={open} title="Chat" onClose={() => setOpen(false)}>
          <Chat messages={agent.messages} onSend={agent.send} busy={agent.busy} onNewChat={agent.reset} empty="Ask something about your data." />
        </Drawer>
      </Example>
    </Page>
  )
}
