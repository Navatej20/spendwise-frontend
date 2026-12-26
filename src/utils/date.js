// Dates are stored as local "YYYY-MM-DD" strings. toISOString() is avoided
// because it converts to UTC and can shift the day (e.g. before 5:30 am in India).
const pad = (n) => String(n).padStart(2, '0')

export const toDateKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
export const toMonthKey = (date) => toDateKey(date).slice(0, 7)
export const addMonths = (date, n) => new Date(date.getFullYear(), date.getMonth() + n, 1)
export const parseDate = (key) => {
  const [y, m, d = 1] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const formatDate = (key) => {
  const date = parseDate(key)
  const year = date.getFullYear() === new Date().getFullYear() ? undefined : 'numeric'
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year })
}
export const monthName = (key, month = 'short') => parseDate(key).toLocaleDateString('en-IN', { month })
