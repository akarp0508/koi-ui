import type { ComponentProps } from 'react'
import { useFieldContext } from './Field'

/** Props a control takes from its Field, unless the app sets them itself. */
function fieldProps(props: { id?: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling' }) {
  const field = useFieldContext()
  return {
    id: props.id ?? field?.id,
    'aria-describedby': props['aria-describedby'] ?? field?.describedBy,
    'aria-invalid': props['aria-invalid'] ?? (field?.invalid ? true : undefined),
  }
}

export function Input(props: ComponentProps<'input'>) {
  return <input {...props} {...fieldProps(props)} />
}

export function Textarea(props: ComponentProps<'textarea'>) {
  return <textarea {...props} {...fieldProps(props)} />
}

export function Select(props: ComponentProps<'select'>) {
  return <select {...props} {...fieldProps(props)} />
}
