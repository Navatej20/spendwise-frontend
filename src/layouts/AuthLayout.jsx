import { Outlet } from 'react-router-dom'
import { Logo } from '../components/ui/Logo'
import { ThemeToggle } from '../components/ui/ThemeToggle'

// Decorative bars echoing the logo: one month of spending, today's in emerald.
const bars = [38, 52, 30, 64, 45, 72, 41, 58, 35, 80, 48, 66]

export function AuthLayout() {
  return (
    <div className="grid grid-cols-1 min-h-dvh lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-navy p-12 text-white lg:flex dark:border-r dark:border-line dark:bg-surface">
        <Logo />
        <div>
          <p className="max-w-md text-4xl leading-tight font-extrabold tracking-tight text-balance">Know where your money went.</p>
          <p className="mt-3 max-w-sm text-slate-300">Record what you earn and spend, set monthly budgets and see the pattern.</p>
        </div>
        <div aria-hidden="true" className="flex h-40 items-end gap-3">
          {bars.map((height, i) => (
            <span key={i} style={{ height: `${height}%` }} className={`flex-1 rounded-t-md ${i === bars.length - 1 ? 'bg-emerald-400' : 'bg-brand'}`} />
          ))}
        </div>
      </aside>

      <main className="flex flex-col p-6">
        <div className="flex items-center justify-between lg:justify-end">
          <Logo className="lg:hidden" />
          <ThemeToggle />
        </div>
        <div className="m-auto w-full max-w-sm py-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
