import { useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Search, UserPlus, Users } from 'lucide-react'
import { useApi, useDebounced } from '../useApi'
import { fmtDate } from '../format'
import MemberForm from '../components/MemberForm'
import { Badge, Btn, Card, Empty, ErrorNote, Input, Modal, PageHeader, Pagination, Select, Spinner, Tabs } from '../components/ui'

const STATUS_TABS = [
  { value: '', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'expiring', label: 'Expiring' },
  { value: 'expired', label: 'Expired' },
]

function daysText(m) {
  if (m.status === 'expired') return `Ended ${fmtDate(m.endDate)}`
  return `${m.daysLeft} day${m.daysLeft === 1 ? '' : 's'} left`
}

export default function Members() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { state: prefill } = useLocation()

  const status = params.get('status') || ''
  const sort = params.get('sort') || 'newest'
  const page = Number(params.get('page')) || 1
  const adding = params.get('new') === '1'

  const [q, setQ] = useState('')
  const search = useDebounced(q)

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    if (!('page' in patch)) next.delete('page')
    setParams(next, { replace: true })
  }

  const { data, error, loading, reload } = useApi('/members', { status, sort, page, q: search, limit: 20 })
  const items = data?.items || []

  const closeAdd = () => update({ new: '' })

  return (
    <>
      <PageHeader
        title="Members"
        subtitle={data ? `${data.total} member${data.total === 1 ? '' : 's'}` : ' '}
        actions={
          <Btn onClick={() => update({ new: '1' })}>
            <UserPlus size={18} /> Add Member
          </Btn>
        }
      />

      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone or member ID…" className="pl-10" />
        </div>
        <Tabs value={status} onChange={(v) => update({ status: v })} options={STATUS_TABS} />
        <Select value={sort} onChange={(e) => update({ sort: e.target.value })} className="md:w-44" aria-label="Sort">
          <option value="newest">Newest first</option>
          <option value="ending">Ending soonest</option>
          <option value="name">Name A–Z</option>
        </Select>
      </div>

      <ErrorNote>{error}</ErrorNote>

      <Card className="overflow-hidden">
        {loading && !data ? (
          <Spinner />
        ) : items.length === 0 ? (
          <Empty
            icon={Users}
            title={search || status ? 'No members match' : 'No members yet'}
            text={search || status ? 'Try a different search or filter.' : 'Add your first member to start tracking memberships and fees.'}
            action={
              !search && !status && (
                <Btn onClick={() => update({ new: '1' })}>
                  <UserPlus size={18} /> Add Member
                </Btn>
              )
            }
          />
        ) : (
          <>
            {/* Desktop table */}
            <table className="hidden w-full text-sm md:table">
              <thead className="border-b border-line text-left text-xs uppercase tracking-wider text-white/45">
                <tr>
                  <th className="px-5 py-3 font-semibold">Member</th>
                  <th className="px-5 py-3 font-semibold">Phone</th>
                  <th className="px-5 py-3 font-semibold">Plan</th>
                  <th className="px-5 py-3 font-semibold">Valid Till</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {items.map((m) => (
                  <tr key={m.id} onClick={() => navigate(`/admin/members/${m.id}`)} className="cursor-pointer transition hover:bg-white/[.03]">
                    <td className="px-5 py-3.5">
                      <Link to={`/admin/members/${m.id}`} onClick={(e) => e.stopPropagation()} className="font-semibold hover:text-brand">
                        {m.name}
                      </Link>
                      <p className="text-xs text-white/40">
                        {m.memberId} · <span className="capitalize">{m.gender}</span>
                        {m.personalTraining && ' · PT'}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 text-white/70">{m.phone}</td>
                    <td className="px-5 py-3.5 text-white/70">{m.planName || '—'}</td>
                    <td className="px-5 py-3.5">
                      <p>{fmtDate(m.endDate)}</p>
                      <p className="text-xs text-white/40">{daysText(m)}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge status={m.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile list */}
            <div className="divide-y divide-line md:hidden">
              {items.map((m) => (
                <Link key={m.id} to={`/admin/members/${m.id}`} className="flex items-center justify-between gap-3 px-4 py-3.5 active:bg-white/5">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{m.name}</p>
                    <p className="truncate text-xs text-white/45">
                      {m.memberId} · {m.phone}
                    </p>
                    <p className="text-xs text-white/45">{daysText(m)}</p>
                  </div>
                  <Badge status={m.status} />
                </Link>
              ))}
            </div>
          </>
        )}
        <Pagination page={data?.page} pages={data?.pages} onChange={(p) => update({ page: String(p) })} />
      </Card>

      <Modal open={adding} onClose={closeAdd} title="Add Member" wide>
        <MemberForm
          prefill={prefill?.prefill}
          onCancel={closeAdd}
          onSaved={(m) => {
            reload()
            navigate(`/admin/members/${m.id}`, { replace: true })
          }}
        />
      </Modal>
    </>
  )
}
