import { useState } from 'react'
import { Dock, DragDropProvider, DragHandle, Draggable, moveItem } from '../../src'
import { Example, Page } from '../Page'

type Card = { id: string; type: 'task' | 'note'; title: string }

const START: Record<string, Card[]> = {
  todo: [
    { id: '1', type: 'task', title: 'Write the plan' },
    { id: '2', type: 'note', title: 'Idea: dark pond theme' },
    { id: '3', type: 'task', title: 'Order food for the koi' },
    { id: '4', type: 'task', title: 'Clean the filter' },
  ],
  doing: [{ id: '5', type: 'task', title: 'Build the gallery' }],
  done: [{ id: '6', type: 'note', title: 'Pick the logo' }],
}

const COLUMNS = [
  { id: 'todo', title: 'To do', accepts: undefined, max: undefined },
  { id: 'doing', title: 'Doing (tasks only, max 2)', accepts: ['task'], max: 2 },
  { id: 'done', title: 'Done', accepts: undefined, max: undefined },
]

export function DragDropPage() {
  const [lists, setLists] = useState(START)
  const [handle, setHandle] = useState(false)

  return (
    <Page
      title="Drag and drop"
      intro="Docks hold items; Draggables are picked up with a mouse or a finger. A dock can accept only some types and hold only so many. The app keeps the lists: the provider reports each move."
    >
      <Example
        title="Board"
        code={`<DragDropProvider onMove={(move) => setLists(moveItem(lists, move, (card) => card.id))}>
  <Dock id="doing" accepts={['task']} max={2}>
    <Draggable id="5" type="task" dock="doing">...</Draggable>
  </Dock>
</DragDropProvider>`}
      >
        <label className="row" style={{ marginBottom: 'var(--space-3)' }}>
          <input type="checkbox" checked={handle} onChange={(event) => setHandle(event.target.checked)} />
          Pick up by the handle only (here at the right end, size 1.75rem)
        </label>
        <DragDropProvider onMove={(move) => setLists(moveItem(lists, move, (card) => card.id))}>
          <div className="board">
            {COLUMNS.map((column) => (
              <div key={column.id} className="board-column">
                <h3>{column.title}</h3>
                <Dock id={column.id} accepts={column.accepts} max={column.max} className="board-dock">
                  {lists[column.id].map((card) => (
                    <Draggable key={card.id} id={card.id} type={card.type} dock={column.id} handle={handle}>
                      <div className={`board-card board-card-${card.type}`}>
                        <span>{card.title}</span>
                        <small>{card.type}</small>
                        {handle && <DragHandle size="1.75rem" />}
                      </div>
                    </Draggable>
                  ))}
                </Dock>
              </div>
            ))}
          </div>
        </DragDropProvider>
        <p className="muted">Notes are refused by the middle dock, and it holds two cards at most. Press Escape to cancel a drag.</p>
      </Example>
    </Page>
  )
}
