import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { PageHeader } from '../components/ui/PageHeader'
import { fallbackFor, isFallback } from '../data/categories'
import { CategoryModal } from '../features/categories/CategoryModal'
import { useData } from '../hooks/useData'
import { useToast } from '../hooks/useToast'

export default function Categories() {
  const { categories, categoryMap, transactions, dispatch } = useData()
  const toast = useToast()
  const [form, setForm] = useState({ open: false })
  const [deleting, setDeleting] = useState(null)
  const count = (id) => transactions.filter((t) => t.category === id).length

  return (
    <>
      <PageHeader
        title="Categories"
        description="How your transactions are grouped."
        action={<Button onClick={() => setForm({ open: true })}><Plus className="size-4" />Add category</Button>}
      />
      <div className="space-y-4">
        {[['expense', 'Expense categories'], ['income', 'Income categories']].map(([type, title]) => (
          <Card key={type} title={title}>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {categories.filter((c) => c.type === type).map((c) => {
                const { icon: Icon, color } = categoryMap[c.id]
                const used = count(c.id)
                return (
                  <li key={c.id} className="flex items-center gap-2 rounded-xl border border-line p-2 sm:gap-3 sm:p-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-raised" style={{ color }}><Icon className="size-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{c.name}</span>
                      <Link to={`/transactions?category=${c.id}`} className="text-xs text-muted hover:text-accent">
                        {used} {used === 1 ? 'transaction' : 'transactions'}
                      </Link>
                    </span>
                    <Button variant="ghost" size="iconSm" aria-label={`Edit ${c.name}`} onClick={() => setForm({ open: true, category: c })}>
                      <Pencil className="size-4" />
                    </Button>
                    {!isFallback(c.id) && (
                      <Button variant="ghost" size="iconSm" aria-label={`Delete ${c.name}`} onClick={() => setDeleting(c)}>
                        <Trash2 className="size-4" />
                      </Button>
                    )}
                  </li>
                )
              })}
            </ul>
          </Card>
        ))}
      </div>

      <CategoryModal open={form.open} category={form.category} onClose={() => setForm({ open: false })} />
      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title="Delete category?"
        message={deleting && `Transactions in “${deleting.name}” move to “${categoryMap[fallbackFor[deleting.type]].name}”, and its budget is removed.`}
        confirmLabel="Delete"
        onConfirm={() => {
          dispatch({ type: 'deleteCategory', id: deleting.id })
          toast('Category deleted')
        }}
      />
    </>
  )
}
