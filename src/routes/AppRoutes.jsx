import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthLayout } from '../layouts/AuthLayout'
import { DashboardLayout } from '../layouts/DashboardLayout'
import Budgets from '../pages/Budgets'
import Categories from '../pages/Categories'
import ForgotPassword from '../pages/ForgotPassword'
import Login from '../pages/Login'
import NotFound from '../pages/NotFound'
import Profile from '../pages/Profile'
import Settings from '../pages/Settings'
import Signup from '../pages/Signup'
import Transactions from '../pages/Transactions'
import { ProtectedRoute, PublicRoute } from './guards'

// Pages with charts load on demand so the chart library stays out of the first download.
const Dashboard = lazy(() => import('../pages/Dashboard'))
const Analytics = lazy(() => import('../pages/Analytics'))
const ComponentPreview = import.meta.env.DEV ? lazy(() => import('../pages/ComponentPreview')) : null

const deferred = (Page) => (
  <Suspense fallback={<p className="text-muted">Loading…</p>}>
    <Page />
  </Suspense>
)

export function AppRoutes() {
  return (
    <Routes>
      <Route index element={<Navigate to="/dashboard" replace />} />
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="dashboard" element={deferred(Dashboard)} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="budgets" element={<Budgets />} />
          <Route path="analytics" element={deferred(Analytics)} />
          <Route path="categories" element={<Categories />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          {ComponentPreview && <Route path="dev/components" element={deferred(ComponentPreview)} />}
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
