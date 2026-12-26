import { useState } from 'react'
import { Pie, PieChart, ResponsiveContainer, Sector } from 'recharts'
import { Card } from '../../components/ui/Card'
import { useData } from '../../hooks/useData'
import { spendByCategory } from '../../utils/finance'
import { formatMoney } from '../../utils/money'

export function CategoryChart({ transactions, className, title = 'Where it went this month' }) {
  const { categoryMap } = useData()
  const [active, setActive] = useState(null)
  const ranked = Object.entries(spendByCategory(transactions))
    .map(([id, value]) => ({ id, value, ...categoryMap[id], fill: categoryMap[id].color }))
    .sort((a, b) => b.value - a.value)
  const total = ranked.reduce((n, c) => n + c.value, 0)

  // Five largest, in fixed colour order; the rest are grouped as "Other".
  const slices = ranked.slice(0, 5).sort((a, b) => a.order - b.order)
  const rest = ranked.slice(5).reduce((n, c) => n + c.value, 0)
  if (rest) slices.push({ id: 'rest', name: 'Everything else', value: rest, fill: 'var(--muted)' })
  const current = slices.find((s) => s.id === active)

  return (
    <Card title={title} className={className}>
      {total === 0 ? (
        <p className="py-10 text-center text-sm text-muted">No spending recorded for this period.</p>
      ) : (
        <>
          <div className="relative">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={slices}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={82}
                  stroke="var(--surface)"
                  strokeWidth={2}
                  onMouseEnter={(slice) => setActive(slice.id)}
                  onMouseLeave={() => setActive(null)}
                  shape={(props) => <Sector {...props} opacity={active && props.payload.id !== active ? 0.35 : 1} />}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
              <span className="text-lg font-extrabold">{formatMoney(current?.value ?? total)}</span>
              <span className="text-xs text-muted">{current?.name ?? 'Total spent'}</span>
            </div>
          </div>
          <ul className="mt-3">
            {[...slices].sort((a, b) => b.value - a.value).map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(s.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(s.id)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(s.id)}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-raised"
                >
                  <span className="size-2.5 rounded-full" style={{ background: s.fill }} />
                  <span className="mr-auto">{s.name}</span>
                  <span className="text-muted">{Math.round((s.value / total) * 100)}%</span>
                  <span className="w-20 text-right font-semibold">{formatMoney(s.value)}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}
