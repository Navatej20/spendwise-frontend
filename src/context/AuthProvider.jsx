import { useEffect, useMemo, useState } from 'react'
import { createDemoData } from '../data/sampleData'
import * as accounts from '../services/accounts'
import { storage } from '../services/storage'
import { newId } from '../utils/id'
import { AuthContext } from './auth-context'

const currentUser = () => accounts.getUsers().find((u) => u.id === storage.get('session')) ?? null

export function AuthProvider({ children }) {
  const [user, setUser] = useState(currentUser)

  // Stay in step when another tab logs in or out.
  useEffect(() => {
    const sync = (e) => ['spendwise:session', 'spendwise:users'].includes(e.key) && setUser(currentUser())
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const actions = useMemo(() => {
    const start = (account) => {
      storage.set('session', account.id)
      setUser(account)
    }
    const end = () => {
      storage.remove('session')
      setUser(null)
    }
    return {
      login: async (email, password) => start(await accounts.verifyLogin(email, password)),
      signup: async (details) => start(await accounts.createUser(details)),
      loginDemo: async () => {
        let demo = accounts.findByEmail(accounts.DEMO_EMAIL)
        if (!demo) {
          // Random secrets: the demo account is only entered through this button.
          demo = await accounts.createUser({
            name: 'Aarav Sharma',
            email: accounts.DEMO_EMAIL,
            password: newId() + newId(),
            question: accounts.securityQuestions[0],
            answer: newId(),
          })
          storage.set(`data:${demo.id}`, createDemoData())
        }
        start(demo)
      },
      logout: end,
      updateProfile: (details) => {
        accounts.updateUser(currentUser().id, details)
        setUser(currentUser())
      },
      changePassword: async (current, next) => {
        const account = currentUser()
        await accounts.verifyLogin(account.email, current).catch(() => {
          throw new Error('Your current password is incorrect.')
        })
        await accounts.setPassword(account.id, next)
      },
      deleteAccount: () => {
        accounts.removeUser(currentUser().id)
        end()
      },
    }
  }, [])

  const value = useMemo(() => ({ user, ...actions }), [user, actions])
  return <AuthContext value={value}>{children}</AuthContext>
}
