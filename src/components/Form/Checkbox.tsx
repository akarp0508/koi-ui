import { useId, type ComponentProps } from 'react'

type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  label: string
  /** Quiet help text under the label. */
  hint?: string
}

/** A checkbox with its label, and an optional hint line under it. */
export function Checkbox({ label, hint, ...props }: CheckboxProps) {
  const hintId = `${useId()}-hint`

  return (
    <div className="koi-check">
      <label>
        <input {...props} type="checkbox" aria-describedby={hint ? hintId : props['aria-describedby']} />
        <span>{label}</span>
      </label>
      {hint && <span id={hintId} className="koi-field-hint">{hint}</span>}
    </div>
  )
}
