import { Download, Moon, Sun, Upload } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { createDemoData, createEmptyData } from '../data/sampleData'
import { useData } from '../hooks/useData'
import { useTheme } from '../hooks/useTheme'
import { useToast } from '../hooks/useToast'
import { parseBackup } from '../services/userData'
import { toDateKey } from '../utils/date'
import { download, toCsv } from '../utils/download'
import { currencies, parseAmount } from '../utils/money'

export default function Settings() {
  const { transactions, categories, categoryMap, budgets, openingBalance, currency, today, dispatch } = useData()
  const { theme, setTheme } = useTheme()
  const toast = useToast()
  const fileInput = useRef(null)
  const [balance, setBalance] = useState(String(openingBalance / 100))
  const [balanceError, setBalanceError] = useState('')
  const [pending, setPending] = useState(null) // a data replacement awaiting confirmation

  const saveBalance = (e) => {
    e.preventDefault()
    const value = parseAmount(balance, { allowZero: true })
    if (value === null) return setBalanceError('Enter zero or a positive amount.')
    setBalanceError('')
    dispatch({ type: 'patch', values: { openingBalance: value } })
    toast('Opening balance saved')
  }

  const exportJson = () => {
    const backup = { transactions, categories, budgets, openingBalance, currency }
    download(`spendwise-backup-${toDateKey(today)}.json`, JSON.stringify(backup, null, 2), 'application/json')
  }
  const exportCsv = () => {
    const rows = transactions.map((t) => [t.date, t.title, categoryMap[t.category].name, t.type, (t.amount / 100).toFixed(2)])
    download(`spendwise-transactions-${toDateKey(today)}.csv`, '\ufeff' + toCsv([['Date', 'Description', 'Category', 'Type', 'Amount'], ...rows]), 'text/csv')
  }
  const importFile = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try {
      const data = parseBackup(await file.text())
      setPending({ data, title: 'Restore this backup?', message: `Your current data will be replaced with ${data.transactions.length} transactions from the file.`, label: 'Restore', done: 'Backup restored' })
    } catch (error) {
      toast(error.message, 'error')
    }
  }

  return (
    <>
      <PageHeader title="Settings" description="Theme, currency and your data." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card title="Appearance">
          <div className="flex gap-3">
            {[['light', 'Light', Sun], ['dark', 'Dark', Moon]].map(([value, name, Icon]) => (
              <Button key={value} variant={theme === value ? 'primary' : 'secondary'} aria-pressed={theme === value} onClick={() => setTheme(value)}>
                <Icon className="size-4" />
                {name}
              </Button>
            ))}
          </div>
        </Card>

        <Card title="Money">
          <div className="space-y-4">
            <div>
              <Select label="Currency" value={currency} onChange={(e) => dispatch({ type: 'patch', values: { currency: e.target.value } })}>
                {Object.entries(currencies).map(([code, c]) => <option key={code} value={code}>{c.label}</option>)}
              </Select>
              <p className="mt-1.5 text-xs text-muted">Changes the symbol only. Amounts are not converted.</p>
            </div>
            <form onSubmit={saveBalance} noValidate>
              <Input label="Opening balance" inputMode="decimal" value={balance} onChange={(e) => setBalance(e.target.value)} error={balanceError} />
              <p className="mt-1.5 text-xs text-muted">What you had before your first recorded transaction.</p>
              <Button type="submit" variant="secondary" className="mt-3">Save balance</Button>
            </form>
          </div>
        </Card>

        <Card title="Backup">
          <p className="mb-4 text-sm text-muted">Data lives only in this browser, so keep a backup file.</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={exportJson}><Download className="size-4" />Export backup</Button>
            <Button variant="secondary" onClick={exportCsv}><Download className="size-4" />Export CSV</Button>
            <Button variant="secondary" onClick={() => fileInput.current.click()}><Upload className="size-4" />Import backup</Button>
            <input ref={fileInput} type="file" accept=".json,application/json" onChange={importFile} className="hidden" aria-label="Backup file" />
          </div>
        </Card>

        <Card title="Reset">
          <p className="mb-4 text-sm text-muted">Both options replace everything in this account.</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => setPending({ data: createDemoData(), title: 'Load demo data?', message: 'Your current data will be replaced with six months of made-up transactions.', label: 'Load demo data', done: 'Demo data loaded' })}>
              Load demo data
            </Button>
            <Button variant="danger" onClick={() => setPending({ data: createEmptyData(), title: 'Erase all data?', message: 'All transactions, budgets and custom categories will be removed. This cannot be undone.', label: 'Erase', done: 'Data erased' })}>
              Erase all data
            </Button>
          </div>
        </Card>
      </div>

      <ConfirmDialog
        open={Boolean(pending)}
        onClose={() => setPending(null)}
        title={pending?.title ?? ''}
        message={pending?.message}
        confirmLabel={pending?.label}
        onConfirm={() => {
          dispatch({ type: 'replace', data: pending.data })
          setBalance(String(pending.data.openingBalance / 100))
          toast(pending.done)
        }}
      />
    </>
  )
}
