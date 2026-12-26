import { useId } from 'react'
import { controlClass, Field } from './Field'

export function Input({ label, error, id, ...props }) {
  const autoId = useId()
  const inputId = id ?? autoId
  return (
    <Field id={inputId} label={label} error={error}>
      <input
        id={inputId}
        className={controlClass}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
    </Field>
  )
}
