import { useState } from 'react'
import { Pencil, Plus, Star, Tags, Trash2 } from 'lucide-react'
import { api } from '../../lib/api'
import { useApi } from '../useApi'
import { durationLabel, money } from '../format'
import { Badge, Btn, Card, Empty, ErrorNote, Field, Input, Modal, PageHeader, Spinner } from '../components/ui'

const blank = { name: '', durationMonths: '', price: '', tagline: '', featured: false, active: true, sortOrder: 0 }

function PlanForm({ plan, onDone, onCancel }) {
  const [form, setForm] = useState(plan ? { ...blank, ...plan } : blank)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const body = {
      name: form.name,
      durationMonths: Number(form.durationMonths),
      price: Number(form.price),
      tagline: form.tagline,
      featured: form.featured,
      active: form.active,
      sortOrder: Number(form.sortOrder) || 0,
    }
    try {
      await (plan ? api(`/plans/${plan._id}`, { method: 'PATCH', body }) : api('/plans', { method: 'POST', body }))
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
      <Field label="Plan Name *">
        <Input required value={form.name} onChange={set('name')} placeholder="e.g. Kickstart" />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Duration (months) *">
          <Input required type="number" min="1" max="60" value={form.durationMonths} onChange={set('durationMonths')} />
        </Field>
        <Field label="Fee (₹) *">
          <Input required type="number" min="0" value={form.price} onChange={set('price')} />
        </Field>
      </div>
      <Field label="Tagline" hint="Shown on the website">
        <Input value={form.tagline} onChange={set('tagline')} maxLength={140} />
      </Field>
      <Field label="Display order" hint="Lower numbers show first">
        <Input type="number" value={form.sortOrder} onChange={set('sortOrder')} />
      </Field>
      <div className="flex flex-col gap-3 text-sm">
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={form.active} onChange={set('active')} className="h-4 w-4 accent-brand" />
          Active — show on website & allow for new members
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={form.featured} onChange={set('featured')} className="h-4 w-4 accent-brand" />
          Highlight as &ldquo;Best Value&rdquo; on the website
        </label>
      </div>
      <div className="flex justify-end gap-2 border-t border-line pt-4">
        <Btn variant="ghost" onClick={onCancel}>
          Cancel
        </Btn>
        <Btn type="submit" loading={busy}>
          {plan ? 'Save Plan' : 'Create Plan'}
        </Btn>
      </div>
    </form>
  )
}

export default function Plans() {
  const { data, error, loading, reload } = useApi('/plans')
  const [editing, setEditing] = useState(null) // plan | 'new' | null
  const [actionError, setActionError] = useState('')
  const plans = data?.plans || []

  const done = () => {
    setEditing(null)
    reload()
  }

  const remove = async (p) => {
    if (!window.confirm(`Delete the "${p.name}" plan? Existing members keep their dates.`)) return
    try {
      await api(`/plans/${p._id}`, { method: 'DELETE' })
      reload()
    } catch (err) {
      setActionError(err.message)
    }
  }

  return (
    <>
      <PageHeader
        title="Plans & Fees"
        subtitle="Active plans and their fees appear on the website's Membership section"
        actions={
          <Btn onClick={() => setEditing('new')}>
            <Plus size={18} /> New Plan
          </Btn>
        }
      />
      <ErrorNote>{error || actionError}</ErrorNote>

      {loading && !data ? (
        <Spinner />
      ) : plans.length === 0 ? (
        <Card>
          <Empty icon={Tags} title="No plans yet" text="Create your membership plans and fees." />
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {plans.map((p) => (
            <Card key={p._id} className={`flex flex-col p-5 ${!p.active ? 'opacity-60' : ''} ${p.featured ? 'border-brand/60' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
                    {p.name} {p.featured && <Star size={13} fill="currentColor" />}
                  </p>
                  <p className="mt-2 font-display text-3xl tracking-wide">{durationLabel(p.durationMonths)}</p>
                </div>
                <Badge status={p.active ? 'active' : 'closed'}>{p.active ? 'Active' : 'Hidden'}</Badge>
              </div>
              <p className="mt-3 font-display text-4xl text-white">{p.price > 0 ? money(p.price) : <span className="text-amber-300">Set fee</span>}</p>
              {p.tagline && <p className="mt-2 text-sm text-white/55">{p.tagline}</p>}
              <div className="mt-5 flex gap-2 border-t border-line pt-4">
                <Btn size="sm" variant="ghost" onClick={() => setEditing(p)}>
                  <Pencil size={14} /> Edit
                </Btn>
                <Btn size="sm" variant="subtle" onClick={() => remove(p)} className="hover:text-red-300">
                  <Trash2 size={14} /> Delete
                </Btn>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing === 'new' ? 'New Plan' : 'Edit Plan'}>
        {editing && <PlanForm plan={editing === 'new' ? null : editing} onCancel={() => setEditing(null)} onDone={done} />}
      </Modal>
    </>
  )
}
