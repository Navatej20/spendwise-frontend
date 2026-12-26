import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { FormError } from '../components/ui/FormError'
import { Input } from '../components/ui/Input'
import { useForm } from '../hooks/useForm'
import { useToast } from '../hooks/useToast'
import { findByEmail, resetPassword } from '../services/accounts'
import { emailError, passwordError } from '../utils/validation'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const toast = useToast()
  const [account, setAccount] = useState(null)

  const find = useForm(
    { email: '' },
    (v) => ({ email: emailError(v.email) }),
    (v) => {
      const user = findByEmail(v.email)
      if (!user) throw new Error('No account on this browser uses that email.')
      setAccount(user)
    },
  )
  const reset = useForm(
    { answer: '', password: '', confirm: '' },
    (v) => ({
      answer: v.answer.trim() ? '' : 'Enter your answer.',
      password: passwordError(v.password),
      confirm: v.confirm === v.password ? '' : 'Passwords do not match.',
    }),
    async (v) => {
      await resetPassword(account.email, v.answer, v.password)
      toast('Password updated. Log in with the new one.')
      navigate('/login')
    },
  )

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Reset your password</h1>
      <p className="mt-2 text-muted">{account ? account.question : 'Enter your email to see your security question.'}</p>
      {account ? (
        <form key="reset" onSubmit={reset.submit} noValidate className="mt-6 space-y-4">
          <FormError message={reset.formError} />
          <Input label="Answer" autoComplete="off" {...reset.field('answer')} />
          <Input label="New password" type="password" autoComplete="new-password" {...reset.field('password')} />
          <Input label="Confirm new password" type="password" autoComplete="new-password" {...reset.field('confirm')} />
          <Button type="submit" className="w-full" disabled={reset.busy}>Set new password</Button>
        </form>
      ) : (
        <form key="find" onSubmit={find.submit} noValidate className="mt-6 space-y-4">
          <FormError message={find.formError} />
          <Input label="Email" type="email" autoComplete="email" {...find.field('email')} />
          <Button type="submit" className="w-full">Continue</Button>
        </form>
      )}
      <p className="mt-6 text-sm">
        <Link to="/login" className="font-semibold text-accent">Back to log in</Link>
      </p>
    </>
  )
}
