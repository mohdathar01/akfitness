import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LogIn, UserPlus } from 'lucide-react'
import { logo } from '../../photos'
import { api } from '../../lib/api'
import { useAuth } from '../AuthContext'
import { Btn, ErrorNote, Field, Input } from '../components/ui'

function Shell({ title, subtitle, children, footer }) {
  return (
    <div className="grain flex min-h-screen items-center justify-center bg-ink px-4 py-10 font-sans text-white">
      <div className="pointer-events-none fixed -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand/15 blur-[140px]" />
      <div className="relative w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <img src={logo} alt="Azad Khan Fitness" className="h-20 w-20 rounded-full drop-shadow-[0_0_25px_rgba(243,107,28,.45)]" />
          <h1 className="mt-5 font-display text-4xl tracking-wide">{title}</h1>
          <p className="mt-1 text-sm text-white/50">{subtitle}</p>
        </div>
        <div className="rounded-2xl border border-line bg-card p-6 shadow-2xl md:p-8">{children}</div>
        <div className="mt-6 text-center text-sm text-white/50">{footer}</div>
      </div>
    </div>
  )
}

function PasswordInput(props) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <Input {...props} type={show ? 'text' : 'password'} className="pr-11" />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'Hide password' : 'Show password'}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-white/40 hover:text-white"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
}

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [setup, setSetup] = useState(null)

  useEffect(() => {
    api('/auth/setup', { auth: false }).then(setSetup).catch(() => {})
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(form.email, form.password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Shell
      title="Admin Login"
      subtitle="Azad Khan Fitness — Gym Management"
      footer={
        setup?.signupOpen && (
          <>
            {setup.hasAdmin ? 'Have a signup key? ' : 'First time here? '}
            <Link to="/admin/signup" className="font-semibold text-brand hover:underline">
              Create admin account
            </Link>
          </>
        )
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <ErrorNote>{error}</ErrorNote>
        <Field label="Email">
          <Input type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </Field>
        <Field label="Password">
          <PasswordInput required autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </Field>
        <Btn type="submit" loading={busy} className="w-full py-3">
          <LogIn size={18} /> Log In
        </Btn>
      </form>
    </Shell>
  )
}

export function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', signupKey: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [setup, setSetup] = useState(null)

  useEffect(() => {
    api('/auth/setup', { auth: false })
      .then(setSetup)
      .catch((err) => setError(err.message))
  }, [])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('Passwords do not match')
    setBusy(true)
    try {
      const { confirm: _c, ...body } = form
      await signup(body)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const closed = setup && !setup.signupOpen

  return (
    <Shell
      title={setup && !setup.hasAdmin ? 'Set Up Owner Account' : 'Create Admin Account'}
      subtitle={
        setup && !setup.hasAdmin
          ? 'The first account becomes the gym owner account.'
          : 'You need the signup key from the gym owner.'
      }
      footer={
        <>
          Already have an account?{' '}
          <Link to="/admin/login" className="font-semibold text-brand hover:underline">
            Log in
          </Link>
        </>
      }
    >
      {closed ? (
        <p className="text-center text-sm text-white/60">
          Signup is closed. Ask the gym owner to create an account for you from Admin → Settings.
        </p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <ErrorNote>{error}</ErrorNote>
          <Field label="Full Name">
            <Input required autoComplete="name" value={form.name} onChange={set('name')} />
          </Field>
          <Field label="Email">
            <Input type="email" required autoComplete="email" value={form.email} onChange={set('email')} />
          </Field>
          <Field label="Password" hint="At least 8 characters">
            <PasswordInput required minLength={8} autoComplete="new-password" value={form.password} onChange={set('password')} />
          </Field>
          <Field label="Confirm Password">
            <PasswordInput required minLength={8} autoComplete="new-password" value={form.confirm} onChange={set('confirm')} />
          </Field>
          {setup?.keyRequired && (
            <Field label="Signup Key">
              <Input required value={form.signupKey} onChange={set('signupKey')} />
            </Field>
          )}
          <Btn type="submit" loading={busy} disabled={!setup} className="w-full py-3">
            <UserPlus size={18} /> Create Account
          </Btn>
        </form>
      )}
    </Shell>
  )
}
