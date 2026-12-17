const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
export const money = (n) => inr.format(n || 0)

export const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'

export const fmtDateTime = (d) =>
  d
    ? new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: 'numeric', minute: '2-digit' })
    : '—'

/** yyyy-mm-dd for <input type="date"> in local time */
export const toInputDate = (d) => {
  if (!d) return ''
  const x = new Date(d)
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`
}

export const durationLabel = (m) => (m % 12 === 0 ? `${m / 12} Year${m > 12 ? 's' : ''}` : `${m} Month${m > 1 ? 's' : ''}`)

export const METHODS = { cash: 'Cash', upi: 'UPI', card: 'Card', bank: 'Bank Transfer' }
