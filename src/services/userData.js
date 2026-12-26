import { colors, defaultCategories, fallbackFor, icons } from '../data/categories'
import { createEmptyData } from '../data/sampleData'
import { parseDate, toDateKey } from '../utils/date'
import { currencies } from '../utils/money'
import { storage } from './storage'

export function loadData(userId) {
  const key = `data:${userId}`
  const stored = storage.get(key)
  if (stored === null) {
    storage.keepCopy(key) // does nothing for a brand new account
    return createEmptyData()
  }
  try {
    const read = Array.isArray(stored.read) ? stored.read : []
    return { ...parseBackup(JSON.stringify(stored)), read }
  } catch {
    storage.keepCopy(key)
    return createEmptyData()
  }
}
export const saveData = (userId, data) => storage.set(`data:${userId}`, data)

const isText = (v) => typeof v === 'string' && v.trim() !== ''
const isAmount = (v) => Number.isInteger(v) && v >= 0
// Also rejects impossible dates such as 2026-02-31.
const isDate = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && toDateKey(parseDate(v)) === v

// Checks an imported backup before it replaces anything.
export function parseBackup(text) {
  const fail = () => {
    throw new Error('This is not a valid SpendWise backup file.')
  }
  let data
  try {
    data = JSON.parse(text)
  } catch {
    fail()
  }
  if (!Array.isArray(data?.transactions) || !Array.isArray(data.categories) || !Array.isArray(data.budgets)) fail()

  const categoriesOk = data.categories.every(
    (c) => isText(c?.id) && isText(c.name) && Object.hasOwn(fallbackFor, c.type) && Object.hasOwn(icons, c.icon) && colors.includes(c.color),
  )
  if (!categoriesOk) fail()
  const missing = defaultCategories.filter((d) => d.id in { other: 1, 'other-income': 1 } && !data.categories.some((c) => c.id === d.id))
  const categories = [...data.categories, ...missing]
  const typeOf = new Map(categories.map((c) => [c.id, c.type]))

  const transactionsOk = data.transactions.every(
    (t) => isText(t?.id) && isText(t.title) && isDate(t.date) && isAmount(t.amount) && typeOf.get(t.category) === t.type,
  )
  const budgetsOk = data.budgets.every((b) => typeOf.get(b?.category) === 'expense' && isAmount(b.limit) && b.limit > 0)
  if (!transactionsOk || !budgetsOk || !Number.isInteger(data.openingBalance)) fail()

  return {
    ...createEmptyData(),
    transactions: [...data.transactions].sort((a, b) => b.date.localeCompare(a.date)),
    categories,
    budgets: data.budgets,
    openingBalance: data.openingBalance,
    currency: Object.hasOwn(currencies, data.currency) ? data.currency : 'INR',
  }
}
