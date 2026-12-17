import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MessageSquare, Phone, Trash2, UserPlus } from 'lucide-react'
import { api } from '../../lib/api'
import { WhatsAppIcon } from '../../components/ui'
import { useApi } from '../useApi'
import { fmtDateTime } from '../format'
import { Badge, Btn, Card, Empty, ErrorNote, PageHeader, Pagination, Select, Spinner, Tabs } from '../components/ui'

const TABS = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'joined', label: 'Joined' },
  { value: 'closed', label: 'Closed' },
  { value: '', label: 'All' },
]

const wa = (phone) => {
  const d = phone.replace(/\D/g, '')
  return d.length === 10 ? `91${d}` : d
}

export default function Enquiries() {
  const navigate = useNavigate()
  const [status, setStatus] = useState('new')
  const [page, setPage] = useState(1)
  const [actionError, setActionError] = useState('')
  const { data, error, loading, reload } = useApi('/enquiries', { status, page })
  const items = data?.items || []

  const setEnquiryStatus = async (e, value) => {
    try {
      await api(`/enquiries/${e._id}`, { method: 'PATCH', body: { status: value } })
      reload()
    } catch (err) {
      setActionError(err.message)
    }
  }

  const remove = async (e) => {
    if (!window.confirm(`Delete enquiry from ${e.name}?`)) return
    try {
      await api(`/enquiries/${e._id}`, { method: 'DELETE' })
      reload()
    } catch (err) {
      setActionError(err.message)
    }
  }

  const convert = (e) => {
    setEnquiryStatus(e, 'joined')
    navigate('/admin/members?new=1', { state: { prefill: { name: e.name, phone: e.phone, notes: e.message || '' } } })
  }

  return (
    <>
      <PageHeader title="Enquiries" subtitle="Leads from the website's enquiry form" />
      <div className="mb-4">
        <Tabs
          value={status}
          onChange={(v) => {
            setStatus(v)
            setPage(1)
          }}
          options={TABS}
        />
      </div>
      <ErrorNote>{error || actionError}</ErrorNote>

      <Card className="overflow-hidden">
        {loading && !data ? (
          <Spinner />
        ) : items.length === 0 ? (
          <Empty icon={MessageSquare} title="Nothing here" text="When someone fills the form on the website, it shows up here." />
        ) : (
          <div className="divide-y divide-line">
            {items.map((e) => (
              <div key={e._id} className="flex flex-col gap-3 px-5 py-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{e.name}</p>
                    <Badge status={e.status} />
                  </div>
                  <p className="mt-0.5 text-sm text-white/60">
                    {e.phone} · {fmtDateTime(e.createdAt)}
                  </p>
                  {e.interest && <p className="mt-1 text-sm text-brand-light">Interested in: {e.interest}</p>}
                  {e.message && <p className="mt-1 whitespace-pre-line text-sm text-white/70">{e.message}</p>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a href={`tel:${e.phone}`} aria-label="Call">
                    <Btn size="sm" variant="ghost">
                      <Phone size={14} />
                    </Btn>
                  </a>
                  <a href={`https://wa.me/${wa(e.phone)}?text=${encodeURIComponent(`Hi ${e.name}, thanks for your enquiry at Azad Khan Fitness!`)}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                    <Btn size="sm" variant="ghost">
                      <WhatsAppIcon className="h-3.5 w-3.5 text-[#25d366]" />
                    </Btn>
                  </a>
                  <Select value={e.status} onChange={(ev) => setEnquiryStatus(e, ev.target.value)} className="!w-auto !py-1.5 text-xs" aria-label="Status">
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="joined">Joined</option>
                    <option value="closed">Closed</option>
                  </Select>
                  <Btn size="sm" onClick={() => convert(e)}>
                    <UserPlus size={14} /> Make Member
                  </Btn>
                  <Btn size="sm" variant="subtle" onClick={() => remove(e)} aria-label="Delete" className="hover:text-red-300">
                    <Trash2 size={14} />
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        )}
        <Pagination page={data?.page} pages={data?.pages} onChange={setPage} />
      </Card>
    </>
  )
}
