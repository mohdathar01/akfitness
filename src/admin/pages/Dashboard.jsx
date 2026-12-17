import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowRight, CalendarClock, IndianRupee, MessageSquare, UserPlus, Users } from 'lucide-react'
import { useAuth } from '../AuthContext'
import { useApi } from '../useApi'
import { fmtDate, money, METHODS } from '../format'
import { Badge, Btn, Card, ErrorNote, PageHeader, Spinner } from '../components/ui'

function Stat({ icon: Icon, label, value, sub, to, accent }) {
  const body = (
    <Card className={`h-full p-5 transition ${to ? 'hover:border-white/25' : ''}`}>
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{label}</p>
        <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent || 'bg-brand/15 text-brand'}`}>
          <Icon size={18} />
        </span>
      </div>
      <p className="mt-3 font-display text-4xl tracking-wide">{value}</p>
      {sub && <p className="mt-1 text-xs text-white/45">{sub}</p>}
    </Card>
  )
  return to ? <Link to={to}>{body}</Link> : body
}

function MemberRow({ m, right }) {
  return (
    <Link to={`/admin/members/${m.id}`} className="flex items-center justify-between gap-3 px-5 py-3 transition hover:bg-white/[.03]">
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{m.name}</p>
        <p className="text-xs text-white/45">
          {m.memberId} · {m.phone}
        </p>
      </div>
      {right}
    </Link>
  )
}

function Panel({ title, link, children, empty }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 className="font-semibold">{title}</h2>
        {link && (
          <Link to={link} className="flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        )}
      </div>
      {children?.length ? <div className="divide-y divide-line">{children}</div> : <p className="px-5 py-8 text-center text-sm text-white/40">{empty}</p>}
    </Card>
  )
}

export default function Dashboard() {
  const { admin } = useAuth()
  const { data, error, loading } = useApi('/dashboard')

  const [hour] = useState(() => new Date().getHours())
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle={`${greet}, ${admin?.name?.split(' ')[0] || 'Admin'} 👋`}
        actions={
          <Link to="/admin/members?new=1">
            <Btn>
              <UserPlus size={18} /> Add Member
            </Btn>
          </Link>
        }
      />
      <ErrorNote>{error}</ErrorNote>
      {loading && !data ? (
        <Spinner />
      ) : (
        data && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
              <Stat
                icon={Users}
                label="Active Members"
                value={data.members.active}
                sub={`${data.members.total} total · ${data.members.newThisMonth} joined this month`}
                to="/admin/members?status=active"
              />
              <Stat
                icon={CalendarClock}
                label="Expiring in 7 days"
                value={data.members.expiring}
                sub="Remind them to renew"
                to="/admin/members?status=expiring"
                accent="bg-amber-500/15 text-amber-300"
              />
              <Stat
                icon={IndianRupee}
                label="Collected this month"
                value={money(data.revenue.thisMonth)}
                sub={`Last month ${money(data.revenue.lastMonth)}`}
                to="/admin/payments"
                accent="bg-emerald-500/15 text-emerald-300"
              />
              <Stat
                icon={MessageSquare}
                label="New Enquiries"
                value={data.enquiries.new}
                sub="From the website"
                to="/admin/enquiries"
                accent="bg-sky-500/15 text-sky-300"
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Panel title="Expiring soon" link="/admin/members?status=expiring" empty="No memberships ending this week.">
                {data.expiringSoon.map((m) => (
                  <MemberRow
                    key={m.id}
                    m={m}
                    right={
                      <span className="shrink-0 text-right text-xs">
                        <Badge status="expiring">{m.daysLeft <= 0 ? 'Today' : `${m.daysLeft} day${m.daysLeft > 1 ? 's' : ''} left`}</Badge>
                        <span className="mt-1 block text-white/40">{fmtDate(m.endDate)}</span>
                      </span>
                    }
                  />
                ))}
              </Panel>

              <Panel title="Expired in last 30 days" link="/admin/members?status=expired" empty="Nobody's membership has lapsed recently.">
                {data.recentlyExpired.map((m) => (
                  <MemberRow
                    key={m.id}
                    m={m}
                    right={
                      <span className="shrink-0 text-right text-xs">
                        <Badge status="expired" />
                        <span className="mt-1 block text-white/40">{fmtDate(m.endDate)}</span>
                      </span>
                    }
                  />
                ))}
              </Panel>

              <Panel title="Recent payments" link="/admin/payments" empty="No payments recorded yet.">
                {data.recentPayments.map((p) => (
                  <div key={p._id} className="flex items-center justify-between gap-3 px-5 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{p.member?.name || 'Deleted member'}</p>
                      <p className="text-xs text-white/45">
                        {fmtDate(p.paidOn)} · {METHODS[p.method]} {p.planName && `· ${p.planName}`}
                      </p>
                    </div>
                    <p className="shrink-0 font-semibold text-emerald-300">{money(p.amount)}</p>
                  </div>
                ))}
              </Panel>

              <Card className="overflow-hidden">
                <div className="border-b border-line px-5 py-4">
                  <h2 className="font-semibold">Collection — last 6 months</h2>
                </div>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-line">
                    {[...data.revenue.byMonth].reverse().map((r) => (
                      <tr key={`${r.year}-${r.month}`}>
                        <td className="px-5 py-3 text-white/70">
                          {r.month} {r.year}
                        </td>
                        <td className="px-5 py-3 text-right font-semibold tabular-nums">{money(r.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-line px-5 py-3 text-xs text-white/50">
                  <span>Active men: {data.members.gender.male || 0}</span>
                  <span>Active women: {data.members.gender.female || 0}</span>
                  {data.members.gender.other ? <span>Other: {data.members.gender.other}</span> : null}
                </div>
              </Card>
            </div>

            {data.members.total === 0 && (
              <Card className="flex items-start gap-3 border-amber-500/30 bg-amber-500/5 p-5 text-sm text-amber-200">
                <AlertTriangle size={20} className="mt-0.5 shrink-0" />
                <p>
                  Getting started: first set your membership fees in{' '}
                  <Link to="/admin/plans" className="font-semibold underline">
                    Plans &amp; Fees
                  </Link>
                  , then add your members.
                </p>
              </Card>
            )}
          </div>
        )
      )}
    </>
  )
}
