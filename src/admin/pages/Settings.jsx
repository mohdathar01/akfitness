import { useState } from 'react'
import { KeyRound, Trash2, UserPlus } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../AuthContext'
import { useApi } from '../useApi'
import { fmtDate } from '../format'
import { Badge, Btn, Card, ErrorNote, Field, Input, Modal, PageHeader } from '../components/ui'

function Section({ title, text, children }) {
  return (
    <Card className="p-5 md:p-6">
      <h2 className="font-semibold">{title}</h2>
      {text && <p className="mt-1 text-sm text-white/50">{text}</p>}
      <div className="mt-5">{children}</div>
    </Card>
  )
}

function useForm(initial) {
  const [form, setForm] = useState(initial)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  return [form, set, setForm]
}

function Profile() {
  const { admin, setAdmin } = useAuth()
  const [form, set] = useForm({ name: admin.name })
  const [msg, setMsg] = useState({})
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const d = await api('/auth/me', { method: 'PATCH', body: form })
      setAdmin(d.admin)
      setMsg({ ok: 'Saved' })
    } catch (err) {
      setMsg({ error: err.message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Section title="Your Profile" text={`${admin.email} · ${admin.role === 'owner' ? 'Owner' : 'Admin'}`}>
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <Field label="Name" className="flex-1">
          <Input required minLength={2} value={form.name} onChange={set('name')} />
        </Field>
        <Btn type="submit" loading={busy}>
          Save
        </Btn>
      </form>
      {msg.ok && <p className="mt-2 text-sm text-emerald-300">{msg.ok}</p>}
      <div className="mt-2">
        <ErrorNote>{msg.error}</ErrorNote>
      </div>
    </Section>
  )
}

function Password() {
  const [form, set, setForm] = useForm({ currentPassword: '', newPassword: '', confirm: '' })
  const [msg, setMsg] = useState({})
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (form.newPassword !== form.confirm) return setMsg({ error: 'New passwords do not match' })
    setBusy(true)
    setMsg({})
    try {
      await api('/auth/password', { method: 'POST', body: { currentPassword: form.currentPassword, newPassword: form.newPassword } })
      setForm({ currentPassword: '', newPassword: '', confirm: '' })
      setMsg({ ok: 'Password changed' })
    } catch (err) {
      setMsg({ error: err.message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Section title="Change Password">
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-3">
        <Field label="Current">
          <Input type="password" required autoComplete="current-password" value={form.currentPassword} onChange={set('currentPassword')} />
        </Field>
        <Field label="New (min 8)">
          <Input type="password" required minLength={8} autoComplete="new-password" value={form.newPassword} onChange={set('newPassword')} />
        </Field>
        <Field label="Confirm New">
          <Input type="password" required minLength={8} autoComplete="new-password" value={form.confirm} onChange={set('confirm')} />
        </Field>
        <div className="sm:col-span-3">
          <ErrorNote>{msg.error}</ErrorNote>
          {msg.ok && <p className="text-sm text-emerald-300">{msg.ok}</p>}
          <Btn type="submit" loading={busy} className="mt-2">
            <KeyRound size={16} /> Update Password
          </Btn>
        </div>
      </form>
    </Section>
  )
}

function Admins() {
  const { admin: me } = useAuth()
  const { data, error, reload } = useApi('/auth/admins')
  const [adding, setAdding] = useState(false)
  const [form, set, setForm] = useForm({ name: '', email: '', password: '' })
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)

  const add = async (e) => {
    e.preventDefault()
    setBusy(true)
    setFormError('')
    try {
      await api('/auth/admins', { method: 'POST', body: form })
      setForm({ name: '', email: '', password: '' })
      setAdding(false)
      reload()
    } catch (err) {
      setFormError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (a) => {
    if (!window.confirm(`Remove ${a.name}'s admin access?`)) return
    await api(`/auth/admins/${a._id}`, { method: 'DELETE' }).then(reload).catch((err) => setFormError(err.message))
  }

  return (
    <Section title="Admin Accounts" text="People who can log in to this panel (e.g. the female trainer or front desk).">
      <ErrorNote>{error}</ErrorNote>
      <div className="divide-y divide-line rounded-lg border border-line">
        {(data?.admins || []).map((a) => (
          <div key={a._id} className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="flex items-center gap-2 truncate text-sm font-semibold">
                {a.name} <Badge status={a.role} />
              </p>
              <p className="truncate text-xs text-white/45">
                {a.email} · last login {fmtDate(a.lastLoginAt)}
              </p>
            </div>
            {a._id !== me._id && (
              <Btn size="sm" variant="subtle" onClick={() => remove(a)} aria-label={`Remove ${a.name}`} className="hover:text-red-300">
                <Trash2 size={14} />
              </Btn>
            )}
          </div>
        ))}
      </div>
      <Btn variant="ghost" className="mt-4" onClick={() => setAdding(true)}>
        <UserPlus size={16} /> Add Admin
      </Btn>

      <Modal open={adding} onClose={() => setAdding(false)} title="Add Admin">
        <form onSubmit={add} className="space-y-4">
          <ErrorNote>{formError}</ErrorNote>
          <Field label="Name">
            <Input required value={form.name} onChange={set('name')} />
          </Field>
          <Field label="Email">
            <Input type="email" required value={form.email} onChange={set('email')} />
          </Field>
          <Field label="Temporary Password" hint="Share it with them; they can change it in Settings.">
            <Input required minLength={8} value={form.password} onChange={set('password')} />
          </Field>
          <div className="flex justify-end gap-2 border-t border-line pt-4">
            <Btn variant="ghost" onClick={() => setAdding(false)}>
              Cancel
            </Btn>
            <Btn type="submit" loading={busy}>
              Create Admin
            </Btn>
          </div>
        </form>
      </Modal>
    </Section>
  )
}

export default function SettingsPage() {
  const { admin } = useAuth()
  return (
    <>
      <PageHeader title="Settings" />
      <div className="space-y-6">
        <Profile />
        <Password />
        {admin.role === 'owner' && <Admins />}
      </div>
    </>
  )
}
