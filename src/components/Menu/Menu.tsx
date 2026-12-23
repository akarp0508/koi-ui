import { createContext, useContext, useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { Button } from '../Button/Button'

type MenuProps = {
  /** The button's accessible name, e.g. "Board options" (it shows only "⋯"). */
  label: string
  /** Replaces the button's content (default "⋯"). */
  trigger?: ReactNode
  /** The `MenuItem`s. */
  children: ReactNode
}

type MenuItemProps = {
  onSelect: () => void
  /** For destructive actions: shown in the danger colour. */
  danger?: boolean
  children: ReactNode
}

/** Gap between the button and the list, and the least space kept to the screen edge, in pixels. */
const GAP = 4
const EDGE = 8

/** Lets an item close the menu it is in. */
const CloseMenu = createContext<() => void>(() => {})

/** Puts the list under the button, left-aligned; moves it left or up when it would leave the screen. */
function place(list: HTMLElement, button: HTMLElement) {
  const anchor = button.getBoundingClientRect()
  const { width, height } = list.getBoundingClientRect()
  let left = anchor.left
  if (left + width > innerWidth - EDGE) left = anchor.right - width
  let top = anchor.bottom + GAP
  if (top + height > innerHeight - EDGE && anchor.top - GAP - height >= EDGE) top = anchor.top - GAP - height
  list.style.left = `${Math.max(EDGE, left)}px`
  list.style.top = `${top}px`
}

const items = (list: HTMLElement) => [...list.querySelectorAll<HTMLElement>('[role="menuitem"]')]

/**
 * A button that opens a small list of actions. Built on the browser's popover: a click outside or Escape
 * closes it, and the button toggles it. Choosing an item closes it too; the arrow keys move between items.
 */
export function Menu({ label, trigger = '⋯', children }: MenuProps) {
  const id = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  // On opening: place the list and put the focus on its first item.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const onToggle = (event: Event) => {
      if ((event as ToggleEvent).newState !== 'open') return
      place(list, buttonRef.current!)
      items(list)[0]?.focus()
    }
    list.addEventListener('toggle', onToggle)
    return () => list.removeEventListener('toggle', onToggle)
  }, [])

  const onKeyDown = (event: KeyboardEvent) => {
    const all = items(listRef.current!)
    const at = all.indexOf(document.activeElement as HTMLElement)
    const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: all.length - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    all[(next + all.length) % all.length]?.focus()
  }

  return (
    <>
      <Button ref={buttonRef} variant="icon" aria-label={label} aria-haspopup="menu" popoverTarget={id}>
        {trigger}
      </Button>
      <div ref={listRef} id={id} popover="auto" role="menu" aria-label={label} className="koi-menu" onKeyDown={onKeyDown}>
        <CloseMenu.Provider value={() => listRef.current?.hidePopover()}>{children}</CloseMenu.Provider>
      </div>
    </>
  )
}

/** One action in a `Menu`. */
export function MenuItem({ onSelect, danger, children }: MenuItemProps) {
  const close = useContext(CloseMenu)
  return (
    <button
      type="button"
      role="menuitem"
      className={danger ? 'koi-menu-item koi-menu-item-danger' : 'koi-menu-item'}
      onClick={() => {
        close()
        onSelect()
      }}
    >
      {children}
    </button>
  )
}
