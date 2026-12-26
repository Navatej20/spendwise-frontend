import { ArrowLeftRight, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Pagination } from '../components/ui/Pagination'
import { Select } from '../components/ui/Select'
import { TransactionModal } from '../features/transactions/TransactionModal'
import { TransactionRow } from '../features/transactions/TransactionRow'
import { useData } from '../hooks/useData'
import { useToast } from '../hooks/useToast'
import { totals } from '../utils/finance'
import { formatMoney } from '../utils/money'

const PAGE_SIZES = [10, 20, 50]

const sorters = {
  newest: (a, b) => b.date.localeCompare(a.date),
  oldest: (a, b) => a.date.localeCompare(b.date),
  highest: (a, b) => b.amount - a.amount,
  lowest: (a, b) => a.amount - b.amount,
}

export default function Transactions() {
  const { transactions, categories, categoryMap, dispatch } = useData()
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const [form, setForm] = useState({ open: false })
  const [deleting, setDeleting] = useState(null)

  // Filters live in the address bar, so they survive refresh and can be linked to.
  const filter = (name, fallback = '') => params.get(name) ?? fallback
  const setFilter = (name, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    if (name !== 'page') next.delete('page') // new filters start from the first page
    setParams(next, { replace: true })
  }

  const q = filter('q').toLowerCase()
  const type = filter('type')
  const category = filter('category')
  const from = filter('from')
  const to = filter('to')
  const badRange = from && to && from > to
  const sort = filter('sort', 'newest')

  const results = transactions
    .filter(
      (t) =>
        (!q || `${t.title} ${categoryMap[t.category].name}`.toLowerCase().includes(q)) &&
        (!type || t.type === type) &&
        (!category || t.category === category) &&
        (!from || t.date >= from) &&
        (!to || t.date <= to),
    )
    .sort(sorters[sort] ?? sorters.newest)
  const sumUp = totals(results)
  const filtered = q || type || category || from || to

  const pageSize = PAGE_SIZES.includes(Number(filter('size'))) ? Number(filter('size')) : PAGE_SIZES[0]
  const pageCount = Math.max(1, Math.ceil(results.length / pageSize))
  // Clamped, so deleting the only row on the last page steps back a page.
  const page = Math.min(Math.max(1, Math.floor(Number(filter('page'))) || 1), pageCount)

  const add = (
    <Button onClick={() => setForm({ open: true })}>
      <Plus className="size-4" />
      Add transaction
    </Button>
  )

  return (
    <>
      <PageHeader title="Transactions" description="Everything you earned and spent." action={add} />

      <Card className="mb-4">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          <div className="col-span-2 lg:col-span-1">
            <Input label="Search" type="search" value={filter('q')} onChange={(e) => setFilter('q', e.target.value)} placeholder="Description or category" />
          </div>
          <Select label="Type" value={type} onChange={(e) => setFilter('type', e.target.value)}>
            <option value="">All types</option>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </Select>
          <Select label="Category" value={category} onChange={(e) => setFilter('category', e.target.value)}>
            <option value="">All categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
          <Input label="From date" type="date" value={from} onChange={(e) => setFilter('from', e.target.value)} />
          <Input label="To date" type="date" value={to} onChange={(e) => setFilter('to', e.target.value)} error={badRange && 'Must be on or after the start date.'} />
          <Select label="Sort by" value={sort} onChange={(e) => setFilter('sort', e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="highest">Highest amount</option>
            <option value="lowest">Lowest amount</option>
          </Select>
        </div>
      </Card>

      <Card>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="text-muted">
            {results.length} {results.length === 1 ? 'transaction' : 'transactions'}, income {formatMoney(sumUp.income)}, spent {formatMoney(sumUp.expense)}
          </p>
          {filtered && <button type="button" onClick={() => setParams({})} className="font-semibold text-accent">Clear filters</button>}
        </div>

        {results.length === 0 ? (
          <EmptyState
            icon={ArrowLeftRight}
            title={transactions.length ? 'No matches' : 'No transactions yet'}
            description={transactions.length ? 'Try a different search or clear the filters.' : 'Add your first expense or income to start tracking.'}
            action={!transactions.length && add}
          />
        ) : (
          <ul className="divide-y divide-line">
            {results.slice((page - 1) * pageSize, page * pageSize).map((t) => (
              <li key={t.id} className="flex items-center gap-1 py-3">
                <div className="min-w-0 flex-1"><TransactionRow transaction={t} /></div>
                <Button variant="ghost" size="icon" className="max-sm:size-8" aria-label={`Edit ${t.title}`} onClick={() => setForm({ open: true, transaction: t })}>
                  <Pencil className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" className="max-sm:size-8" aria-label={`Delete ${t.title}`} onClick={() => setDeleting(t)}>
                  <Trash2 className="size-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}
        {results.length > 0 && (
          <Pagination
            page={page}
            pageCount={pageCount}
            pageSize={pageSize}
            total={results.length}
            sizes={PAGE_SIZES}
            onPage={(n) => setFilter('page', String(n))}
            onPageSize={(n) => setFilter('size', String(n))}
          />
        )}
      </Card>

      <TransactionModal open={form.open} transaction={form.transaction} onClose={() => setForm({ open: false })} />
      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title="Delete transaction?"
        message={deleting && `“${deleting.title}” for ${formatMoney(deleting.amount)} will be removed. This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={() => {
          dispatch({ type: 'deleteTransaction', id: deleting.id })
          toast('Transaction deleted')
        }}
      />
    </>
  )
}
