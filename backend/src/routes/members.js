import { Router } from 'express'
import { z } from 'zod'
import Member, { EXPIRING_DAYS } from '../models/Member.js'
import Payment from '../models/Payment.js'
import Plan from '../models/Plan.js'
import { nextSeq } from '../models/Counter.js'
import { validate } from '../middleware/validate.js'
import { HttpError, addMonths, endOfDay, escapeRegex, notFound, pagination, startOfDay } from '../utils/http.js'
import { date, defined, method, money, objectId, optionalDate, optionalEmail, phone } from '../utils/schemas.js'

const router = Router()
const DAY = 24 * 60 * 60 * 1000

const details = {
  name: z.string().trim().min(2, 'Enter the member name').max(80),
  phone,
  email: optionalEmail.optional(),
  gender: z.enum(['male', 'female', 'other'], { error: 'Select gender' }),
  dob: optionalDate.optional(),
  address: z.string().trim().max(250).optional(),
  emergencyContact: z.string().trim().max(80).optional(),
  personalTraining: z.boolean().optional(),
  notes: z.string().trim().max(1000).optional(),
}

const createSchema = z.object({
  ...details,
  planId: objectId,
  startDate: optionalDate.optional(),
  amountPaid: money.optional(),
  method: method.optional(),
})

const updateSchema = z
  .object({ ...details, startDate: date.optional(), endDate: date.optional() })
  .partial()
  .refine((b) => !(b.startDate && b.endDate) || b.endDate > b.startDate, {
    message: 'End date must be after start date',
    path: ['endDate'],
  })

const renewSchema = z.object({
  planId: objectId,
  startDate: optionalDate.optional(),
  amount: money,
  method: method.default('cash'),
  note: z.string().trim().max(300).optional(),
})

async function getPlan(id) {
  const plan = await Plan.findById(id)
  if (!plan) throw new HttpError(400, 'Selected plan does not exist')
  return plan
}

async function recordPayment({ member, plan, amount, method: m, periodStart, periodEnd, note, admin }) {
  return Payment.create({
    receiptNo: `RCPT-${String(await nextSeq('receipt')).padStart(5, '0')}`,
    member: member._id,
    plan: plan?._id,
    planName: plan?.name || '',
    amount,
    method: m || 'cash',
    periodStart,
    periodEnd,
    note: note || '',
    recordedBy: admin?._id,
  })
}

/** status: active (not expired) | expiring (ends within 7 days) | expired */
function statusFilter(status) {
  const now = new Date()
  if (status === 'active') return { endDate: { $gte: now } }
  if (status === 'expiring') return { endDate: { $gte: now, $lte: new Date(now.getTime() + EXPIRING_DAYS * DAY) } }
  if (status === 'expired') return { endDate: { $lt: now } }
  return {}
}

const SORTS = {
  newest: { createdAt: -1 },
  name: { name: 1 },
  ending: { endDate: 1 },
}

router.get('/', async (req, res) => {
  const { page, limit, skip } = pagination(req.query)
  const filter = statusFilter(req.query.status)
  if (['male', 'female', 'other'].includes(req.query.gender)) filter.gender = req.query.gender
  if (req.query.q) {
    const rx = new RegExp(escapeRegex(String(req.query.q).trim()), 'i')
    filter.$or = [{ name: rx }, { phone: rx }, { memberId: rx }]
  }
  const sort = SORTS[req.query.sort] || SORTS.newest

  const [items, total] = await Promise.all([
    Member.find(filter).sort(sort).skip(skip).limit(limit),
    Member.countDocuments(filter),
  ])
  res.json({ items, total, page, pages: Math.ceil(total / limit) })
})

router.post('/', validate(createSchema), async (req, res) => {
  const { planId, startDate, amountPaid, method: m, ...data } = req.body
  const plan = await getPlan(planId)
  const start = startOfDay(startDate || new Date())
  const end = endOfDay(new Date(addMonths(start, plan.durationMonths).getTime() - DAY))

  const member = await Member.create({
    ...defined(data),
    memberId: `AKF-${String(await nextSeq('member')).padStart(4, '0')}`,
    plan: plan._id,
    planName: plan.name,
    startDate: start,
    endDate: end,
    joinDate: start,
  })

  const amount = amountPaid ?? plan.price
  let payment = null
  if (amount > 0) {
    payment = await recordPayment({ member, plan, amount, method: m, periodStart: start, periodEnd: end, admin: req.admin })
  }
  res.status(201).json({ member, payment })
})

router.get('/:id', async (req, res) => {
  const member = await Member.findById(req.params.id)
  if (!member) throw notFound('Member')
  const payments = await Payment.find({ member: member._id }).sort({ paidOn: -1 })
  const totalPaid = payments.reduce((s, p) => s + p.amount, 0)
  res.json({ member, payments, totalPaid })
})

router.patch('/:id', validate(updateSchema), async (req, res) => {
  const member = await Member.findById(req.params.id)
  if (!member) throw notFound('Member')
  member.set(defined(req.body))
  if (req.body.endDate) member.endDate = endOfDay(req.body.endDate)
  if (member.endDate <= member.startDate) throw new HttpError(400, 'End date must be after start date')
  await member.save()
  res.json({ member })
})

/** Renew: new period starts the day after the current one ends (or today if already expired). */
router.post('/:id/renew', validate(renewSchema), async (req, res) => {
  const member = await Member.findById(req.params.id)
  if (!member) throw notFound('Member')
  const plan = await getPlan(req.body.planId)

  const nextDay = startOfDay(new Date(member.endDate.getTime() + DAY))
  const today = startOfDay()
  const start = startOfDay(req.body.startDate || (nextDay > today ? nextDay : today))
  const end = endOfDay(new Date(addMonths(start, plan.durationMonths).getTime() - DAY))

  member.set({ plan: plan._id, planName: plan.name, startDate: start, endDate: end })
  await member.save()

  const payment =
    req.body.amount > 0
      ? await recordPayment({
          member,
          plan,
          amount: req.body.amount,
          method: req.body.method,
          periodStart: start,
          periodEnd: end,
          note: req.body.note,
          admin: req.admin,
        })
      : null

  res.json({ member, payment })
})

router.delete('/:id', async (req, res) => {
  const member = await Member.findByIdAndDelete(req.params.id)
  if (!member) throw notFound('Member')
  await Payment.deleteMany({ member: member._id })
  res.json({ message: 'Member and their payments deleted' })
})

export default router
