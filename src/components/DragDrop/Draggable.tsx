import { createContext, useContext, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useDrag } from './DragDrop'

const HandleContext = createContext<React.PointerEventHandler | undefined>(undefined)

type DraggableProps = {
  id: string
  /** Matched against a dock's `accepts`. */
  type: string
  /** The dock the item is in now. */
  dock: string
  /** With a handle, only a DragHandle inside starts the drag; the rest of the item stays clickable and scrolls on touch. */
  handle?: boolean
  children: ReactNode
}

/** An item that can be picked up with a mouse or a finger and dropped on a Dock. */
export function Draggable({ id, type, dock, handle, children }: DraggableProps) {
  const { drag, press } = useDrag()
  const dragging = drag?.id === id
  const onPress: React.PointerEventHandler = (event) => press(event, { id, type, fromDock: dock })

  return (
    <HandleContext value={onPress}>
      <div
        className={['koi-draggable', handle && 'koi-draggable-handle'].filter(Boolean).join(' ')}
        data-koi-draggable=""
        data-koi-dragging={dragging ? '' : undefined}
        data-ghost={dragging && !drag.target ? '' : undefined}
        onPointerDown={handle ? undefined : onPress}
      >
        {children}
      </div>
      {dragging &&
        createPortal(
          <div
            className="koi-drag-copy"
            style={{ left: drag.x - drag.offsetX, top: drag.y - drag.offsetY, width: drag.width, height: drag.height }}
          >
            {children}
          </div>,
          document.body,
        )}
    </HandleContext>
  )
}

/** The grip that picks up its Draggable. Needs `handle` on the Draggable. */
export function DragHandle({ label = 'Drag' }: { label?: string }) {
  const onPress = useContext(HandleContext)
  return (
    <span className="koi-drag-handle" role="img" aria-label={label} onPointerDown={onPress}>
      ⠿
    </span>
  )
}
