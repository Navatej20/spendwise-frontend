import { addMonths, parseDate, toMonthKey } from './date'

export const sum = (list) => list.reduce((total, t) => total + t.amount, 0)

export function totals(transactions) {
  const income = sum(transactions.filter((t) => t.type === 'income'))
  const expense = sum(transactions.filter((t) => t.type === 'expense'))
  return { income, expense, net: income - expense }
}

export const inMonth = (transactions, monthKey) => transactions.filter((t) => t.date.startsWith(monthKey))

export function percentChange(now, before) {
  return before ? Math.round(((now - before) / before) * 100) : null
}

export function monthlySeries(transactions, openingBalance, today, count = 6) {
  return Array.from({ length: count }, (_, i) => {
    const month = toMonthKey(addMonths(today, i - count + 1))
    const { income, expense } = totals(inMonth(transactions, month))
    const balance = openingBalance + totals(transactions.filter((t) => t.date.slice(0, 7) <= month)).net
    return { month, income, expense, balance }
  })
}

export function spendByCategory(transactions) {
  const result = {}
  for (const t of transactions) {
    if (t.type === 'expense') result[t.category] = (result[t.category] ?? 0) + t.amount
  }
  return result
}

export function budgetStatus(budgets, transactions) {
  const spent = spendByCategory(transactions)
  return budgets
    .map((b) => {
      const used = spent[b.category] ?? 0
      const ratio = used / b.limit
      const state = ratio > 1 ? 'over' : ratio >= 0.8 ? 'near' : 'ok'
      return { ...b, spent: used, ratio, state }
    })
    .sort((a, b) => b.ratio - a.ratio)
}

// Running total of spending per day, for this month and last month.
export function spendingPace(transactions, today) {
  const current = toMonthKey(today)
  const previous = toMonthKey(addMonths(today, -1))
  const running = (month, day) =>
    sum(transactions.filter((t) => t.type === 'expense' && t.date.startsWith(month) && Number(t.date.slice(8)) <= day))
  const daysIn = (offset) => new Date(today.getFullYear(), today.getMonth() + offset, 0).getDate()
  const lastDay = Math.max(daysIn(1), daysIn(0))

  return Array.from({ length: lastDay }, (_, i) => ({
    day: i + 1,
    current: i + 1 <= today.getDate() ? running(current, i + 1) : null,
    previous: running(previous, i + 1),
  }))
}

// Month keys from one date to another, limited to the latest 24 so charts stay readable.
export function monthsBetween(from, to) {
  const months = []
  for (let d = parseDate(from.slice(0, 7)); toMonthKey(d) <= to.slice(0, 7); d = addMonths(d, 1)) {
    months.push(toMonthKey(d))
  }
  return months.slice(-24)
}

// 'near' or 'over' when a saved expense leaves its category's budget there, else null.
export function budgetWarning(budgets, transactions, item) {
  const budget = budgets.find((b) => b.category === item.category)
  if (item.type !== 'expense' || !budget) return null
  const others = transactions.filter((t) => t.id !== item.id)
  const [status] = budgetStatus([budget], inMonth([...others, item], item.date.slice(0, 7)))
  return status.state === 'ok' ? null : status.state
}
