import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, Loader2, X } from 'lucide-react'

export const inputCls =
  'w-full rounded-lg border border-line bg-ink px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:opacity-50'

export function Field({ label, error, hint, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      {label && <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/55">{label}</span>}
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-white/40">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  )
}

export const Input = (props) => <input {...props} className={`${inputCls} ${props.className || ''}`} />
export const Select = ({ children, ...props }) => (
  <select {...props} className={`${inputCls} ${props.className || ''}`}>
    {children}
  </select>
)
export const Textarea = (props) => <textarea rows={3} {...props} className={`${inputCls} resize-none ${props.className || ''}`} />

export function Btn({ variant = 'primary', size = 'md', loading, className = '', children, ...rest }) {
  const variants = {
    primary: 'bg-brand text-black hover:bg-brand-light',
    ghost: 'border border-line bg-card text-white hover:border-white/30',
    danger: 'border border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20',
    subtle: 'text-white/70 hover:bg-white/5 hover:text-white',
  }
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2.5 text-sm' }
  return (
    <button
      type="button"
      disabled={loading || rest.disabled}
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  )
}

export function Card({ className = '', children }) {
  return <div className={`rounded-xl border border-line bg-card ${className}`}>{children}</div>
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-4xl tracking-wide md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-white/50">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

const BADGE = {
  active: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  expiring: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  expired: 'bg-red-500/15 text-red-300 ring-red-500/30',
  new: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  contacted: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  joined: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  closed: 'bg-white/10 text-white/60 ring-white/15',
  owner: 'bg-brand/15 text-brand-light ring-brand/30',
  admin: 'bg-white/10 text-white/70 ring-white/15',
}

export function Badge({ status, children }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ring-1 ring-inset ${BADGE[status] || BADGE.closed}`}
    >
      {children || status}
    </span>
  )
}

export function Spinner({ className = '' }) {
  return (
    <div className={`flex items-center justify-center py-16 text-white/50 ${className}`}>
      <Loader2 className="animate-spin" size={28} />
    </div>
  )
}

export function Empty({ icon: Icon, title, text, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      {Icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-white/40">
          <Icon size={26} />
        </div>
      )}
      <p className="font-semibold">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm text-white/50">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function ErrorNote({ children }) {
  if (!children) return null
  return <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{children}</p>
}

export function Modal({ open, onClose, title, children, wide }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
        className={`flex max-h-[92svh] w-full flex-col rounded-t-2xl border border-line bg-ink-soft shadow-2xl sm:rounded-2xl ${wide ? 'sm:max-w-2xl' : 'sm:max-w-md'}`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl tracking-wide">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-white/60 hover:bg-white/5 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  )
}

export function Pagination({ page, pages, onChange }) {
  if (!pages || pages <= 1) return null
  return (
    <div className="flex items-center justify-between border-t border-line px-4 py-3 text-sm text-white/60">
      <span>
        Page {page} of {pages}
      </span>
      <div className="flex gap-2">
        <Btn size="sm" variant="ghost" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
          <ChevronLeft size={16} />
        </Btn>
        <Btn size="sm" variant="ghost" disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="Next page">
          <ChevronRight size={16} />
        </Btn>
      </div>
    </div>
  )
}

/** Small segmented filter (All / Active / Expiring / Expired …) */
export function Tabs({ value, onChange, options }) {
  return (
    <div className="flex gap-1 overflow-x-auto rounded-lg border border-line bg-ink p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition ${
            value === o.value ? 'bg-brand text-black' : 'text-white/60 hover:text-white'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
