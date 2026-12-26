import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { useData } from '../../hooks/useData'
import { budgetStatus } from '../../utils/finance'
import { formatMoney } from '../../utils/money'

const bar = { ok: 'bg-emerald-500', near: 'bg-amber-500', over: 'bg-rose-500' }

export function BudgetOverview({ budgets, transactions, className }) {
  const { categoryMap: categories } = useData()
  return (
    <Card title="Budgets this month" className={className}>
      {budgets.length === 0 && <p className="text-sm text-muted">No budgets yet. Set a limit to track a category.</p>}
      <ul className="space-y-4">
        {budgetStatus(budgets, transactions).map((b) => {
          const { name } = categories[b.category]
          const difference = formatMoney(Math.abs(b.limit - b.spent))
          return (
            <li key={b.category}>
              <div className="mb-1.5 flex justify-between gap-3 text-sm">
                <span className="font-semibold">{name}</span>
                <span className="text-muted">{formatMoney(b.spent)} of {formatMoney(b.limit)}</span>
              </div>
              <div role="progressbar" aria-label={`${name} budget used`} aria-valuenow={Math.round(b.ratio * 100)} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-raised">
                <div className={`h-full rounded-full ${bar[b.state]}`} style={{ width: `${Math.min(b.ratio, 1) * 100}%` }} />
              </div>
              <p className={`mt-1 text-xs ${b.state === 'over' ? 'font-semibold text-expense' : 'text-muted'}`}>
                {b.state === 'over' ? `Over by ${difference}` : `${difference} left${b.state === 'near' ? ', almost used' : ''}`}
              </p>
            </li>
          )
        })}
      </ul>
      <Link to="/budgets" className="mt-4 inline-block text-sm font-semibold text-accent">Manage budgets</Link>
    </Card>
  )
}
