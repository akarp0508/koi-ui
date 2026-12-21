import { Children, isValidElement, useEffect, useRef, type ReactNode } from 'react'
import { useDrag } from './DragDrop'
import type { DockRules } from './dragRules'

type DockProps = DockRules & {
  /** Unique name; it comes back in the move as fromDock / toDock. */
  id: string
  /** Draggable items. They must be direct children, because their order sets the drop position. */
  children: ReactNode
  className?: string
}

/** A place that takes Draggables, optionally only some types and only up to a limit. */
export function Dock({ id, accepts, max, children, className }: DockProps) {
  const { drag, registerDock } = useDrag()
  const element = useRef<HTMLDivElement>(null)

  useEffect(() => registerDock(id, { element: element.current!, accepts, max }), [id, accepts, max, registerDock])

  // Insert the dashed slot at the drop position, counting only items that are not being dragged
  const slot = drag?.target?.dockId === id ? drag.target.index : undefined
  const content: ReactNode[] = []
  let position = 0
  Children.toArray(children).forEach((child) => {
    const dragged = isValidElement<{ id?: string }>(child) && child.props.id === drag?.id
    if (!dragged && position === slot) content.push(<div key="koi-slot" className="koi-slot" style={{ height: drag!.height }} />)
    if (!dragged) position++
    content.push(child)
  })
  if (slot !== undefined && slot >= position) content.push(<div key="koi-slot" className="koi-slot" style={{ height: drag!.height }} />)

  const state = drag?.hoverDock?.id === id ? (drag.hoverDock.accepted ? 'accepting' : 'refusing') : undefined

  return (
    <div ref={element} className={['koi-dock', className].filter(Boolean).join(' ')} data-dock-state={state}>
      {content}
    </div>
  )
}
