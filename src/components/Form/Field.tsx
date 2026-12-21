import { createContext, useContext, useId, type ReactNode } from 'react'

type FieldContext = { id: string; describedBy?: string; invalid: boolean }

const FieldContext = createContext<FieldContext | undefined>(undefined)

/** What a control inside a Field needs; undefined when the control is used on its own. */
export function useFieldContext() {
  return useContext(FieldContext)
}

type FieldProps = {
  label: string
  /** Quiet help text under the control. */
  hint?: string
  /** Error text, shown in red. Also marks the control invalid. */
  error?: string
  children: ReactNode
}

/**
 * A label, one control (Input, Select or Textarea) and its hint and error.
 * The control picks up its id and aria attributes from the Field, so screen readers read all of it.
 */
export function Field({ label, hint, error, children }: FieldProps) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined

  return (
    <FieldContext value={{ id, describedBy, invalid: Boolean(error) }}>
      <div className="koi-field">
        <label htmlFor={id}>{label}</label>
        {children}
        {hint && <span id={hintId} className="koi-field-hint">{hint}</span>}
        {error && <span id={errorId} className="koi-field-error">{error}</span>}
      </div>
    </FieldContext>
  )
}

/** Puts Fields side by side; they share the width equally. */
export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="koi-field-row">{children}</div>
}
