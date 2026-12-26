import { useState } from 'react'
import { compact, isClean } from '../utils/validation'

// Small helper for the account forms: values, field errors, a form error and a busy flag.
export function useForm(initial, validate, onSubmit) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  })

  const submit = async (e) => {
    e.preventDefault()
    const found = compact(validate(values))
    setErrors(found)
    setFormError('')
    if (!isClean(found)) return
    setBusy(true)
    try {
      await onSubmit(values, () => setValues(initial))
    } catch (error) {
      setFormError(error.message)
    } finally {
      setBusy(false)
    }
  }

  return { values, field, submit, formError, busy }
}
