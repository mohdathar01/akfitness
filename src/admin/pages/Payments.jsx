import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CreditCard } from 'lucide-react'
import { useApi } from '../useApi'
import { fmtDate, METHODS, money, toInputDate } from '../format'
import { Card, Empty, ErrorNote, Field, Input, PageHeader, Pagination, Select, Spinner } from '../components/ui'

const now = new Date()
const PRESETS = {
  month: { label: 'This month', from: new Date(now.getFullYear(), now.getMonth(), 1), to: now },
  last: { label: 'Last month', from: new Date(now.getFullYear(), now.getMonth() - 1, 1), to: new Date(now.getFullYear(), now.getMonth(), 0) },
  year: { label: 'This year', from: new Date(now.getFullYear(), 0, 1), to: now },
  all: { label: 'All time', from: null, to: null },
}

export default function Payments() {
  const [range, setRange] = useState({ from: toInputDate(PRESETS.month.from), to: toInputDate(PRESETS.month.to) })
  const [method, setMethod] = useState('')
  const [page, setPage] = useState(1)

  const { data, error, loading } = useApi('/payments', { ...range, method, page, limit: 25 })
  const items = data?.items || []

  const preset = (key) => {
    const p = PRESETS[key]
    setRange({ from: toInputDate(p.from), to: toInputDate(p.to) })
    setPage(1)
  }

  return (
    <>
      <PageHeader title="Payments" subtitle="Every fee collected, with receipt numbers" />

      <Card className="mb-4 p-4">
        <div className="flex flex-wrap gap-2">
          {Object.entries(PRESETS).map(([k, p]) => (
            <button
              key={k}
              type="button"
              onClick={() => preset(k)}
              className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-white/65 transition hover:border-brand hover:text-white"
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Field label="From">
            <Input type="date" value={range.from} onChange={(e) => {
                setRange({ ...range, from: e.target.value })
                setPage(1)
              }} />
          </Field>
          <Field label="To">
            <Input type="date" value={range.to} onChange={(e) => {
                setRange({ ...range, to: e.target.value })
                setPage(1)
              }} />
          </Field>
          <Field label="Method">
            <Select value={method} onChange={(e) => {
                setMethod(e.target.value)
                setPage(1)
              }}>
              <option value="">All methods</option>
              {Object.entries(METHODS).map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </Card>

      {data && (
        <div className="mb-4 grid grid-cols-2 gap-3">
          <Card className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/45">Total collected</p>
            <p className="mt-1 font-display text-3xl tracking-wide text-emerald-300 md:text-4xl">{money(data.totalAmount)}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/45">Payments</p>
            <p className="mt-1 font-display text-3xl tracking-wide md:text-4xl">{data.total}</p>
          </Card>
        </div>
      )}

      <ErrorNote>{error}</ErrorNote>

      <Card className="overflow-hidden">
        {loading && !data ? (
          <Spinner />
        ) : items.length === 0 ? (
          <Empty icon={CreditCard} title="No payments in this period" text="Payments appear here when you add a member, renew, or add a payment." />
        ) : (
          <div className="divide-y divide-line">
            {items.map((p) => (
              <div key={p._id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                <div className="min-w-0">
                  {p.member ? (
                    <Link to={`/admin/members/${p.member._id}`} className="truncate font-semibold hover:text-brand">
                      {p.member.name}
                    </Link>
                  ) : (
                    <p className="font-semibold text-white/50">Deleted member</p>
                  )}
                  <p className="truncate text-xs text-white/45">
                    {p.receiptNo} · {fmtDate(p.paidOn)} · {METHODS[p.method]}
                    {p.planName && ` · ${p.planName}`}
                  </p>
                  {p.note && <p className="truncate text-xs text-white/55">{p.note}</p>}
                </div>
                <p className="shrink-0 font-semibold tabular-nums text-emerald-300">{money(p.amount)}</p>
              </div>
            ))}
          </div>
        )}
        <Pagination page={data?.page} pages={data?.pages} onChange={setPage} />
      </Card>
    </>
  )
}
