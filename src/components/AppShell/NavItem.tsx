import type { ComponentProps, ReactNode } from 'react'
import { DragHandle } from '../DragDrop/Draggable'
import { useSortableNav } from './NavGroup'

type NavItemProps = ComponentProps<'a'> & {
  active?: boolean
  /** Optional icon shown before the label (any element, e.g. an inline SVG). Apps bring their own. */
  icon?: ReactNode
}

/**
 * One navigation link. Plain <a>, so it works with any router: pass its href or wrap onClick.
 * In a NavGroup with `onMove`, an item with an `id` gets a grip at its right end and moves with Alt+Up / Alt+Down.
 */
export function NavItem({ active, icon, className, children, onKeyDown, ...props }: NavItemProps) {
  const sortable = useSortableNav()
  const id = sortable && props.id

  return (
    <a
      {...props}
      className={['koi-nav-item', id && 'koi-nav-item-sortable', className].filter(Boolean).join(' ')}
      aria-current={active ? 'page' : undefined}
      aria-keyshortcuts={id ? 'Alt+ArrowUp Alt+ArrowDown' : undefined}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (!id || !event.altKey || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return
        event.preventDefault()
        sortable.moveBy(id, event.key === 'ArrowUp' ? -1 : 1)
      }}
    >
      {id && (
        // For the mouse and touch only: hidden from screen readers, which move the item with Alt+Up / Alt+Down
        // (aria-keyshortcuts), so the link's name stays its text. A click on the grip must not follow the link.
        <span className="koi-nav-grip" aria-hidden="true" onClick={(event) => event.preventDefault()}>
          <DragHandle size="1rem" />
        </span>
      )}
      {icon && <span className="koi-nav-icon" aria-hidden="true">{icon}</span>}
      <span className="koi-nav-label">{children}</span>
    </a>
  )
}
