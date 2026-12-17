import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarPlus, Pencil, Phone, Plus, Trash2 } from 'lucide-react'
import { api } from '../../lib/api'
import { WhatsAppIcon } from '../../components/ui'
import { useApi } from '../useApi'
import { durationLabel, fmtDate, METHODS, money, toInputDate } from '../format'
import MemberForm from '../components/MemberForm'
import { Badge, Btn, Card, ErrorNote, Field, Input, Modal, Select, Spinner, Textarea } from '../components/ui'

const waNumber = (phone) => {
  const digits = phone.replace(/\D/g, '')
  return digits.length === 10 ? `91${digits}` : digits
}

function reminderText(m) {
  return m.status === 'expired'
    ? `Hi ${m.name}, your Azad Khan Fitness membership ended on ${fmtDate(m.endDate)}. Renew today and get back on track! 💪`
    : `Hi ${m.name}, a reminder from Azad Khan Fitness: your membership ends on ${fmtDate(m.endDate)}. Please renew to keep training without a break. 💪`
}

function RenewForm({ member, onDone, onCancel }) {
  const { data } = useApi('/plans')
  const plans = (data?.plans || []).filter((p) => p.active)
  const [form, setForm] = useState({ planId: member.plan || '', amount: '', method: 'cash', startDate: '', note: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const plan = plans.find((p) => p._id === form.planId)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api(`/members/${member.id}/renew`, {
        method: 'POST',
        body: {
          planId: form.planId,
          amount: Number(form.amount === '' ? plan?.price || 0 : form.amount),
          method: form.method,
          startDate: form.startDate || null,
          note: form.note,
        },
      })
      onDone()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <ErrorNote>{error}</ErrorNote>
      <Field label="Plan *">
        <Select required value={form.planId} onChange={set('planId')}>
          <option value="">Select plan…</option>
          {plans.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} — {durationLabel(p.durationMonths)} — {money(p.price)}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Amount Paid (₹)" hint={plan ? `Plan fee ${money(plan.price)}` : undefined}>
          <Input type="number" min="0" inputMode="numeric" placeholder={plan ? String(plan.price) : ''} value={form.amount} onChange={set('amount')} />
        </Field>
        <Field label="Method">
          <Select value={form.method} onChange={set('method')}>
            {Object.entries(METHODS).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field
        label="New period starts"
        hint={
          member.status === 'expired'
            ? 'Leave empty to start today'
            : `Leave empty to continue after the current end date (${fmtDate(member.endDate)})`
        }
      >
        <Input type="date" value={form.startDate} onChange={set('startDate')} />
      </Field>
      <Field label="Note">
        <Textarea rows={2} value={form.note} onChange={set('note')} />
      </Field>
      <div className="flex justify-end gap-2 border-t border-line pt-4">
        <Btn variant="ghost" onClick={onCancel}>
          Cancel
        </Btn>
        <Btn type="submit" loading={busy}>
          Renew Membership
        </Btn>
      </div>
    </form>
  )
}

function PaymentForm({ member, onDone, onCancel }) {
  const [form, setForm] = useState(() => ({ amount: '', method: 'cash', paidOn: toInputDate(new Date()), note: '' }))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api('/payments', { method: 'POST', body: { ...form, amount: Number(form.amount), memberId: member.id } })
      onDone()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <p className="text-sm text-white/55">For balance dues, PT fees etc. This does not change the membership dates — use Renew for that.</p>
      <ErrorNote>{error}</ErrorNote>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Amount (₹) *">
          <Input type="number" min="1" required inputMode="numeric" value={form.amount} onChange={set('amount')} />
        </Field>
        <Field label="Method">
          <Select value={form.method} onChange={set('method')}>
            {Object.entries(METHODS).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Date" className="sm:col-span-2">
          <Input type="date" required value={form.paidOn} onChange={set('paidOn')} />
        </Field>
      </div>
      <Field label="Note">
        <Textarea rows={2} value={form.note} onChange={set('note')} placeholder="e.g. Balance of joining fee" />
      </Field>
      <div className="flex justify-end gap-2 border-t border-line pt-4">
        <Btn variant="ghost" onClick={onCancel}>
          Cancel
        </Btn>
        <Btn type="submit" loading={busy}>
          Save Payment
        </Btn>
      </div>
    </form>
  )
}

function Info({ label, children }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-white/40">{label}</p>
      <p className="mt-1 break-words text-sm">{children || '—'}</p>
    </div>
  )
}

export default function MemberDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, error, loading, reload } = useApi(`/members/${id}`)
  const [modal, setModal] = useState(null) // 'edit' | 'renew' | 'payment' | 'delete'
  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const close = () => setModal(null)
  const done = () => {
    close()
    reload()
  }

  const removeMember = async () => {
    setBusy(true)
    try {
      await api(`/members/${id}`, { method: 'DELETE' })
      navigate('/admin/members', { replace: true })
    } catch (err) {
      setActionError(err.message)
      setBusy(false)
    }
  }

  const removePayment = async (p) => {
    if (!window.confirm(`Delete payment ${p.receiptNo} of ${money(p.amount)}?`)) return
    try {
      await api(`/payments/${p._id}`, { method: 'DELETE' })
      reload()
    } catch (err) {
      setActionError(err.message)
    }
  }

  if (loading && !data) return <Spinner />
  if (error && !data)
    return (
      <div className="space-y-4">
        <ErrorNote>{error}</ErrorNote>
        <Link to="/admin/members" className="text-sm text-brand">
          ← Back to members
        </Link>
      </div>
    )

  const { member: m, payments, totalPaid } = data

  return (
    <>
      <Link to="/admin/members" className="mb-4 inline-flex items-center gap-2 text-sm text-white/55 hover:text-white">
        <ArrowLeft size={16} /> Members
      </Link>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-4xl tracking-wide md:text-5xl">{m.name}</h1>
            <Badge status={m.status} />
          </div>
          <p className="mt-1 text-sm text-white/50">
            {m.memberId} · Member since {fmtDate(m.joinDate)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`tel:${m.phone}`}>
            <Btn variant="ghost">
              <Phone size={16} /> Call
            </Btn>
          </a>
          <a href={`https://wa.me/${waNumber(m.phone)}?text=${encodeURIComponent(reminderText(m))}`} target="_blank" rel="noreferrer">
            <Btn variant="ghost">
              <WhatsAppIcon className="h-4 w-4 text-[#25d366]" /> Send Reminder
            </Btn>
          </a>
          <Btn variant="ghost" onClick={() => setModal('edit')}>
            <Pencil size={16} /> Edit
          </Btn>
        </div>
      </div>

      <ErrorNote>{actionError}</ErrorNote>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">Current Membership</p>
              <p className="mt-2 font-display text-3xl tracking-wide">{m.planName || 'No plan'}</p>
              <p className="mt-1 text-sm text-white/60">
                {fmtDate(m.startDate)} → {fmtDate(m.endDate)}
              </p>
            </div>
            <div className="text-right">
              <p className={`font-display text-5xl ${m.status === 'expired' ? 'text-red-300' : m.status === 'expiring' ? 'text-amber-300' : 'text-emerald-300'}`}>
                {m.status === 'expired' ? 0 : m.daysLeft}
              </p>
              <p className="text-xs text-white/45">days left</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
            <Btn onClick={() => setModal('renew')}>
              <CalendarPlus size={18} /> Renew Membership
            </Btn>
            <Btn variant="ghost" onClick={() => setModal('payment')}>
              <Plus size={18} /> Add Payment
            </Btn>
          </div>
        </Card>

        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Total Paid</p>
          <p className="mt-2 font-display text-4xl tracking-wide text-emerald-300">{money(totalPaid)}</p>
          <p className="mt-1 text-xs text-white/45">
            {payments.length} payment{payments.length === 1 ? '' : 's'}
          </p>
        </Card>

        <Card className="grid grid-cols-2 gap-5 p-5 lg:col-span-3 lg:grid-cols-4">
          <Info label="Phone">{m.phone}</Info>
          <Info label="Gender">
            <span className="capitalize">{m.gender}</span>
          </Info>
          <Info label="Date of Birth">{m.dob && fmtDate(m.dob)}</Info>
          <Info label="Email">{m.email}</Info>
          <Info label="Emergency Contact">{m.emergencyContact}</Info>
          <Info label="Personal Training">{m.personalTraining ? 'Yes' : 'No'}</Info>
          <Info label="Address">{m.address}</Info>
          <Info label="Notes">{m.notes}</Info>
        </Card>

        <Card className="overflow-hidden lg:col-span-3">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-semibold">Payment History</h2>
          </div>
          {payments.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-white/40">No payments recorded.</p>
          ) : (
            <div className="divide-y divide-line">
              {payments.map((p) => (
                <div key={p._id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">
                      {money(p.amount)} <span className="font-normal text-white/45">· {METHODS[p.method]}</span>
                    </p>
                    <p className="text-xs text-white/45">
                      {p.receiptNo} · {fmtDate(p.paidOn)}
                      {p.planName && ` · ${p.planName}`}
                      {p.periodStart && ` (${fmtDate(p.periodStart)} – ${fmtDate(p.periodEnd)})`}
                    </p>
                    {p.note && <p className="mt-0.5 text-xs text-white/55">{p.note}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => removePayment(p)}
                    aria-label="Delete payment"
                    className="shrink-0 rounded-lg p-2 text-white/35 transition hover:bg-red-500/10 hover:text-red-300"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="mt-10 border-t border-line pt-6">
        <Btn variant="danger" onClick={() => setModal('delete')}>
          <Trash2 size={16} /> Delete Member
        </Btn>
      </div>

      <Modal open={modal === 'edit'} onClose={close} title="Edit Member" wide>
        <MemberForm member={m} onCancel={close} onSaved={done} />
      </Modal>
      <Modal open={modal === 'renew'} onClose={close} title={`Renew — ${m.name}`}>
        <RenewForm member={m} onCancel={close} onDone={done} />
      </Modal>
      <Modal open={modal === 'payment'} onClose={close} title="Add Payment">
        <PaymentForm member={m} onCancel={close} onDone={done} />
      </Modal>
      <Modal open={modal === 'delete'} onClose={close} title="Delete Member?">
        <p className="text-sm text-white/65">
          This permanently deletes <b className="text-white">{m.name}</b> and all {payments.length} of their payment records. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Btn variant="ghost" onClick={close}>
            Cancel
          </Btn>
          <Btn variant="danger" loading={busy} onClick={removeMember}>
            Delete Permanently
          </Btn>
        </div>
      </Modal>
    </>
  )
}
