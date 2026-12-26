import { Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TransactionRow } from '../../features/transactions/TransactionRow'
import { useData } from '../../hooks/useData'
import { formatDate } from '../../utils/date'
import { formatMoney } from '../../utils/money'
import { Modal } from '../ui/Modal'
import { navItems } from './nav-items'

export function SearchBar({ className = '' }) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [selected, setSelected] = useState(null)
  const { transactions, categoryMap: categories } = useData()
  const navigate = useNavigate()

  const q = query.trim().toLowerCase()
  const pages = q ? navItems.filter((item) => item.label.toLowerCase().includes(q)) : []
  const matches = q
    ? transactions.filter((t) => `${t.title} ${categories[t.category].name}`.toLowerCase().includes(q))
    : []

  const reset = () => {
    setQuery('')
    setFocused(false)
  }
  const openPage = (to) => {
    reset()
    navigate(to)
  }
  const openTransaction = (t) => {
    reset()
    setSelected(t)
  }

  return (
    <div
      className={`relative ${className}`}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={(e) => e.key === 'Escape' && reset()}
    >
      <form
        className="relative"
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          if (pages[0]) openPage(pages[0].to)
          else if (matches[0]) openTransaction(matches[0])
        }}
      >
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setFocused(true)
          }}
          placeholder="Search transactions or pages"
          aria-label="Search transactions or pages"
          className="h-10 w-full rounded-lg border border-line bg-surface pr-3 pl-9 text-sm placeholder:text-muted"
        />
      </form>

      {focused && q && (
        <div tabIndex={-1} className="absolute inset-x-0 z-50 mt-2 max-h-96 overflow-y-auto rounded-xl border border-line bg-surface p-2 shadow-xl">
          {pages.map(({ to, label, icon: Icon }) => (
            <button key={to} type="button" onClick={() => openPage(to)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-raised">
              <Icon className="size-4 text-accent" />
              Go to {label}
            </button>
          ))}
          {matches.slice(0, 5).map((t) => (
            <button key={t.id} type="button" onClick={() => openTransaction(t)} className="block w-full rounded-lg px-2 py-2 hover:bg-raised">
              <TransactionRow transaction={t} />
            </button>
          ))}
          {matches.length > 5 && <p className="px-3 py-2 text-xs text-muted">Showing the latest 5 of {matches.length} matches.</p>}
          {!pages.length && !matches.length && <p className="px-3 py-3 text-sm text-muted">No matches for “{query}”.</p>}
        </div>
      )}

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title ?? ''}>
        {selected && (
          <dl className="grid grid-cols-2 gap-y-3 text-sm">
            <dt className="text-muted">Amount</dt>
            <dd className="text-right font-bold">{formatMoney(selected.amount)}</dd>
            <dt className="text-muted">Type</dt>
            <dd className="text-right capitalize">{selected.type}</dd>
            <dt className="text-muted">Category</dt>
            <dd className="text-right">{categories[selected.category].name}</dd>
            <dt className="text-muted">Date</dt>
            <dd className="text-right">{formatDate(selected.date)}</dd>
          </dl>
        )}
      </Modal>
    </div>
  )
}
