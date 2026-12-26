export function FormError({ message }) {
  return message ? <p role="alert" className="rounded-lg border border-expense px-3 py-2 text-sm text-expense">{message}</p> : null
}
