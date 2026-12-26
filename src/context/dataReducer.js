import { fallbackFor } from '../data/categories'

const upsert = (list, item) =>
  list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list]

export function dataReducer(state, action) {
  switch (action.type) {
    case 'replace':
      return action.data
    case 'patch':
      return { ...state, ...action.values }
    case 'saveTransaction':
      return { ...state, transactions: upsert(state.transactions, action.item).sort((a, b) => b.date.localeCompare(a.date)) }
    case 'deleteTransaction':
      return { ...state, transactions: state.transactions.filter((t) => t.id !== action.id) }
    case 'saveCategory':
      return {
        ...state,
        categories: state.categories.some((c) => c.id === action.item.id)
          ? upsert(state.categories, action.item)
          : [...state.categories, action.item],
      }
    case 'deleteCategory': {
      const removed = state.categories.find((c) => c.id === action.id)
      return {
        ...state,
        categories: state.categories.filter((c) => c.id !== action.id),
        budgets: state.budgets.filter((b) => b.category !== action.id),
        transactions: state.transactions.map((t) =>
          t.category === action.id ? { ...t, category: fallbackFor[removed.type] } : t,
        ),
      }
    }
    case 'saveBudget':
      return {
        ...state,
        budgets: [...state.budgets.filter((b) => b.category !== action.item.category), action.item],
      }
    case 'deleteBudget':
      return { ...state, budgets: state.budgets.filter((b) => b.category !== action.category) }
    default:
      return state
  }
}
