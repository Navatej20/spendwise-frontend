import { useCallback, useEffect, useState } from 'react'
import { storage } from '../services/storage'
import { ThemeContext } from './theme-context'

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Saved only when the user chooses, so first-time visitors follow their system.
  const setTheme = useCallback((next) => {
    setThemeState(next)
    storage.set('theme', next)
  }, [])

  return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>
}
