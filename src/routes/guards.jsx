import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { DataProvider } from '../context/DataProvider'
import { useAuth } from '../hooks/useAuth'

export function ProtectedRoute() {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  // The key gives each account its own fresh state.
  return (
    <DataProvider key={user.id} userId={user.id}>
      <Outlet />
    </DataProvider>
  )
}

export function PublicRoute() {
  const { user } = useAuth()
  const { state } = useLocation()
  return user ? <Navigate to={state?.from ?? '/dashboard'} replace /> : <Outlet />
}
