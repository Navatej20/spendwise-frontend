// Made-up data for demonstration. It is built relative to today's date, so the
// dashboard always shows the latest six months and never future transactions.
import { addMonths, toDateKey } from '../utils/date'
import { defaultCategories } from './categories'

const sampleBudgets = [
  { category: 'food', limit: 8000_00 },
  { category: 'transport', limit: 3000_00 },
  { category: 'shopping', limit: 5000_00 },
  { category: 'bills', limit: 4500_00 },
  { category: 'entertainment', limit: 2500_00 },
  { category: 'health', limit: 2000_00 },
]

// [day of month, title, category, rupees]
const template = [
  [1, 'Monthly salary', 'salary', 52000],
  [2, 'House rent', 'rent', 14000],
  [3, 'Grocery run', 'food', 2350],
  [4, 'Metro card recharge', 'transport', 800],
  [5, 'Electricity bill', 'bills', 1840],
  [7, 'Movie tickets', 'entertainment', 640],
  [8, 'Dinner with friends', 'food', 1280],
  [9, 'Broadband plan', 'bills', 999],
  [10, 'Online course', 'education', 1499],
  [11, 'Running shoes', 'shopping', 3200],
  [12, 'Freelance website work', 'freelance', 8500],
  [13, 'Pharmacy', 'health', 460],
  [14, 'Cab rides', 'transport', 720],
  [15, 'Vegetables and fruit', 'food', 940],
  [17, 'Streaming subscriptions', 'entertainment', 649],
  [18, 'Mobile recharge', 'bills', 719],
  [19, 'Winter jacket', 'shopping', 2440],
  [21, 'Grocery run', 'food', 1760],
  [22, 'Fuel', 'transport', 600],
  [24, 'Lunch order', 'food', 520],
  [25, 'Concert pass', 'entertainment', 800],
  [27, 'Weekend snacks', 'food', 380],
]

// Month-to-month variation, oldest first. The current month uses the template as is.
const variation = [0.82, 1.08, 0.9, 1.15, 0.93, 1]

function buildSampleTransactions(today = new Date()) {
  const todayKey = toDateKey(today)

  return variation
    .flatMap((factor, i) => {
      const month = addMonths(today, i - variation.length + 1)
      return template.map(([day, title, category, amount], j) => {
        const fixed = category === 'salary' || category === 'rent'
        const wobble = fixed ? 1 : category === 'freelance' ? [0.6, 1.2, 0, 0.9, 0.7, 1][i] : factor + ((j % 3) - 1) * (i === 5 ? 0 : 0.07)
        return {
          id: `sample-${i}-${j}`,
          date: toDateKey(new Date(month.getFullYear(), month.getMonth(), day)),
          title,
          category,
          type: category === 'salary' || category === 'freelance' ? 'income' : 'expense',
          amount: wobble === 1 ? amount * 100 : Math.round((amount * wobble) / 10) * 1000,
        }
      })
    })
    .filter((t) => t.amount > 0 && t.date <= todayKey)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export const createEmptyData = () => ({
  transactions: [],
  categories: defaultCategories,
  budgets: [],
  openingBalance: 0,
  currency: 'INR',
  read: [],
})

export const createDemoData = () => ({
  ...createEmptyData(),
  transactions: buildSampleTransactions(),
  budgets: sampleBudgets,
  openingBalance: 25000_00,
})
