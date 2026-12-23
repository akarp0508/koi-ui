import { useEffect, useId, useRef, type ReactNode } from 'react'

type DrawerProps = {
  open: boolean
  title: string
  onClose: () => void
  /** Text for the close button, for screen readers. */
  closeLabel?: string
  children: ReactNode
}

/**
 * A side panel that slides over the right edge of the page (the whole screen on a phone). Unlike a
 * Modal it does not block the page: the content behind stays visible and usable. Escape closes it.
 */
export function Drawer({ open, title, onClose, closeLabel = 'Close', children }: DrawerProps) {
  const titleId = useId()
  const panel = useRef<HTMLElement>(null)

  // Focus moves into the panel when it opens and back to where it was when it closes.
  useEffect(() => {
    if (!open) return
    const before = document.activeElement as HTMLElement | null
    panel.current?.focus()
    return () => before?.focus?.()
  }, [open])

  if (!open) return null
  return (
    <aside
      ref={panel}
      className="koi-drawer-panel"
      role="complementary"
      aria-labelledby={titleId}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          onClose()
        }
      }}
    >
      <header>
        <h2 id={titleId}>{title}</h2>
        <button className="koi-drawer-close" aria-label={closeLabel} onClick={onClose}>×</button>
      </header>
      <div className="koi-drawer-body">{children}</div>
    </aside>
  )
}
