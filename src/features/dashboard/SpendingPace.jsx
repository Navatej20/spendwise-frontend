import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartTooltip } from '../../components/charts/ChartTooltip'
import { Card } from '../../components/ui/Card'
import { addMonths, monthName, toMonthKey } from '../../utils/date'
import { spendingPace } from '../../utils/finance'
import { formatShort } from '../../utils/money'

export function SpendingPace({ transactions, today, className }) {
  const data = spendingPace(transactions, today)
  const current = monthName(toMonthKey(today), 'long')
  const previous = monthName(toMonthKey(addMonths(today, -1)), 'long')

  return (
    <Card title="Spending pace" className={className}>
      <div className="mb-4 flex gap-4 text-xs font-semibold">
        <span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-(--chart-out)" />{current}</span>
        <span className="flex items-center gap-2"><span className="w-4 border-t-2 border-dashed border-muted" />{previous}</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ left: -8, right: 8 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis dataKey="day" stroke="var(--muted)" fontSize={12} tickLine={false} />
          <YAxis tickFormatter={formatShort} stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip content={<ChartTooltip formatLabel={(d) => `Total by day ${d}`} />} />
          <Line dataKey="previous" name={previous} stroke="var(--muted)" strokeDasharray="5 4" strokeWidth={2} dot={false} />
          <Line dataKey="current" name={current} stroke="var(--chart-out)" strokeWidth={2.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
