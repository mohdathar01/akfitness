import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CreditCard, ExternalLink, LayoutDashboard, LogOut, Menu, MessageSquare, Settings, Tags, Users, X } from 'lucide-react'
import { logo } from '../../photos'
import { useAuth } from '../AuthContext'

const LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/members', label: 'Members', icon: Users },
  { to: '/admin/payments', label: 'Payments', icon: CreditCard },
  { to: '/admin/plans', label: 'Plans & Fees', icon: Tags },
  { to: '/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

function Brand() {
  return (
    <Link to="/admin" className="flex items-center gap-3">
      <img src={logo} alt="" className="h-10 w-10 rounded-full" />
      <div className="leading-none">
        <p className="font-display text-xl tracking-wide">
          AK <span className="text-brand">Fitness</span>
        </p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">Admin Panel</p>
      </div>
    </Link>
  )
}

function Nav({ onNavigate }) {
  const { admin, logout } = useAuth()
  return (
    <div className="flex h-full flex-col">
      <nav className="flex-1 space-y-1">
        {LINKS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive ? 'bg-brand text-black' : 'text-white/65 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-line pt-4">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
        >
          <ExternalLink size={18} /> View Website
        </a>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut size={18} /> Log Out
        </button>
        <div className="mt-3 rounded-lg bg-white/5 px-3 py-2.5">
          <p className="truncate text-sm font-semibold">{admin?.name}</p>
          <p className="truncate text-xs text-white/45">{admin?.email}</p>
        </div>
      </div>
    </div>
  )
}

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Braces matter: newer browsers make scrollTo() return a Promise, and an effect
  // may only return a cleanup function.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen bg-ink font-sans text-white">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col gap-8 border-r border-line bg-ink-soft p-5 lg:flex">
        <Brand />
        <Nav />
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-ink-soft/95 px-4 py-3 backdrop-blur lg:hidden">
        <Brand />
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-lg p-2 hover:bg-white/5">
          <Menu size={24} />
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-black/70" />
          <aside
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col gap-8 border-r border-line bg-ink-soft p-5"
          >
            <div className="flex items-center justify-between">
              <Brand />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-lg p-2 hover:bg-white/5">
                <X size={22} />
              </button>
            </div>
            <Nav onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <main className="px-4 py-6 md:px-8 md:py-8 lg:ml-64">
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
