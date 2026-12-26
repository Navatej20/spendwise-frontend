import { useEffect, useMemo, useReducer, useState } from 'react'
import { icons } from '../data/categories'
import { useToast } from '../hooks/useToast'
import { loadData, saveData } from '../services/userData'
import { setCurrency } from '../utils/money'
import { DataContext } from './data-context'
import { dataReducer } from './dataReducer'

export function DataProvider({ userId, children }) {
  const [data, dispatch] = useReducer(dataReducer, userId, loadData)
  const [today, setToday] = useState(() => new Date())
  const toast = useToast()
  setCurrency(data.currency)

  useEffect(() => {
    if (!saveData(userId, data)) toast('Could not save. Browser storage is full or blocked.', 'error')
  }, [userId, data, toast])

  useEffect(() => {
    const refresh = () => setToday((old) => (old.toDateString() === new Date().toDateString() ? old : new Date()))
    window.addEventListener('focus', refresh)
    const timer = setInterval(refresh, 60_000)
    return () => {
      window.removeEventListener('focus', refresh)
      clearInterval(timer)
    }
  }, [])

  useEffect(() => {
    const sync = (e) => e.key === `spendwise:data:${userId}` && e.newValue && dispatch({ type: 'replace', data: loadData(userId) })
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [userId])

  const value = useMemo(() => {
    const categoryMap = Object.fromEntries(
      data.categories.map((c) => [
        c.id,
        { ...c, icon: icons[c.icon] ?? icons.shapes, iconKey: c.icon, color: `var(--cat-${c.color})`, order: c.color },
      ]),
    )
    return { ...data, today, categoryMap, dispatch }
  }, [data, today])

  return <DataContext value={value}>{children}</DataContext>
}
