import { formatMoney } from '../../utils/money'

export function ChartTooltip({ active, payload, label, formatLabel = (l) => l }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-2 text-xs shadow-lg">
      <p className="mb-1 font-bold">{formatLabel(label)}</p>
      {payload.map((item) => (
        <p key={item.dataKey} className="flex items-center gap-2">
          <span className="size-2 rounded-full" style={{ background: item.color }} />
          <span className="text-muted">{item.name}</span>
          <span className="ml-auto pl-3 font-semibold">{formatMoney(item.value)}</span>
        </p>
      ))}
    </div>
  )
}
