import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { useData } from '../../hooks/useData'
import { useToast } from '../../hooks/useToast'
import { monthName, toDateKey } from '../../utils/date'
import { budgetWarning } from '../../utils/finance'
import { newId } from '../../utils/id'
import { parseAmount } from '../../utils/money'

function TransactionForm({ transaction, onClose }) {
  const { today, categories, budgets, transactions, dispatch } = useData()
  const toast = useToast()
  const maxDate = toDateKey(today)
  const [values, setValues] = useState(() => ({
    type: transaction?.type ?? 'expense',
    title: transaction?.title ?? '',
    amount: transaction ? String(transaction.amount / 100) : '',
    category: transaction?.category ?? '',
    date: transaction?.date ?? maxDate,
  }))
  const [errors, setErrors] = useState({})
  const set = (name) => (e) => setValues({ ...values, [name]: e.target.value })
  const options = categories.filter((c) => c.type === values.type)

  const submit = (e) => {
    e.preventDefault()
    const amount = parseAmount(values.amount)
    const found = {}
    if (!values.title.trim()) found.title = 'Enter a short description.'
    if (amount === null) found.amount = 'Enter an amount above zero, with up to 2 decimals.'
    if (!values.category) found.category = 'Choose a category.'
    if (!values.date || values.date > maxDate) found.date = 'Choose today or an earlier date.'
    setErrors(found)
    if (Object.keys(found).length) return

    const item = { ...values, id: transaction?.id ?? newId(), title: values.title.trim(), amount }
    dispatch({ type: 'saveTransaction', item })
    toast(transaction ? 'Transaction updated' : 'Transaction added')
    const warning = budgetWarning(budgets, transactions, item)
    if (warning) {
      const { name } = categories.find((c) => c.id === item.category)
      const period = `${monthName(item.date, 'long')} ${item.date.slice(0, 4)}`
      toast(`${name} budget ${warning === 'over' ? 'exceeded' : 'almost used'} for ${period}`, 'warning')
    }
    onClose()
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Select label="Type" value={values.type} onChange={(e) => setValues({ ...values, type: e.target.value, category: '' })}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </Select>
      <Input label="Description" value={values.title} onChange={set('title')} error={errors.title} maxLength={60} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Amount" inputMode="decimal" value={values.amount} onChange={set('amount')} error={errors.amount} />
        <Input label="Date" type="date" max={maxDate} value={values.date} onChange={set('date')} error={errors.date} />
      </div>
      <Select label="Category" value={values.category} onChange={set('category')} error={errors.category}>
        <option value="">Choose a category</option>
        {options.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </Select>
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit">{transaction ? 'Save changes' : 'Add transaction'}</Button>
      </div>
    </form>
  )
}

export function TransactionModal({ open, transaction, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title={transaction ? 'Edit transaction' : 'Add transaction'}>
      {open && <TransactionForm transaction={transaction} onClose={onClose} />}
    </Modal>
  )
}
