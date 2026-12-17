import { useState } from 'react'
import { api } from '../../lib/api'
import { useApi } from '../useApi'
import { durationLabel, money, toInputDate } from '../format'
import { Btn, ErrorNote, Field, Input, Select, Textarea } from './ui'

const empty = {
  name: '',
  phone: '',
  email: '',
  gender: '',
  dob: '',
  address: '',
  emergencyContact: '',
  personalTraining: false,
  notes: '',
  planId: '',
  startDate: toInputDate(new Date()),
  amountPaid: '',
  method: 'cash',
}

/** Add a new member (with first payment) or edit an existing member's details. */
export default function MemberForm({ member, prefill, onSaved, onCancel }) {
  const editing = Boolean(member)
  const { data: planData } = useApi(editing ? null : '/plans')
  const plans = (planData?.plans || []).filter((p) => p.active)

  const [form, setForm] = useState(() =>
    editing
      ? {
          ...empty,
          ...member,
          email: member.email || '',
          dob: toInputDate(member.dob),
          startDate: toInputDate(member.startDate),
          endDate: toInputDate(member.endDate),
        }
      : { ...empty, ...prefill },
  )
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const plan = plans.find((p) => p._id === form.planId)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setErrors({})
    setBusy(true)

    const details = {
      name: form.name,
      phone: form.phone,
      email: form.email,
      gender: form.gender,
      dob: form.dob || null,
      address: form.address,
      emergencyContact: form.emergencyContact,
      personalTraining: form.personalTraining,
      notes: form.notes,
    }

    try {
      const res = editing
        ? await api(`/members/${member.id}`, {
            method: 'PATCH',
            body: { ...details, startDate: form.startDate, endDate: form.endDate },
          })
        : await api('/members', {
            method: 'POST',
            body: {
              ...details,
              planId: form.planId,
              startDate: form.startDate,
              amountPaid: form.amountPaid === '' ? undefined : Number(form.amountPaid),
              method: form.method,
            },
          })
      onSaved(res.member)
    } catch (err) {
      setError(err.message)
      if (err.details) setErrors(Object.fromEntries(err.details.map((d) => [d.field, d.message])))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <ErrorNote>{error}</ErrorNote>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name *" error={errors.name}>
          <Input required value={form.name} onChange={set('name')} />
        </Field>
        <Field label="Phone *" error={errors.phone}>
          <Input required type="tel" inputMode="tel" value={form.phone} onChange={set('phone')} placeholder="98765 43210" />
        </Field>
        <Field label="Gender *" error={errors.gender}>
          <Select required value={form.gender} onChange={set('gender')}>
            <option value="">Select…</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </Select>
        </Field>
        <Field label="Date of Birth" error={errors.dob}>
          <Input type="date" value={form.dob} onChange={set('dob')} />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input type="email" value={form.email} onChange={set('email')} />
        </Field>
        <Field label="Emergency Contact" error={errors.emergencyContact}>
          <Input value={form.emergencyContact} onChange={set('emergencyContact')} placeholder="Name & phone" />
        </Field>
        <Field label="Address" className="sm:col-span-2" error={errors.address}>
          <Input value={form.address} onChange={set('address')} />
        </Field>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" checked={form.personalTraining} onChange={set('personalTraining')} className="h-4 w-4 accent-brand" />
        Personal training
      </label>

      <div className="rounded-xl border border-line bg-ink/60 p-4">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-brand">Membership</p>
        {editing ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Start Date" error={errors.startDate}>
              <Input type="date" required value={form.startDate} onChange={set('startDate')} />
            </Field>
            <Field label="End Date" error={errors.endDate} hint="Use Renew to extend with a payment">
              <Input type="date" required value={form.endDate} onChange={set('endDate')} />
            </Field>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Plan *" error={errors.planId} className="sm:col-span-2">
              <Select
                required
                value={form.planId}
                onChange={(e) => {
                  const p = plans.find((x) => x._id === e.target.value)
                  setForm((f) => ({ ...f, planId: e.target.value, amountPaid: p ? String(p.price) : '' }))
                }}
              >
                <option value="">Select plan…</option>
                {plans.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name} — {durationLabel(p.durationMonths)} — {money(p.price)}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Start Date" error={errors.startDate}>
              <Input type="date" required value={form.startDate} onChange={set('startDate')} />
            </Field>
            <Field label="Amount Paid (₹)" error={errors.amountPaid} hint={plan ? `Plan fee ${money(plan.price)}` : undefined}>
              <Input type="number" min="0" inputMode="numeric" value={form.amountPaid} onChange={set('amountPaid')} />
            </Field>
            <Field label="Payment Method" className="sm:col-span-2">
              <Select value={form.method} onChange={set('method')}>
                <option value="cash">Cash</option>
                <option value="upi">UPI</option>
                <option value="card">Card</option>
                <option value="bank">Bank Transfer</option>
              </Select>
            </Field>
          </div>
        )}
      </div>

      <Field label="Notes" error={errors.notes}>
        <Textarea value={form.notes} onChange={set('notes')} placeholder="Goals, injuries, timing preference…" />
      </Field>

      <div className="flex justify-end gap-2 border-t border-line pt-4">
        <Btn variant="ghost" onClick={onCancel}>
          Cancel
        </Btn>
        <Btn type="submit" loading={busy}>
          {editing ? 'Save Changes' : 'Add Member'}
        </Btn>
      </div>
    </form>
  )
}
