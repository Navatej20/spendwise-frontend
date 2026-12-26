import { ChartPie } from 'lucide-react'
import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartTooltip } from '../components/charts/ChartTooltip'
import { Card } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { CategoryChart } from '../features/dashboard/CategoryChart'
import { TransactionRow } from '../features/transactions/TransactionRow'
import { useData } from '../hooks/useData'
import { addMonths, parseDate, toDateKey } from '../utils/date'
import { monthsBetween, totals } from '../utils/finance'
import { formatMoney, formatShort } from '../utils/money'

const label = (month) => parseDate(month).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })

export default function Analytics() {
  const { today, transactions } = useData()
  const todayKey = toDateKey(today)
  const [range, setRange] = useState('6')
  const [custom, setCustom] = useState({ from: toDateKey(addMonths(today, -2)), to: todayKey })

  const from = range === 'custom' ? custom.from : toDateKey(addMonths(today, 1 - Number(range)))
  const to = range === 'custom' ? custom.to : todayKey
  const valid = from && to && from <= to
  const list = valid ? transactions.filter((t) => t.date >= from && t.date <= to) : []
  const { income, expense, net } = totals(list)
  const days = valid ? Math.round((parseDate(to) - parseDate(from)) / 86_400_000) + 1 : 0
  const trend = valid ? monthsBetween(from, to).map((month) => ({ month, ...totals(list.filter((t) => t.date.startsWith(month))) })) : []
  const biggest = list.filter((t) => t.type === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 5)

  const axis = { stroke: 'var(--muted)', fontSize: 12, tickLine: false }
  const chart = (title, bars) => (
    <Card title={title} className="min-w-0">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={trend} barGap={2}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis dataKey="month" tickFormatter={label} {...axis} />
          <YAxis tickFormatter={formatShort} axisLine={false} {...axis} />
          <Tooltip cursor={{ fill: 'var(--raised)' }} content={<ChartTooltip formatLabel={label} />} />
          {bars}
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )

  return (
    <>
      <PageHeader title="Analytics" description="Patterns in your money over time." />

      <Card className="mb-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select label="Period" value={range} onChange={(e) => setRange(e.target.value)}>
            <option value="1">This month</option>
            <option value="3">Last 3 months</option>
            <option value="6">Last 6 months</option>
            <option value="12">Last 12 months</option>
            <option value="custom">Custom dates</option>
          </Select>
          {range === 'custom' && (
            <>
              <Input label="From" type="date" value={custom.from} max={todayKey} onChange={(e) => setCustom({ ...custom, from: e.target.value })} />
              <Input label="To" type="date" value={custom.to} max={todayKey} onChange={(e) => setCustom({ ...custom, to: e.target.value })} error={!valid && 'Choose an end date on or after the start date.'} />
            </>
          )}
        </div>
      </Card>

      {list.length === 0 ? (
        <Card>
          <EmptyState icon={ChartPie} title="Nothing to analyse" description="There are no transactions in this period. Add some or widen the dates." />
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[['Income', income, 'text-income'], ['Spent', expense, ''], ['Saved', net, net < 0 ? 'text-expense' : ''], ['Average spend per day', Math.round(expense / days), '']].map(([name, value, tone]) => (
              <Card key={name}>
                <h2 className="text-sm font-semibold text-muted">{name}</h2>
                <p className={`mt-2 text-lg font-extrabold min-[400px]:text-2xl ${tone}`}>{formatMoney(value)}</p>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {chart('Income and expenses by month', [
              <Bar key="income" dataKey="income" name="Income" fill="var(--chart-in)" radius={[4, 4, 0, 0]} maxBarSize={20} />,
              <Bar key="expense" dataKey="expense" name="Expenses" fill="var(--chart-out)" radius={[4, 4, 0, 0]} maxBarSize={20} />,
            ])}
            {chart('Saved each month (green) or overspent (red)', [
              <ReferenceLine key="zero" y={0} stroke="var(--muted)" />,
              <Bar key="net" dataKey="net" name="Saved" maxBarSize={28} radius={[4, 4, 0, 0]}>
                {trend.map((row) => <Cell key={row.month} fill={row.net < 0 ? 'var(--expense)' : 'var(--chart-in)'} />)}
              </Bar>,
            ])}
            <CategoryChart transactions={list} title="Spending by category" className="min-w-0" />
            <Card title="Largest expenses" className="min-w-0">
              {biggest.length === 0 && <p className="text-sm text-muted">No expenses in this period.</p>}
              <ul className="divide-y divide-line">
                {biggest.map((t) => <li key={t.id} className="py-3 first:pt-0"><TransactionRow transaction={t} /></li>)}
              </ul>
            </Card>
          </div>
        </div>
      )}
    </>
  )
}
