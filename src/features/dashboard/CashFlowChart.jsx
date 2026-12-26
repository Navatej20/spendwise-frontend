import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartTooltip } from '../../components/charts/ChartTooltip'
import { Card } from '../../components/ui/Card'
import { monthName } from '../../utils/date'
import { formatMoney, formatShort } from '../../utils/money'

const keys = [
  { key: 'income', name: 'Income', color: 'var(--chart-in)' },
  { key: 'expense', name: 'Expenses', color: 'var(--chart-out)' },
]

export function CashFlowChart({ series, className }) {
  const [range, setRange] = useState(6)
  const [hidden, setHidden] = useState([])
  const [table, setTable] = useState(false)
  const data = series.slice(-range)

  const toggle = (key) =>
    setHidden((list) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]))
  const pill = (active) => `rounded-md px-2.5 py-1 text-xs font-semibold ${active ? 'bg-raised text-ink' : 'text-muted'}`

  return (
    <Card title="Income and expenses" className={className}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          {keys.map(({ key, name, color }) => (
            <button key={key} type="button" aria-pressed={!hidden.includes(key)} onClick={() => toggle(key)} className={`flex items-center gap-2 text-xs font-semibold ${hidden.includes(key) ? 'text-muted line-through' : ''}`}>
              <span className="size-2.5 rounded-sm" style={{ background: color }} />
              {name}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          {[3, 6].map((n) => (
            <button key={n} type="button" aria-pressed={range === n} onClick={() => setRange(n)} className={pill(range === n)}>{n} months</button>
          ))}
          <button type="button" aria-pressed={table} onClick={() => setTable(!table)} className={pill(table)}>Table</button>
        </div>
      </div>

      {table ? (
        <table className="h-75 w-full text-sm">
          <thead className="text-left text-muted">
            <tr><th className="font-semibold">Month</th><th className="text-right font-semibold">Income</th><th className="text-right font-semibold">Expenses</th></tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.month} className="border-t border-line">
                <td>{monthName(row.month)}</td>
                <td className="text-right">{formatMoney(row.income)}</td>
                <td className="text-right">{formatMoney(row.expense)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} barGap={2} margin={{ left: -8 }}>
            <CartesianGrid vertical={false} stroke="var(--line)" />
            <XAxis dataKey="month" tickFormatter={(m) => monthName(m)} stroke="var(--muted)" fontSize={12} tickLine={false} />
            <YAxis tickFormatter={formatShort} stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip cursor={{ fill: 'var(--raised)' }} content={<ChartTooltip formatLabel={(m) => monthName(m, 'long')} />} />
            {keys.map(({ key, name, color }) => (
              <Bar key={key} dataKey={key} name={name} fill={color} hide={hidden.includes(key)} radius={[4, 4, 0, 0]} maxBarSize={24} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}
