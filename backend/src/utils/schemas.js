import { z } from 'zod'

const blankToNull = (v) => (v === '' || v === undefined ? null : v)

export const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id')
export const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s-]{10,15}$/, 'Enter a valid phone number')
export const optionalEmail = z.union([z.literal(''), z.email('Enter a valid email').trim().toLowerCase()])
export const date = z.coerce.date({ error: 'Invalid date' })
export const optionalDate = z.preprocess(blankToNull, z.coerce.date({ error: 'Invalid date' }).nullable())
export const money = z.coerce.number({ error: 'Enter an amount' }).min(0, 'Amount cannot be negative').max(10_000_000)
export const method = z.enum(['cash', 'upi', 'card', 'bank'])
export const password = z.string().min(8, 'Password must be at least 8 characters').max(128)

/** Drop keys whose value is undefined (so PATCH only touches sent fields). */
export const defined = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined))
