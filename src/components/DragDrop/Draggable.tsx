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
  /** Name a screen reader speaks while the item is moved with the keyboard, e.g. the card title. Defaults to the id. */
  label?: string
  /** With a handle, only a DragHandle inside starts the drag; the rest of the item stays clickable and scrolls on touch. */
  handle?: boolean
  /**
   * false leaves out the item's own keyboard moving (Space or Enter on the item) and its tab stop, for an item
   * that is already focusable and moves with keys of its own, like a sortable NavItem. Default true.
   */
  keyboard?: boolean
  children: ReactNode
}

/** An item that can be picked up with a mouse or a finger and dropped on a Dock. */
export function Draggable({ id, type, dock, label = id, handle, keyboard = true, children }: DraggableProps) {
  const { drag, press, pickUp, instructionsId } = useDrag()
  const dragging = drag?.id === id
  const item = { id, type, fromDock: dock, label }
  const onPress: React.PointerEventHandler = (event) => press(event, item)
  // Space or Enter on the focused item (not on something inside it) starts a keyboard drag
  const onKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (event) => {
    if (event.target !== event.currentTarget || (event.key !== ' ' && event.key !== 'Enter') || drag) return
    event.preventDefault()
    pickUp(event.currentTarget, item, children)
  }

  return (
    <HandleContext value={onPress}>
      <div
        className={['koi-draggable', handle && 'koi-draggable-handle'].filter(Boolean).join(' ')}
        data-koi-draggable=""
        data-koi-id={id}
        tabIndex={keyboard ? 0 : undefined}
        aria-roledescription={keyboard ? 'draggable' : undefined}
        aria-describedby={keyboard ? instructionsId : undefined}
        onKeyDown={keyboard ? onKeyDown : undefined}
        data-koi-dragging={dragging ? '' : undefined}
        data-ghost={dragging && !drag.target ? '' : undefined}
        onPointerDown={handle ? undefined : onPress}
      >
        {children}
      </div>
      {dragging && !drag.keyboard &&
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

type DragHandleProps = {
  /** Size of the grip as any CSS length, e.g. '2rem'. It sets the font size, so the default dots and your own icon both scale. */
  size?: string
  /** Replaces the default dots with your own icon or text. */
  children?: ReactNode
  /** Place it anywhere in the item with your own class or style, e.g. position: absolute; top: 0; right: 0. */
  className?: string
  style?: React.CSSProperties
  label?: string
}

/** The grip that picks up its Draggable. Put it anywhere inside the item; the Draggable needs `handle`. */
export function DragHandle({ size = '1.25rem', children = '⠿', className, style, label = 'Drag' }: DragHandleProps) {
  const onPress = useContext(HandleContext)
  return (
    <span
      className={['koi-drag-handle', className].filter(Boolean).join(' ')}
      style={{ fontSize: size, ...style }}
      role="img"
      aria-label={label}
      onPointerDown={onPress}
    >
      {children}
    </span>
  )
}
