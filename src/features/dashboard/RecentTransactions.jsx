import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { TransactionRow } from '../transactions/TransactionRow'

export function RecentTransactions({ transactions, className }) {
  return (
    <Card title="Recent transactions" className={className}>
      {transactions.length === 0 && <p className="text-sm text-muted">Nothing recorded yet.</p>}
      <ul className="divide-y divide-line">
        {transactions.slice(0, 7).map((t) => (
          <li key={t.id} className="py-3 first:pt-0"><TransactionRow transaction={t} /></li>
        ))}
      </ul>
      <Link to="/transactions" className="mt-3 inline-block text-sm font-semibold text-accent">View all transactions</Link>
    </Card>
  )
}
