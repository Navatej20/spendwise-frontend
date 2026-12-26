import { Ellipsis } from 'lucide-react'
import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '../../utils/cn'
import { Modal } from '../ui/Modal'
import { navItems } from './nav-items'

const primary = navItems.slice(0, 4)
const secondary = navItems.slice(4)
const itemClass = 'flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold max-[360px]:text-[9px]'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const moreActive = secondary.some((item) => item.to === pathname)

  return (
    <>
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
        {primary.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => cn(itemClass, isActive ? 'text-accent' : 'text-muted')}>
            <Icon className="size-5" />
            {label}
          </NavLink>
        ))}
        <button type="button" onClick={() => setOpen(true)} className={cn(itemClass, moreActive ? 'text-accent' : 'text-muted')}>
          <Ellipsis className="size-5" />
          More
        </button>
      </nav>

      <Modal open={open} onClose={() => setOpen(false)} title="More">
        <div className="flex flex-col gap-1">
          {secondary.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className="flex h-12 items-center gap-3 rounded-lg px-3 font-semibold hover:bg-raised">
              <Icon className="size-5 text-accent" />
              {label}
            </NavLink>
          ))}
        </div>
      </Modal>
    </>
  )
}
