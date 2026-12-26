import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center gap-3 p-6 text-center">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="text-muted">That address doesn't match any page in SpendWise.</p>
      <Link to="/dashboard" className="font-semibold text-accent">Go to dashboard</Link>
    </main>
  )
}
