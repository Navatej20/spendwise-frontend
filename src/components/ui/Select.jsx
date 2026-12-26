import { useId } from 'react'
import { controlClass, Field } from './Field'

export function Select({ label, error, id, children, ...props }) {
  const autoId = useId()
  const selectId = id ?? autoId
  return (
    <Field id={selectId} label={label} error={error}>
      <select
        id={selectId}
        className={controlClass}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${selectId}-error` : undefined}
        {...props}
      >
        {children}
      </select>
    </Field>
  )
}
