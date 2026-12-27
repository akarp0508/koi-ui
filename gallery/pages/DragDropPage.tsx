import { useState } from 'react'
import { Card as Panel, Dock, DragDropProvider, DragHandle, Draggable, moveItem } from '../../src'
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

/** A copy of the board with 14 cards in the first column, inside a box that scrolls, to try auto-scroll. */
const LONG: Record<string, Card[]> = {
  todo: Array.from({ length: 14 }, (_, n) => ({ id: `l${n}`, type: 'task' as const, title: `Task ${n + 1}` })),
  doing: [],
  done: [],
}

const BOARD_COLUMNS = ['todo', 'doing', 'done']
const TITLES: Record<string, string> = { todo: 'To do', doing: 'Doing', done: 'Done' }

export function DragDropPage() {
  const [columnOrder, setColumnOrder] = useState(BOARD_COLUMNS)
  const [boardCards, setBoardCards] = useState<Record<string, string[]>>({
    todo: ['Write the plan', 'Order food', 'Clean the filter'],
    doing: ['Build the gallery'],
    done: [],
  })

  const [lists, setLists] = useState(START)
  const [longLists, setLongLists] = useState(LONG)
  const [handle, setHandle] = useState(false)

  return (
    <Page
      title="Drag and drop"
      intro="Docks hold items; Draggables are picked up with a mouse or a finger. A dock can accept only some types and hold only so many. The app keeps the lists: the provider reports each move."
    >
      <Example
        title="Reorderable columns"
        code={`<DragDropProvider onMove={onMove}>
  <Dock id="board" direction="horizontal" accepts={['column']} min="10rem" phoneWidth="100%">
    <Draggable id="todo" type="column" dock="board" handle>
      <Card title="To do" leading={<DragHandle />}>
        <Dock id="todo" accepts={['card']}>...cards...</Dock>
      </Card>
    </Draggable>
  </Dock>
</DragDropProvider>`}
      >
        <DragDropProvider
          onMove={(move) => {
            if (move.type === 'column') setColumnOrder(moveItem({ board: columnOrder }, move, (id) => id).board)
            else setBoardCards(moveItem(boardCards, move, (title) => title))
          }}
        >
          {/* On a phone each column fills the screen and a swipe moves one column */}
          <Dock id="board" label="Board" direction="horizontal" accepts={['column']} min="10rem" phoneWidth="100%">
            {columnOrder.map((id) => (
              <Draggable key={id} id={id} type="column" dock="board" label={TITLES[id]} handle>
                <Panel title={TITLES[id]} titleLevel={3} leading={<DragHandle label={`Move ${TITLES[id]}`} />}>
                  <Dock id={id} label={TITLES[id]} accepts={['card']}>
                    {boardCards[id].map((title) => (
                      <Draggable key={title} id={title} type="card" dock={id}>
                        <Panel tone="plain" onClick={() => {}}>{title}</Panel>
                      </Draggable>
                    ))}
                  </Dock>
                </Panel>
              </Draggable>
            ))}
          </Dock>
        </DragDropProvider>
      </Example>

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
                <Dock id={column.id} label={column.title} accepts={column.accepts} max={column.max} className="board-dock">
                  {lists[column.id].map((card) => (
                    <Draggable key={card.id} id={card.id} type={card.type} dock={column.id} label={card.title} handle={handle}>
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
        <p className="muted">Notes are refused by the middle dock, and it holds two cards at most. Press Escape to cancel a drag. With the keyboard: Tab to a card, Space picks it up, arrows move it (left and right switch docks), Space drops, Escape cancels.</p>
      </Example>

      <Example title="Auto-scroll">
        <p className="muted">Drag a card toward the top or bottom edge of the box (or of the window): it scrolls while you hold it there.</p>
        <DragDropProvider onMove={(move) => setLongLists(moveItem(longLists, move, (card) => card.id))}>
          <div className="board board-scroll">
            {COLUMNS.map((column) => (
              <div key={column.id} className="board-column">
                <h3 style={{ textTransform: 'capitalize' }}>{column.id}</h3>
                <Dock id={column.id} className="board-dock">
                  {longLists[column.id].map((card) => (
                    <Draggable key={card.id} id={card.id} type={card.type} dock={column.id}>
                      <div className="board-card">
                        <span>{card.title}</span>
                      </div>
                    </Draggable>
                  ))}
                </Dock>
              </div>
            ))}
          </div>
        </DragDropProvider>
      </Example>
    </Page>
  )
}
