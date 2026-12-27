import { Children, createContext, isValidElement, useContext, useId, type ReactNode } from 'react'
import { DragDropProvider } from '../DragDrop/DragDrop'
import { Dock } from '../DragDrop/Dock'
import { Draggable } from '../DragDrop/Draggable'

type NavGroupProps = {
  title: string
  /**
   * Makes the items that have an `id` sortable: dragged by a grip at their left (shown on hover, always on
   * touch screens) or moved with Alt+Up / Alt+Down. Gets the moved item's id and its new place among the
   * others (0 = first). Items without an id stay after the sortable ones, e.g. "+ New board".
   */
  onMove?: (id: string, index: number) => void
  /** The grip's name for screen readers, given the item's text. Default "Move <text>". */
  gripLabel?: (text: string) => string
  children: ReactNode
}

/** What a sortable NavItem needs from its group. */
type SortableNav = {
  /** Moves an item one place up (-1) or down (+1). */
  moveBy: (id: string, step: -1 | 1) => void
  gripLabel: (text: string) => string
}

export const SortableNavContext = createContext<SortableNav | undefined>(undefined)
export const useSortableNav = () => useContext(SortableNavContext)

/** The text of an item for its grip and drag announcements: its children when they are text. */
const textOf = (node: ReactNode): string => (typeof node === 'string' || typeof node === 'number' ? String(node) : '')

/**
 * A titled group of NavItems, e.g. "Boards". On a phone the title is hidden and the items join the bottom bar.
 * With `onMove` its items can be reordered: `<NavGroup title="Boards" onMove={(id, index) => …}><NavItem id={board.id} …>`.
 */
export function NavGroup({ title, onMove, gripLabel = (text) => `Move ${text}`, children }: NavGroupProps) {
  const dockId = useId()
  if (!onMove) {
    return (
      <div className="koi-nav-group" role="group" aria-label={title}>
        <span className="koi-nav-title">{title}</span>
        {children}
      </div>
    )
  }

  const items = Children.toArray(children)
  const sortable = items.filter((child) => isValidElement<{ id?: string }>(child) && child.props.id)
  const rest = items.filter((child) => !sortable.includes(child))
  const ids = sortable.map((child) => (child as React.ReactElement<{ id: string }>).props.id)
  const moveBy = (id: string, step: -1 | 1) => {
    const index = ids.indexOf(id) + step
    if (index >= 0 && index < ids.length) onMove(id, index)
  }

  return (
    <div className="koi-nav-group" role="group" aria-label={title}>
      <span className="koi-nav-title">{title}</span>
      <SortableNavContext value={{ moveBy, gripLabel }}>
        <DragDropProvider onMove={(move) => onMove(move.id, move.index)}>
          <Dock id={dockId} label={title} className="koi-nav-dock">
            {sortable.map((child) => {
              const { id, children: text } = (child as React.ReactElement<{ id: string; children?: ReactNode }>).props
              return (
                <Draggable key={id} id={id} type="koi-nav-item" dock={dockId} label={textOf(text) || id} handle keyboard={false}>
                  {child}
                </Draggable>
              )
            })}
          </Dock>
        </DragDropProvider>
      </SortableNavContext>
      {rest}
    </div>
  )
}
