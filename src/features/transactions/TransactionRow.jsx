import { useData } from '../../hooks/useData'
import { formatDate } from '../../utils/date'
import { formatMoney } from '../../utils/money'

export function TransactionRow({ transaction: t }) {
  const { categoryMap } = useData()
  const { name, icon: Icon, color } = categoryMap[t.category]
  const income = t.type === 'income'
  return (
    <span className="flex w-full items-center gap-3 text-left">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-raised max-[360px]:hidden" style={{ color }}>
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">{t.title}</span>
        <span className="block text-xs text-muted">{name}, {formatDate(t.date)}</span>
      </span>
      <span className={`max-w-[45%] text-right text-sm font-bold wrap-anywhere ${income ? 'text-income' : ''}`}>
        {income ? '+' : '−'}{formatMoney(t.amount)}
      </span>
    </span>
  )
}
