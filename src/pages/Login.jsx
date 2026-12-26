import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { FormError } from '../components/ui/FormError'
import { Input } from '../components/ui/Input'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { emailError } from '../utils/validation'

export default function Login() {
  const { login, loginDemo } = useAuth()
  const [demoError, setDemoError] = useState('')
  const { field, submit, formError, busy } = useForm(
    { email: '', password: '' },
    (v) => ({ email: emailError(v.email), password: v.password ? '' : 'Enter your password.' }),
    (v) => login(v.email, v.password),
  )

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Log in</h1>
      <p className="mt-2 text-muted">Welcome back to SpendWise.</p>
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        <FormError message={formError || demoError} />
        <Input label="Email" type="email" autoComplete="email" {...field('email')} />
        <Input label="Password" type="password" autoComplete="current-password" {...field('password')} />
        <div className="text-right">
          <Link to="/forgot-password" className="text-sm font-semibold text-accent">Forgot password?</Link>
        </div>
        <Button type="submit" className="w-full" disabled={busy}>Log in</Button>
        <Button variant="secondary" className="w-full" onClick={() => loginDemo().catch((e) => setDemoError(e.message))}>
          Explore the demo account
        </Button>
      </form>
      <p className="mt-6 text-sm text-muted">
        New here? <Link to="/signup" className="font-semibold text-accent">Create an account</Link>
      </p>
    </>
  )
}
