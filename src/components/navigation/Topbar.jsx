import { Search, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { ThemeToggle } from '../ui/ThemeToggle'
import { Notifications } from './Notifications'
import { ProfileMenu } from './ProfileMenu'
import { SearchBar } from './SearchBar'

export function Topbar() {
  const [mobileSearch, setMobileSearch] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur">
      <div className="flex h-16 items-center gap-2 px-4 md:px-8">
        <Logo className="mr-auto md:hidden" />
        <SearchBar className="mr-auto hidden w-full max-w-md md:block" />
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileSearch(!mobileSearch)} aria-expanded={mobileSearch} aria-label="Search">
          {mobileSearch ? <X className="size-5" /> : <Search className="size-5" />}
        </Button>
        <ThemeToggle />
        <Notifications />
        <ProfileMenu />
      </div>
      {mobileSearch && <SearchBar className="px-4 pb-3 md:hidden" />}
    </header>
  )
}
