import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { FormError } from '../components/ui/FormError'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { useToast } from '../hooks/useToast'
import { emailError, passwordError } from '../utils/validation'

export default function Profile() {
  const { user, updateProfile, changePassword, deleteAccount } = useAuth()
  const toast = useToast()
  const [confirming, setConfirming] = useState(false)

  const details = useForm(
    { name: user.name, email: user.email },
    (v) => ({ name: v.name.trim() ? '' : 'Enter your name.', email: emailError(v.email) }),
    (v) => {
      updateProfile(v)
      toast('Profile saved')
    },
  )
  const password = useForm(
    { current: '', next: '', confirm: '' },
    (v) => ({
      current: v.current ? '' : 'Enter your current password.',
      next: passwordError(v.next),
      confirm: v.confirm === v.next ? '' : 'Passwords do not match.',
    }),
    async (v, clear) => {
      await changePassword(v.current, v.next)
      clear()
      toast('Password changed')
    },
  )

  return (
    <>
      <PageHeader title="Profile" description="Your account details." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card title="Personal details">
          <form onSubmit={details.submit} noValidate className="space-y-4">
            <FormError message={details.formError} />
            <Input label="Name" maxLength={50} {...details.field('name')} />
            <Input label="Email" type="email" {...details.field('email')} />
            <Button type="submit">Save profile</Button>
          </form>
        </Card>
        <Card title="Change password">
          <form onSubmit={password.submit} noValidate className="space-y-4">
            <FormError message={password.formError} />
            <Input label="Current password" type="password" autoComplete="current-password" {...password.field('current')} />
            <Input label="New password" type="password" autoComplete="new-password" {...password.field('next')} />
            <Input label="Confirm new password" type="password" autoComplete="new-password" {...password.field('confirm')} />
            <Button type="submit" disabled={password.busy}>Change password</Button>
          </form>
        </Card>
        <Card title="Delete account" className="lg:col-span-2">
          <p className="mb-4 text-sm text-muted">Removes this account and its data from this browser.</p>
          <Button variant="danger" onClick={() => setConfirming(true)}>Delete account</Button>
        </Card>
      </div>
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Delete your account?"
        message="All transactions, budgets and categories will be lost. This cannot be undone."
        confirmLabel="Delete account"
        onConfirm={deleteAccount}
      />
    </>
  )
}
