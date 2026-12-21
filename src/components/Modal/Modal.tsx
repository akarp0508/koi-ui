import { useEffect, useId, useRef, type ReactNode } from 'react'

type ModalProps = {
  open: boolean
  title: string
  /** Called when the user closes it (Escape, a click outside, or the close button). */
  onClose: () => void
  /** Text for the close button, so the app controls the language. */
  closeLabel?: string
  /** Replaces the default Close button, e.g. Cancel plus a confirm Button. Call onClose yourself where needed. */
  actions?: ReactNode
  children: ReactNode
}

/** A popup built on the native <dialog>, which gives focus handling and Escape for free. */
export function Modal({ open, title, onClose, closeLabel = 'Close', actions, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  // Generated, so two modals on one page never share an id
  const titleId = useId()

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) element.showModal()
    if (!open && element.open) element.close()
  }, [open])

  return (
    <dialog
      ref={dialog}
      className="koi-modal"
      aria-labelledby={titleId}
      onClose={onClose}
      // A click on the dialog itself (not its content) is a click on the backdrop
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <h2 id={titleId}>{title}</h2>
      {children}
      <div className="koi-modal-actions">{actions ?? <button onClick={onClose}>{closeLabel}</button>}</div>
    </dialog>
  )
}
