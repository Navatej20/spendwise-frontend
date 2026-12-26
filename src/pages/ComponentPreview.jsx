// Development-only page for checking the reusable components: /dev/components
import { useState } from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useToast } from '../hooks/useToast'

const sample = [
  { day: 'Mon', spent: 420 },
  { day: 'Tue', spent: 180 },
  { day: 'Wed', spent: 640 },
  { day: 'Thu', spent: 300 },
  { day: 'Fri', spent: 520 },
]

export default function ComponentPreview() {
  const [open, setOpen] = useState(false)
  const toast = useToast()

  return (
    <>
      <PageHeader title="Components" description="Sample values, for checking styles only." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card title="Buttons">
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => toast('Transaction saved')}>Show toast</Button>
            <Button variant="secondary" onClick={() => setOpen(true)}>Open modal</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger" onClick={() => toast('Could not delete', 'error')}>Error toast</Button>
          </div>
        </Card>
        <Card title="Form fields">
          <div className="space-y-4">
            <Input label="Amount" inputMode="decimal" placeholder="0.00" error="Enter an amount above zero." />
            <Select label="Type">
              <option>Expense</option>
              <option>Income</option>
            </Select>
          </div>
        </Card>
        <Card title="Chart" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sample}>
              <XAxis dataKey="day" stroke="var(--muted)" tickLine={false} />
              <Tooltip cursor={{ fill: 'var(--raised)' }} contentStyle={{ background: 'var(--surface)', borderColor: 'var(--line)', borderRadius: 10 }} />
              <Bar dataKey="spent" fill="#6d47f5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Delete transaction?">
        <p className="mb-5 text-sm text-muted">This cannot be undone.</p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={() => setOpen(false)}>Delete</Button>
        </div>
      </Modal>
    </>
  )
}
