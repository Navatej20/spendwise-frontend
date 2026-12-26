import { NavLink } from 'react-router-dom'
import { cn } from '../../utils/cn'
import { Logo } from '../ui/Logo'
import { navItems } from './nav-items'

// Icons only on tablets, full labels on desktops.
export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-20 shrink-0 flex-col border-r border-line bg-surface p-4 md:flex lg:w-64">
      <Logo compact className="mb-8 justify-center lg:justify-start lg:px-2" />
      <nav aria-label="Main" className="flex flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={label}
            className={({ isActive }) =>
              cn(
                'flex h-11 items-center justify-center gap-3 rounded-lg text-sm font-semibold transition-colors lg:justify-start lg:px-3',
                isActive ? 'bg-brand text-white' : 'text-muted hover:bg-raised hover:text-ink',
              )
            }
          >
            <Icon className="size-5 shrink-0" />
            <span className="sr-only lg:not-sr-only">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
