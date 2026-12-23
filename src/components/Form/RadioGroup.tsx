import { useId } from 'react'

type Option<V extends string> = {
  value: V
  label: string
  /** Quiet help text under the label. */
  hint?: string
}

type RadioGroupProps<V extends string> = {
  /** Names the group, e.g. "Ask again". */
  label: string
  options: Option<V>[]
  value: V
  onChange: (value: V) => void
}

/** A set of radio buttons where exactly one is chosen, with the group's label above (a fieldset, so screen readers read it). */
export function RadioGroup<V extends string>({ label, options, value, onChange }: RadioGroupProps<V>) {
  const name = useId()

  return (
    <fieldset className="koi-radio-group">
      <legend>{label}</legend>
      {options.map((option) => (
        <div className="koi-check" key={option.value}>
          <label>
            <input type="radio" name={name} checked={option.value === value} onChange={() => onChange(option.value)} />
            <span>{option.label}</span>
          </label>
          {option.hint && <span className="koi-field-hint">{option.hint}</span>}
        </div>
      ))}
    </fieldset>
  )
}
