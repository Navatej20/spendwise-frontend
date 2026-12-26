import { Plus, Wallet } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'
import { createDemoData } from '../data/sampleData'
import { BudgetOverview } from '../features/dashboard/BudgetOverview'
import { CashFlowChart } from '../features/dashboard/CashFlowChart'
import { CategoryChart } from '../features/dashboard/CategoryChart'
import { RecentTransactions } from '../features/dashboard/RecentTransactions'
import { SpendingPace } from '../features/dashboard/SpendingPace'
import { SummaryCards } from '../features/dashboard/SummaryCards'
import { TransactionModal } from '../features/transactions/TransactionModal'
import { useAuth } from '../hooks/useAuth'
import { useData } from '../hooks/useData'
import { toMonthKey } from '../utils/date'
import { inMonth, monthlySeries } from '../utils/finance'

export default function Dashboard() {
  const { user } = useAuth()
  const { today, openingBalance, budgets, transactions, dispatch } = useData()
  const [adding, setAdding] = useState(false)
  const series = monthlySeries(transactions, openingBalance, today)
  const thisMonth = inMonth(transactions, toMonthKey(today))
  const date = today.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  const addButton = (
    <Button onClick={() => setAdding(true)}>
      <Plus className="size-4" />
      Add transaction
    </Button>
  )

  return (
    <>
      <PageHeader title={`Hello, ${user.name.split(' ')[0]}`} description={date} action={transactions.length > 0 && addButton} />
      {transactions.length === 0 ? (
        <Card>
          <EmptyState
            icon={Wallet}
            title="Start with your first transaction"
            description="Add one yourself, or load demo data to see how SpendWise looks in use."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                {addButton}
                <Button variant="secondary" onClick={() => dispatch({ type: 'replace', data: createDemoData() })}>Load demo data</Button>
              </div>
            }
          />
        </Card>
      ) : (
        <div className="space-y-4">
          <SummaryCards transactions={transactions} series={series} today={today} />
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <CashFlowChart series={series} className="min-w-0 xl:col-span-2" />
            <CategoryChart transactions={thisMonth} className="min-w-0" />
            <RecentTransactions transactions={transactions} className="min-w-0 xl:col-span-2" />
            <BudgetOverview budgets={budgets} transactions={thisMonth} className="min-w-0 xl:row-span-2" />
            <SpendingPace transactions={transactions} today={today} className="min-w-0 xl:col-span-2" />
          </div>
        </div>
      )}
      <TransactionModal open={adding} onClose={() => setAdding(false)} />
    </>
  )
}
