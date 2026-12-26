import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { formatMoney } from '../../utils/money'

const bar = { ok: 'bg-emerald-500', near: 'bg-amber-500', over: 'bg-rose-500' }

export function BudgetCard({ budget, category, onEdit, onDelete }) {
  const { name, icon: Icon, color } = category
  const percent = Math.round(budget.ratio * 100)
  const difference = formatMoney(Math.abs(budget.limit - budget.spent))

  return (
    <Card>
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-raised" style={{ color }}><Icon className="size-5" /></span>
        <h2 className="mr-auto font-bold">{name}</h2>
        <Button variant="ghost" size="icon" aria-label={`Edit ${name} budget`} onClick={onEdit}><Pencil className="size-4" /></Button>
        <Button variant="ghost" size="icon" aria-label={`Remove ${name} budget`} onClick={onDelete}><Trash2 className="size-4" /></Button>
      </div>
      <p className="mt-4 text-2xl font-extrabold">{formatMoney(budget.spent)}</p>
      <p className="text-sm text-muted">of {formatMoney(budget.limit)}, {percent}% used</p>
      <div role="progressbar" aria-label={`${name} budget used`} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="mt-3 h-2 overflow-hidden rounded-full bg-raised">
        <div className={`h-full rounded-full ${bar[budget.state]}`} style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>
      <p className={`mt-2 text-sm ${budget.state === 'over' ? 'font-semibold text-expense' : 'text-muted'}`}>
        {budget.state === 'over' ? `Over by ${difference}` : `${difference} left${budget.state === 'near' ? ', almost used' : ''}`}
      </p>
    </Card>
  )
}
