import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from '../Button/Button'
import { RadioGroup } from '../Form/RadioGroup'
import { Modal } from '../Modal/Modal'

type ConfirmDialogProps<V extends string> = {
  open: boolean
  title: string
  /** The sentence that says what will happen, e.g. `Delete card "Write docs"`. */
  summary: ReactNode
  /** Technical details, hidden until the person expands "Details". */
  details?: ReactNode
  /** An extra choice shown as radio buttons under the summary, e.g. how long to remember the answer. */
  choice?: { label: string; options: { value: V; label: string; hint?: string }[]; defaultValue: V }
  confirmLabel?: string
  rejectLabel?: string
  /** Makes the confirm button red, for destructive actions. */
  danger?: boolean
  /** Called with the chosen option (if there is a `choice`). The caller closes the dialog. */
  onConfirm: (choice: V | undefined) => void
  /** Called for the reject button, Escape and a click outside. The caller closes the dialog. */
  onReject: () => void
}

/**
 * A question with two answers, such as approving an action. Pass a new `key` for each question, so the
 * choice starts from its default again. Reject, Escape and a click outside all reject, exactly once.
 */
export function ConfirmDialog<V extends string = string>({
  open, title, summary, details, choice, confirmLabel = 'Approve', rejectLabel = 'Reject', danger, onConfirm, onReject,
}: ConfirmDialogProps<V>) {
  const [chosen, setChosen] = useState<V | undefined>(choice?.defaultValue)
  // The Modal also reports closing after we close it ourselves, so remember that an answer was given.
  const answered = useRef(false)
  useEffect(() => {
    if (open) answered.current = false
  }, [open])

  const reject = () => {
    if (answered.current) return
    answered.current = true
    onReject()
  }
  const confirm = () => {
    if (answered.current) return
    answered.current = true
    onConfirm(choice ? chosen : undefined)
  }

  return (
    <Modal
      open={open}
      title={title}
      onClose={reject}
      actions={
        <>
          <Button onClick={reject}>{rejectLabel}</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={confirm}>{confirmLabel}</Button>
        </>
      }
    >
      <p className="koi-confirm-summary">{summary}</p>
      {details && (
        <details className="koi-confirm-details">
          <summary>Details</summary>
          {details}
        </details>
      )}
      {choice && <RadioGroup label={choice.label} options={choice.options} value={chosen ?? choice.defaultValue} onChange={setChosen} />}
    </Modal>
  )
}
