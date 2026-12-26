import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { FormError } from '../components/ui/FormError'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { securityQuestions } from '../services/accounts'
import { emailError, passwordError } from '../utils/validation'

export default function Signup() {
  const { signup } = useAuth()
  const { field, submit, formError, busy } = useForm(
    { name: '', email: '', password: '', confirm: '', question: securityQuestions[0], answer: '' },
    (v) => ({
      name: v.name.trim() ? '' : 'Enter your name.',
      email: emailError(v.email),
      password: passwordError(v.password),
      confirm: v.confirm === v.password ? '' : 'Passwords do not match.',
      answer: v.answer.trim() ? '' : 'Enter an answer you will remember.',
    }),
    signup,
  )

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Create your account</h1>
      <p className="mt-2 text-muted">Your data stays in this browser.</p>
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        <FormError message={formError} />
        <Input label="Name" autoComplete="name" maxLength={50} {...field('name')} />
        <Input label="Email" type="email" autoComplete="email" {...field('email')} />
        <Input label="Password" type="password" autoComplete="new-password" {...field('password')} />
        <Input label="Confirm password" type="password" autoComplete="new-password" {...field('confirm')} />
        <Select label="Security question" {...field('question')}>
          {securityQuestions.map((q) => <option key={q}>{q}</option>)}
        </Select>
        <Input label="Answer" autoComplete="off" {...field('answer')} />
        <Button type="submit" className="w-full" disabled={busy}>Create account</Button>
      </form>
      <p className="mt-6 text-sm text-muted">
        Already registered? <Link to="/login" className="font-semibold text-accent">Log in</Link>
      </p>
    </>
  )
}
