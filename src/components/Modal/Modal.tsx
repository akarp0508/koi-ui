import { useEffect, useRef, type ReactNode } from 'react'

type ModalProps = {
  open: boolean
  title: string
  /** Called when the user closes it (Escape, a click outside, or the close button). */
  onClose: () => void
  /** Text for the close button, so the app controls the language. */
  closeLabel?: string
  children: ReactNode
}

/** A popup built on the native <dialog>, which gives focus handling and Escape for free. */
export function Modal({ open, title, onClose, closeLabel = 'Close', children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)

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
      aria-labelledby="koi-modal-title"
      onClose={onClose}
      // A click on the dialog itself (not its content) is a click on the backdrop
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <h2 id="koi-modal-title">{title}</h2>
      {children}
      <div className="koi-modal-actions">
        <button onClick={onClose}>{closeLabel}</button>
      </div>
    </dialog>
  )
}
