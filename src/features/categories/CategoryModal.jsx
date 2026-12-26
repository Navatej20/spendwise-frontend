import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { colors, icons } from '../../data/categories'
import { useData } from '../../hooks/useData'
import { useToast } from '../../hooks/useToast'
import { newId } from '../../utils/id'

function CategoryForm({ category, onClose }) {
  const { categories, dispatch } = useData()
  const toast = useToast()
  const [values, setValues] = useState(category ?? { name: '', type: 'expense', icon: 'shapes', color: 1 })
  const [error, setError] = useState('')
  const set = (name, value) => setValues({ ...values, [name]: value })

  const submit = (e) => {
    e.preventDefault()
    const name = values.name.trim()
    if (!name) return setError('Enter a name.')
    const duplicate = categories.some((c) => c.id !== category?.id && c.name.toLowerCase() === name.toLowerCase())
    if (duplicate) return setError('A category with this name already exists.')
    dispatch({ type: 'saveCategory', item: { ...values, name, id: category?.id ?? newId() } })
    toast('Category saved')
    onClose()
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Input label="Name" value={values.name} onChange={(e) => set('name', e.target.value)} error={error} maxLength={24} />
      <Select label="Type" value={values.type} disabled={Boolean(category)} onChange={(e) => set('type', e.target.value)}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </Select>
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Icon</legend>
        <div className="flex flex-wrap gap-2">
          {Object.entries(icons).map(([key, Icon]) => (
            <button key={key} type="button" aria-label={key} aria-pressed={values.icon === key} onClick={() => set('icon', key)} className={`grid size-10 place-items-center rounded-lg border ${values.icon === key ? 'border-accent bg-raised text-accent' : 'border-line text-muted'}`}>
              <Icon className="size-5" />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Colour</legend>
        <div className="flex flex-wrap gap-3">
          {colors.map((n) => (
            <button key={n} type="button" aria-label={`Colour ${n}`} aria-pressed={values.color === n} onClick={() => set('color', n)} className={`size-8 rounded-full ${values.color === n ? 'ring-2 ring-ink ring-offset-2 ring-offset-surface' : ''}`} style={{ background: `var(--cat-${n})` }} />
          ))}
        </div>
      </fieldset>
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit">Save category</Button>
      </div>
    </form>
  )
}

export function CategoryModal({ open, category, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title={category ? 'Edit category' : 'Add category'}>
      {open && <CategoryForm category={category} onClose={onClose} />}
    </Modal>
  )
}
