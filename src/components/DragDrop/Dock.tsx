import { Children, isValidElement, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { useDrag } from './DragDrop'
import type { DockRules } from './dragRules'

type DockProps = DockRules & {
  /** Unique name; it comes back in the move as fromDock / toDock. */
  id: string
  /** Readable name for screen reader announcements, e.g. "Doing". Defaults to the id. */
  label?: string
  /** Items shown side by side, equal width like Columns (use `min` for their narrowest width). */
  min?: string
  /**
   * For a horizontal dock: on a phone each item takes this width, e.g. '100%' for one item per screen (or '85%'
   * so the next one peeks in), and each sideways swipe moves exactly one item. Without it a phone shows the
   * items like a wide screen, at least `min` wide.
   */
  phoneWidth?: string
  /** Draggable items. They must be direct children, because their order sets the drop position. */
  children: ReactNode
  className?: string
}

/** A place that takes Draggables, optionally only some types and only up to a limit. */
export function Dock({ id, label = id, accepts, max, direction = 'vertical', min = '10rem', phoneWidth, children, className }: DockProps) {
  const { drag, registerDock } = useDrag()
  const element = useRef<HTMLDivElement>(null)

  useEffect(() => registerDock(id, { element: element.current!, accepts, max, direction, label }), [id, label, accepts, max, direction, registerDock])

  // Where the dashed slot goes: the drop position, counting only items that are not being dragged
  const slot = drag?.target?.dockId === id ? drag.target.index : undefined
  const slotElement = useRef<HTMLDivElement>(null)
  const keyboardDrag = Boolean(drag?.keyboard)
  // With the keyboard the slot moves between rows; keep it on screen
  useEffect(() => {
    if (keyboardDrag) slotElement.current?.scrollIntoView({ block: 'nearest' })
  }, [keyboardDrag, slot])

  const horizontal = direction === 'horizontal'
  const content: ReactNode[] = []
  const makeSlot = () => (
    <div key="koi-slot" ref={slotElement} className="koi-slot" style={horizontal ? undefined : { height: drag!.height }}>
      {drag!.keyboard?.preview}
    </div>
  )
  let position = 0
  Children.toArray(children).forEach((child) => {
    const dragged = isValidElement<{ id?: string }>(child) && child.props.id === drag?.id
    if (!dragged && position === slot) content.push(makeSlot())
    if (!dragged) position++
    content.push(child)
  })
  if (slot !== undefined && slot >= position) content.push(makeSlot())

  const state = drag?.hoverDock?.id === id ? (drag.hoverDock.accepted ? 'accepting' : 'refusing') : undefined

  return (
    <div
      ref={element}
      // A horizontal dock lays itself out like Columns
      className={['koi-dock', horizontal && 'koi-columns', horizontal && phoneWidth && 'koi-columns-phone-snap', className].filter(Boolean).join(' ')}
      style={horizontal ? ({ '--koi-columns-min': min, '--koi-columns-phone': phoneWidth } as CSSProperties) : undefined}
      data-direction={direction}
      data-dock-state={state}
    >
      {content}
    </div>
  )
}
