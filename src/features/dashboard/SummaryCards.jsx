import { TrendingDown, TrendingUp } from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer, YAxis } from 'recharts'
import { Card } from '../../components/ui/Card'
import { addMonths, monthName, toDateKey, toMonthKey } from '../../utils/date'
import { inMonth, percentChange, totals } from '../../utils/finance'
import { formatMoney } from '../../utils/money'

function Change({ value, goodWhenUp, since }) {
  if (value === null) return <p className="mt-2 text-xs text-muted">No data to compare yet</p>
  const up = value >= 0
  const Icon = up ? TrendingUp : TrendingDown
  return (
    <p className="mt-2 flex flex-wrap items-center gap-1 text-xs text-muted">
      <span className={`flex items-center gap-1 font-bold ${up === goodWhenUp ? 'text-income' : 'text-expense'}`}>
        <Icon className="size-3.5" />
        {Math.abs(value)}% {up ? 'higher' : 'lower'}
      </span>
      than {since}
    </p>
  )
}

export function SummaryCards({ transactions, series, today }) {
  const now = totals(inMonth(transactions, toMonthKey(today)))

  // Compare like with like: last month up to the same day.
  const last = addMonths(today, -1)
  const cutoff = toDateKey(new Date(last.getFullYear(), last.getMonth(), Math.min(today.getDate(), new Date(today.getFullYear(), today.getMonth(), 0).getDate())))
  const before = totals(inMonth(transactions, toMonthKey(last)).filter((t) => t.date <= cutoff))
  const since = `by this date in ${monthName(toMonthKey(last))}`

  const rate = now.income ? Math.round((now.net / now.income) * 100) : null
  const balance = series.at(-1).balance

  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
      <section className="col-span-2 min-w-0 overflow-hidden wrap-anywhere rounded-2xl bg-linear-to-br from-[#5b34e6] to-[#2b1a78] text-white">
        <div className="p-5 pb-0">
          <h2 className="text-sm font-semibold text-violet-200">Total balance</h2>
          <p className="mt-1 text-4xl font-extrabold tracking-tight">{formatMoney(balance)}</p>
          <p className="mt-1 text-xs text-violet-200">Month-end trend over six months</p>
        </div>
        <div aria-hidden="true">
          <ResponsiveContainer width="100%" height={56}>
            <AreaChart accessibilityLayer={false} data={series} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
              <YAxis hide domain={['dataMin', 'dataMax']} />
              <Area dataKey="balance" type="monotone" baseValue="dataMin" stroke="#6ee7b7" strokeWidth={2} fill="#6ee7b7" fillOpacity={0.15} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <Card>
        <h2 className="text-sm font-semibold text-muted">Income this month</h2>
        <p className="mt-2 text-lg font-extrabold min-[400px]:text-2xl text-income">{formatMoney(now.income)}</p>
        <Change value={percentChange(now.income, before.income)} goodWhenUp since={since} />
      </Card>
      <Card>
        <h2 className="text-sm font-semibold text-muted">Spent this month</h2>
        <p className="mt-2 text-lg font-extrabold min-[400px]:text-2xl">{formatMoney(now.expense)}</p>
        <Change value={percentChange(now.expense, before.expense)} goodWhenUp={false} since={since} />
      </Card>
      <Card className="col-span-2 xl:col-span-1">
        <h2 className="text-sm font-semibold text-muted">Savings rate</h2>
        <p className="mt-2 text-lg font-extrabold min-[400px]:text-2xl">{rate === null ? 'No income' : `${rate}%`}</p>
        <p className="mt-2 text-xs text-muted">{formatMoney(now.net)} left from this month's income</p>
      </Card>
    </div>
  )
}
