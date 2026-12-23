import { useEffect, useRef, useState } from 'react'
import { Button } from '../Button/Button'

export type ChatMessage = {
  id: string
  /**
   * `user`: the person's message; `agent`: a reply (may still be growing); `note`: a small line such as
   * "Stopped."; `tool`: a tool the agent used, such as "Used cards_list". Tool messages in a row are shown as one group.
   */
  role: 'user' | 'agent' | 'note' | 'tool'
  text: string
  /** For a note: more to show when the person expands it (collapsed by default, like a tool call in Claude Code). */
  details?: string
  /** A small button at the end of the line, e.g. Undo on a tool the agent used. */
  action?: { label: string; onClick: () => void }
}

type ChatProps = {
  messages: ChatMessage[]
  /** Called with the trimmed text when the person presses Enter (Shift+Enter makes a new line) or Send. */
  onSend: (text: string) => void
  /** While true, the reply is still coming: sending is paused. */
  busy?: boolean
  /** Shows a "New chat" button that calls this. */
  onNewChat?: () => void
  placeholder?: string
  /** Shown instead of the list while there are no messages. */
  empty?: string
  /** The line of a group of several tool messages in a row. Default: "Used 3 tools". */
  toolsLabel?: (count: number) => string
}

/** Runs of two or more tool messages in a row become one array; everything else stays as it is. */
function groupTools(messages: ChatMessage[]): (ChatMessage | ChatMessage[])[] {
  const items: (ChatMessage | ChatMessage[])[] = []
  let run: ChatMessage[] = []
  const endRun = () => {
    if (run.length === 1) items.push(run[0])
    else if (run.length > 1) items.push(run)
    run = []
  }
  for (const message of messages) {
    if (message.role === 'tool') run.push(message)
    else {
      endRun()
      items.push(message)
    }
  }
  endRun()
  return items
}

function renderAction(message: ChatMessage) {
  if (!message.action) return null
  const { label, onClick } = message.action
  return (
    <Button
      variant="link"
      size="small"
      className="koi-chat-action"
      onClick={(event) => {
        event.preventDefault() // inside a <summary>: don't open or close the details
        onClick()
      }}
    >
      {label}
    </Button>
  )
}

function renderMessage(message: ChatMessage) {
  return message.details ? (
    <details key={message.id} className="koi-chat-message" data-role={message.role}>
      <summary>{message.text}{renderAction(message)}</summary>
      <pre>{message.details}</pre>
    </details>
  ) : (
    <div key={message.id} className="koi-chat-message" data-role={message.role}>{message.text}{renderAction(message)}</div>
  )
}

/**
 * A conversation: the message list and a text box. It knows nothing about who answers; the app
 * supplies the messages (an agent's reply can be updated as it streams in) and the send callback.
 */
export function Chat({ messages, onSend, busy, onNewChat, placeholder = 'Write a message…', empty, toolsLabel = (count) => `Used ${count} tools` }: ChatProps) {
  const [draft, setDraft] = useState('')
  const end = useRef<HTMLDivElement>(null)

  // Follow the newest text, like every chat.
  useEffect(() => {
    end.current?.scrollIntoView?.({ block: 'end' })
  }, [messages])

  const send = () => {
    const text = draft.trim()
    if (!text || busy) return
    onSend(text)
    setDraft('')
  }

  return (
    <div className="koi-chat">
      <div className="koi-chat-messages" role="log" aria-live="polite">
        {messages.length === 0 && empty && <p className="koi-chat-empty">{empty}</p>}
        {groupTools(messages).map((item) =>
          Array.isArray(item) ? (
            <details key={item[0].id} className="koi-chat-message koi-chat-tools" data-role="tool">
              <summary>{toolsLabel(item.length)}</summary>
              {item.map(renderMessage)}
            </details>
          ) : (
            renderMessage(item)
          ),
        )}
        <div ref={end} />
      </div>
      <div className="koi-chat-input">
        <textarea
          rows={2}
          value={draft}
          placeholder={placeholder}
          aria-label={placeholder}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault()
              send()
            }
          }}
        />
        <div className="koi-chat-buttons">
          {onNewChat && <Button size="small" onClick={onNewChat}>New chat</Button>}
          <Button size="small" variant="primary" onClick={send} disabled={busy || !draft.trim()}>Send</Button>
        </div>
      </div>
    </div>
  )
}
