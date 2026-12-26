import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { useData } from '../../hooks/useData'
import { useToast } from '../../hooks/useToast'
import { parseAmount } from '../../utils/money'

function BudgetForm({ budget, options, onClose }) {
  const { categoryMap, dispatch } = useData()
  const toast = useToast()
  const [category, setCategory] = useState(budget?.category ?? '')
  const [limit, setLimit] = useState(budget ? String(budget.limit / 100) : '')
  const [errors, setErrors] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const value = parseAmount(limit)
    const found = {}
    if (!category) found.category = 'Choose a category.'
    if (value === null) found.limit = 'Enter a limit above zero.'
    setErrors(found)
    if (Object.keys(found).length) return
    dispatch({ type: 'saveBudget', item: { category, limit: value } })
    toast('Budget saved')
    onClose()
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Select label="Category" value={category} disabled={Boolean(budget)} onChange={(e) => setCategory(e.target.value)} error={errors.category}>
        {budget ? (
          <option value={budget.category}>{categoryMap[budget.category].name}</option>
        ) : (
          <>
            <option value="">Choose a category</option>
            {options.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </>
        )}
      </Select>
      <Input label="Monthly limit" inputMode="decimal" value={limit} onChange={(e) => setLimit(e.target.value)} error={errors.limit} />
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit">Save budget</Button>
      </div>
    </form>
  )
}

export function BudgetModal({ open, onClose, ...props }) {
  return (
    <Modal open={open} onClose={onClose} title={props.budget ? 'Edit budget' : 'Add budget'}>
      {open && <BudgetForm onClose={onClose} {...props} />}
    </Modal>
  )
}
