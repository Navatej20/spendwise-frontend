import { Banknote, Bell, TriangleAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useData } from '../../hooks/useData'
import { toMonthKey } from '../../utils/date'
import { budgetStatus, inMonth } from '../../utils/finance'
import { formatMoney } from '../../utils/money'
import { Popover } from '../ui/Popover'

function buildNotices({ today, budgets, transactions, categoryMap: categories }) {
  const month = toMonthKey(today)
  const current = inMonth(transactions, month)

  const alerts = budgetStatus(budgets, current)
    .filter((b) => b.state !== 'ok')
    .map((b) => ({
      id: `${month}-${b.category}-${b.state}`,
      icon: TriangleAlert,
      tone: b.state === 'over' ? 'text-expense' : 'text-amber-500',
      title: `${categories[b.category].name} budget ${b.state === 'over' ? 'exceeded' : 'almost used'}`,
      detail: `${formatMoney(b.spent)} of ${formatMoney(b.limit)} this month`,
      to: '/budgets',
    }))

  const salary = current.find((t) => t.category === 'salary')
  if (salary) {
    alerts.push({
      id: `${month}-salary`,
      icon: Banknote,
      tone: 'text-income',
      title: 'Salary received',
      detail: formatMoney(salary.amount),
      to: '/transactions',
    })
  }
  return alerts
}

export function Notifications() {
  const data = useData()
  const { read, dispatch } = data
  const notices = buildNotices(data)
  const unread = notices.filter((n) => !read.includes(n.id)).length

  const markAllRead = () => {
    dispatch({ type: 'patch', values: { read: notices.map((n) => n.id) } })
  }

  return (
    <Popover
      label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
      triggerClassName="relative grid size-10 place-items-center rounded-lg text-muted hover:bg-raised hover:text-ink"
      panelClassName="w-80 max-sm:fixed max-sm:inset-x-4 max-sm:top-16 max-sm:w-auto"
      trigger={
        <>
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute top-1 right-1 grid size-4 place-items-center rounded-full bg-rose-600 text-[10px] font-bold text-white">{unread}</span>
          )}
        </>
      }
    >
      {(close) => (
        <>
          <div className="flex items-center justify-between px-3 py-1">
            <h2 className="font-bold">Notifications</h2>
            {unread > 0 && (
              <button type="button" onClick={markAllRead} className="text-sm font-semibold text-accent">Mark all as read</button>
            )}
          </div>
          {notices.length === 0 && <p className="px-3 py-4 text-sm text-muted">Nothing new. Budget alerts appear here.</p>}
          {notices.map(({ id, icon: Icon, tone, title, detail, to }) => (
            <Link key={id} to={to} onClick={close} className="flex gap-3 rounded-lg px-3 py-2.5 hover:bg-raised">
              <Icon className={`mt-0.5 size-5 shrink-0 ${tone}`} />
              <span className="flex-1 text-sm">
                <span className={read.includes(id) ? 'block text-muted' : 'block font-semibold'}>{title}</span>
                <span className="block text-muted">{detail}</span>
              </span>
              {!read.includes(id) && <span className="mt-1.5 size-2 rounded-full bg-brand" />}
            </Link>
          ))}
        </>
      )}
    </Popover>
  )
}
