import { LogOut, Settings, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Popover } from '../ui/Popover'

const links = [
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function ProfileMenu() {
  const { user, logout } = useAuth()
  const initials = user.name.split(' ').map((part) => part[0]).join('').slice(0, 2)

  return (
    <Popover
      label="Account menu"
      triggerClassName="grid size-10 place-items-center rounded-full bg-brand text-sm font-bold text-white"
      trigger={initials}
    >
      {(close) => (
        <>
          <div className="border-b border-line px-3 pt-1 pb-3">
            <p className="font-bold">{user.name}</p>
            <p className="truncate text-sm text-muted">{user.email}</p>
          </div>
          <div className="pt-2">
            {links.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} onClick={close} className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-semibold hover:bg-raised">
                <Icon className="size-4 text-muted" />
                {label}
              </Link>
            ))}
            <button type="button" onClick={logout} className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-semibold hover:bg-raised">
              <LogOut className="size-4 text-muted" />
              Log out
            </button>
          </div>
        </>
      )}
    </Popover>
  )
}
