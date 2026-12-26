import { PiggyBank, Plus } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { BudgetCard } from '../features/budgets/BudgetCard'
import { BudgetModal } from '../features/budgets/BudgetModal'
import { useData } from '../hooks/useData'
import { useToast } from '../hooks/useToast'
import { monthName, toMonthKey } from '../utils/date'
import { budgetStatus, inMonth } from '../utils/finance'
import { formatMoney } from '../utils/money'

export default function Budgets() {
  const { today, transactions, budgets, categories, categoryMap, dispatch } = useData()
  const toast = useToast()
  const current = toMonthKey(today)
  const [month, setMonth] = useState(current)
  const [form, setForm] = useState({ open: false })
  const [removing, setRemoving] = useState(null)

  const months = [...new Set([current, ...transactions.map((t) => t.date.slice(0, 7))])].sort().reverse()
  const rows = budgetStatus(budgets, inMonth(transactions, month))
  const limit = rows.reduce((n, b) => n + b.limit, 0)
  const spent = rows.reduce((n, b) => n + b.spent, 0)
  const free = categories.filter((c) => c.type === 'expense' && !budgets.some((b) => b.category === c.id))

  const add = free.length > 0 && (
    <Button onClick={() => setForm({ open: true })}>
      <Plus className="size-4" />
      Add budget
    </Button>
  )

  return (
    <>
      <PageHeader title="Budgets" description="A monthly limit for each category. Limits repeat every month." action={add} />

      {rows.length === 0 ? (
        <Card>
          <EmptyState icon={PiggyBank} title="No budgets yet" description="Set a limit for a category to see how much is left." action={add} />
        </Card>
      ) : (
        <>
          <Card className="mb-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-wrap gap-8">
                {[['Budgeted', limit], ['Spent', spent], [spent > limit ? 'Over by' : 'Left', Math.abs(limit - spent)]].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-sm text-muted">{label}</p>
                    <p className={`text-2xl font-extrabold ${label === 'Over by' ? 'text-expense' : ''}`}>{formatMoney(value)}</p>
                  </div>
                ))}
              </div>
              <div className="w-48">
                <Select label="Month" value={month} onChange={(e) => setMonth(e.target.value)}>
                  {months.map((m) => <option key={m} value={m}>{monthName(m, 'long')} {m.slice(0, 4)}</option>)}
                </Select>
              </div>
            </div>
          </Card>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {rows.map((b) => (
              <BudgetCard key={b.category} budget={b} category={categoryMap[b.category]} onEdit={() => setForm({ open: true, budget: b })} onDelete={() => setRemoving(b)} />
            ))}
          </div>
        </>
      )}

      <BudgetModal open={form.open} budget={form.budget} options={free} onClose={() => setForm({ open: false })} />
      <ConfirmDialog
        open={Boolean(removing)}
        onClose={() => setRemoving(null)}
        title="Remove budget?"
        message={removing && `The ${categoryMap[removing.category].name} limit will be removed. Your transactions stay.`}
        confirmLabel="Remove"
        onConfirm={() => {
          dispatch({ type: 'deleteBudget', category: removing.category })
          toast('Budget removed')
        }}
      />
    </>
  )
}
