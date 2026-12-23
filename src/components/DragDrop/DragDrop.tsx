import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { scrollAt } from './autoScroll'
import { canDrop, chooseDock, insertionIndex, type DockCandidate, type DockRules, type Move } from './dragRules'
import { clampIndex, DEFAULT_INSTRUCTIONS, defaultAnnounce, neighbourDock, type KeyboardDragEvent } from './keyboardDrag'

/** How far (px) the pointer must travel before a press becomes a drag, so plain clicks still work. */
const DRAG_THRESHOLD = 4

/** How far (px) outside a dock's edge still counts as over it, so gaps between docks are not dead zones. */
const DOCK_REACH = 24

export type DragState = {
  id: string
  type: string
  fromDock: string
  /** Pointer position and the size/offset of the picked-up item, for the floating copy. */
  x: number
  y: number
  width: number
  height: number
  offsetX: number
  offsetY: number
  /** The dock under the pointer, and whether it takes this item. */
  hoverDock?: { id: string; accepted: boolean }
  /** Where the item would land. Missing when there is no accepting dock under the pointer. */
  target?: { dockId: string; index: number }
  /** Moved with the keyboard: there is no floating copy, and the slot shows the item itself. */
  keyboard?: { preview: ReactNode }
}

/** What a Draggable tells the provider about itself when it is picked up. */
type PickedItem = { id: string; type: string; fromDock: string; label: string }

type DockRegistration = DockRules & { element: HTMLElement; label: string }

type DragContext = {
  drag?: DragState
  registerDock: (id: string, registration: DockRegistration) => () => void
  press: (event: React.PointerEvent, item: PickedItem) => void
  /** Starts moving an item with the keyboard. */
  pickUp: (element: HTMLElement, item: PickedItem, preview: ReactNode) => void
  /** Id of the hidden text that explains the keys, for aria-describedby. */
  instructionsId: string
}

const DragContext = createContext<DragContext | undefined>(undefined)

export function useDrag() {
  const context = useContext(DragContext)
  if (!context) throw new Error('Dock and Draggable must be inside a DragDropProvider')
  return context
}

/** Direct children of a dock that are items, not counting the one being dragged. */
function itemsOf(dock: HTMLElement) {
  return [...dock.children].filter(
    (child): child is HTMLElement => child instanceof HTMLElement && child.hasAttribute('data-koi-draggable') && !child.hasAttribute('data-koi-dragging'),
  )
}

/** The dock under the pointer: the best one of those that contain it or are within DOCK_REACH (see chooseDock). */
function dockAt(docks: Map<string, DockRegistration>, type: string, x: number, y: number) {
  const candidates: DockCandidate[] = []
  for (const [id, dock] of docks) {
    const box = dock.element.getBoundingClientRect()
    // Distance from the pointer to the box; 0 when the pointer is inside it
    const distance = Math.hypot(Math.max(box.left - x, 0, x - box.right), Math.max(box.top - y, 0, y - box.bottom))
    if (distance <= DOCK_REACH) candidates.push({ id, distance, area: box.width * box.height, accepts: dock.accepts })
  }
  const id = chooseDock(candidates, type)
  return id === undefined ? undefined : { id, dock: docks.get(id)! }
}

/** Works out which dock is under the pointer and where the item would land in it. */
function locate(docks: Map<string, DockRegistration>, item: Pick<DragState, 'type' | 'fromDock'>, x: number, y: number) {
  const found = dockAt(docks, item.type, x, y)
  if (!found) return {}

  const items = itemsOf(found.dock.element)
  const count = items.length + (item.fromDock === found.id ? 1 : 0)
  const accepted = canDrop(found.dock, { type: item.type, fromDock: item.fromDock, toDock: found.id, count })
  const horizontal = found.dock.direction === 'horizontal'
  const middles = items.map((element) => {
    const rect = element.getBoundingClientRect()
    return horizontal ? rect.left + rect.width / 2 : rect.top + rect.height / 2
  })
  return {
    hoverDock: { id: found.id, accepted },
    target: accepted ? { dockId: found.id, index: insertionIndex(middles, horizontal ? x : y) } : undefined,
  }
}

/**
 * Holds the drag in progress. The app owns the data: when a drop is accepted, `onMove` says what moved
 * where, and the app updates its own lists (moveItem does that for simple lists).
 */
export function DragDropProvider({
  onMove,
  announce = defaultAnnounce,
  instructions = DEFAULT_INSTRUCTIONS,
  children,
}: {
  onMove: (move: Move) => void
  /** Builds the text a screen reader speaks during keyboard dragging. Give your own to reword or translate it. */
  announce?: (event: KeyboardDragEvent) => string
  /** The text that explains the keys. */
  instructions?: string
  children: ReactNode
}) {
  const [drag, setDrag] = useState<DragState>()
  const [message, setMessage] = useState('')
  const instructionsId = useId()
  const announceRef = useRef(announce)
  announceRef.current = announce
  const docks = useRef(new Map<string, DockRegistration>())
  const onMoveRef = useRef(onMove)
  onMoveRef.current = onMove
  // Ends the drag in progress (removes its listeners); missing when nothing is pressed
  const endDrag = useRef<() => void>(undefined)

  // If the provider unmounts mid-drag, the window listeners must not outlive it
  useEffect(() => () => endDrag.current?.(), [])

  const registerDock = (id: string, registration: DockRegistration) => {
    docks.current.set(id, registration)
    return () => {
      docks.current.delete(id)
    }
  }

  /** The docks in the order they appear on the page. */
  const dockIdsInPageOrder = () =>
    [...docks.current.entries()]
      .sort(([, a], [, b]) => (a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
      .map(([id]) => id)

  const pickUp: DragContext['pickUp'] = (element, item, preview) => {
    endDrag.current?.()
    const rect = element.getBoundingClientRect()
    const dock = docks.current.get(item.fromDock)
    if (!dock) return

    // Position in the dock, not counting the item itself
    const siblings = [...dock.element.children].filter((child) => child.hasAttribute('data-koi-draggable'))
    let target = { dockId: item.fromDock, index: siblings.indexOf(element) }

    // Items in a dock besides the one being moved (it is not yet marked as dragging when this first runs)
    const othersIn = (dockId: string) => itemsOf(docks.current.get(dockId)!.element).filter((element) => element.dataset.koiId !== item.id).length
    const say = (kind: 'pickup' | 'move' | 'drop') =>
      announceRef.current({
        kind,
        label: item.label,
        dock: docks.current.get(target.dockId)!.label,
        position: target.index + 1,
        total: othersIn(target.dockId) + 1,
      })
    const show = () =>
      setDrag({ ...item, x: 0, y: 0, width: rect.width, height: rect.height, offsetX: 0, offsetY: 0, target, keyboard: { preview } })

    const finish = () => {
      window.removeEventListener('keydown', onKey, true)
      endDrag.current = undefined
      setDrag(undefined)
      // The item may have moved to another dock (a new element), so find it again by id
      requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-koi-id="${CSS.escape(item.id)}"]`)?.focus())
    }

    const onKey = (event: KeyboardEvent) => {
      const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Enter', 'Escape']
      if (!keys.includes(event.key)) return
      event.preventDefault()
      event.stopPropagation()

      if (event.key === 'Escape') {
        setMessage(announceRef.current({ kind: 'cancel', label: item.label }))
        return finish()
      }
      if (event.key === ' ' || event.key === 'Enter') {
        setMessage(say('drop'))
        const unchanged = target.dockId === item.fromDock && target.index === siblings.indexOf(element)
        if (!unchanged) onMoveRef.current({ id: item.id, type: item.type, fromDock: item.fromDock, toDock: target.dockId, index: target.index })
        return finish()
      }

      // Along the dock's own direction the arrows move within it; the other two jump to a neighbouring dock
      const horizontal = docks.current.get(target.dockId)!.direction === 'horizontal'
      const backwardKey = horizontal ? 'ArrowLeft' : 'ArrowUp'
      const forwardKey = horizontal ? 'ArrowRight' : 'ArrowDown'
      if (event.key === backwardKey || event.key === forwardKey) {
        target = { ...target, index: clampIndex(target.index + (event.key === backwardKey ? -1 : 1), othersIn(target.dockId)) }
      } else {
        const next = neighbourDock(dockIdsInPageOrder(), target.dockId, event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1, (dockId) => {
          const candidate = docks.current.get(dockId)!
          const count = othersIn(dockId) + (dockId === item.fromDock ? 1 : 0)
          return canDrop(candidate, { type: item.type, fromDock: item.fromDock, toDock: dockId, count })
        })
        if (!next) return
        target = { dockId: next, index: clampIndex(target.index, othersIn(next)) }
      }
      show()
      setMessage(say('move'))
    }

    endDrag.current = finish
    show()
    setMessage(say('pickup'))
    // Added on the next tick, so the Space that picked the item up is not read as the drop
    setTimeout(() => endDrag.current === finish && window.addEventListener('keydown', onKey, true))
  }

  const press: DragContext['press'] = (event, item) => {
    if (event.button !== 0) return
    endDrag.current?.()
    const rect = (event.currentTarget as HTMLElement).closest<HTMLElement>('[data-koi-draggable]')!.getBoundingClientRect()
    const start = { x: event.clientX, y: event.clientY }
    let current: DragState | undefined
    let frame = 0

    // Builds the drag state for a pointer position, including which dock it is over
    const stateAt = (x: number, y: number): DragState => ({
      ...item,
      x,
      y,
      width: rect.width,
      height: rect.height,
      offsetX: start.x - rect.left,
      offsetY: start.y - rect.top,
      ...locate(docks.current, item, x, y),
    })

    // While the pointer rests near an edge, keep scrolling; the content moves, so re-check what is under it
    const autoScroll = () => {
      if (current && scrollAt(current.x, current.y)) {
        current = stateAt(current.x, current.y)
        setDrag(current)
      }
      frame = requestAnimationFrame(autoScroll)
    }

    const move = (pointer: PointerEvent) => {
      if (!current && Math.hypot(pointer.clientX - start.x, pointer.clientY - start.y) < DRAG_THRESHOLD) return
      const started = Boolean(current)
      current = stateAt(pointer.clientX, pointer.clientY)
      setDrag(current)
      if (!started) frame = requestAnimationFrame(autoScroll)
    }

    const end = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', cancel)
      window.removeEventListener('keydown', escape)
      endDrag.current = undefined
      setDrag(undefined)
    }
    endDrag.current = end
    const up = () => {
      if (current?.target) {
        onMoveRef.current({ ...item, toDock: current.target.dockId, index: current.target.index })
      }
      end()
    }
    const cancel = () => end()
    const escape = (keyEvent: KeyboardEvent) => keyEvent.key === 'Escape' && end()

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', cancel)
    window.addEventListener('keydown', escape)
  }

  return (
    <DragContext value={{ drag, registerDock, press, pickUp, instructionsId }}>
      {children}
      <span id={instructionsId} className="koi-visually-hidden">{instructions}</span>
      <div className="koi-visually-hidden" role="status" aria-live="assertive">{message}</div>
    </DragContext>
  )
}
