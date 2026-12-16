export function Eyebrow({ children, className = '' }) {
  return (
    <p
      className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand ${className}`}
    >
      <span className="h-px w-8 bg-brand" />
      {children}
    </p>
  )
}

import { Link } from 'react-router-dom'

export function Button({ href, to, children, variant = 'solid', className = '', ...rest }) {
  const base =
    'group inline-flex items-center justify-center gap-2 px-7 py-3.5 font-display text-xl tracking-wider transition-all duration-300'
  const styles = {
    solid:
      'bg-brand text-black hover:bg-white hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(243,107,28,.8)]',
    outline: 'border border-white/30 text-white hover:border-brand hover:text-brand',
    dark: 'bg-black text-white hover:bg-brand hover:text-black',
  }
  return (
    to ? (
      <Link to={to} className={`${base} ${styles[variant]} ${className}`} {...rest}>
        {children}
      </Link>
    ) : (
      <a href={href} className={`${base} ${styles[variant]} ${className}`} {...rest}>
        {children}
      </a>
    )
  )
}

export function Marquee({ items, className = '', reverse = false, separator = '✦' }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6">{t}</span>
          <span className="opacity-70">{separator}</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden="true">
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  )
}

export const InstagramIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const FacebookIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" />
  </svg>
)

export const WhatsAppIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.1 1.3 15.2 0 12 0 5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.6-8.3z" />
  </svg>
)
