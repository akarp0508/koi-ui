import { useEffect, useRef, useState } from 'react'
import { Button } from '../Button/Button'
import { Field } from '../Form/Field'
import { Input } from '../Form/controls'

type CopyFieldProps = {
  label: string
  value: string
  hint?: string
}

/** A read-only value with a Copy button, for things people paste elsewhere (an address, a token, a command). */
export function CopyField({ label, value, hint }: CopyFieldProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      return // clipboard not allowed: the value stays selectable in the field
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Field label={label} hint={hint}>
      <div className="koi-copy-field">
        <Input readOnly value={value} onFocus={(event) => event.currentTarget.select()} />
        <Button size="small" onClick={copy}>{copied ? 'Copied' : 'Copy'}</Button>
      </div>
    </Field>
  )
}
