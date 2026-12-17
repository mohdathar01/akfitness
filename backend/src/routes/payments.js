import { Router } from 'express'
import mongoose from 'mongoose'
import { z } from 'zod'
import Payment from '../models/Payment.js'
import Member from '../models/Member.js'
import { nextSeq } from '../models/Counter.js'
import { validate } from '../middleware/validate.js'
import { endOfDay, notFound, pagination, startOfDay } from '../utils/http.js'
import { method, money, objectId, optionalDate } from '../utils/schemas.js'

const router = Router()
const METHODS = ['cash', 'upi', 'card', 'bank']

function buildFilter(query) {
  const filter = {}
  const from = query.from ? new Date(String(query.from)) : null
  const to = query.to ? new Date(String(query.to)) : null
  if ((from && !isNaN(from)) || (to && !isNaN(to))) {
    filter.paidOn = {}
    if (from && !isNaN(from)) filter.paidOn.$gte = startOfDay(from)
    if (to && !isNaN(to)) filter.paidOn.$lte = endOfDay(to)
  }
  if (METHODS.includes(query.method)) filter.method = query.method
  if (mongoose.isValidObjectId(query.member)) filter.member = new mongoose.Types.ObjectId(String(query.member))
  return filter
}

router.get('/', async (req, res) => {
  const { page, limit, skip } = pagination(req.query)
  const filter = buildFilter(req.query)
  const [items, total, sum] = await Promise.all([
    Payment.find(filter).sort({ paidOn: -1 }).skip(skip).limit(limit).populate('member', 'name memberId phone'),
    Payment.countDocuments(filter),
    Payment.aggregate([{ $match: filter }, { $group: { _id: null, amount: { $sum: '$amount' } } }]),
  ])
  res.json({ items, total, page, pages: Math.ceil(total / limit), totalAmount: sum[0]?.amount || 0 })
})

/** A payment that does not change the membership dates (e.g. balance due, PT fee). */
const paymentSchema = z.object({
  memberId: objectId,
  amount: money.refine((n) => n > 0, 'Amount must be more than 0'),
  method: method.default('cash'),
  paidOn: optionalDate.optional(),
  note: z.string().trim().max(300).optional(),
})

router.post('/', validate(paymentSchema), async (req, res) => {
  const member = await Member.findById(req.body.memberId)
  if (!member) throw notFound('Member')
  const payment = await Payment.create({
    receiptNo: `RCPT-${String(await nextSeq('receipt')).padStart(5, '0')}`,
    member: member._id,
    planName: member.planName,
    amount: req.body.amount,
    method: req.body.method,
    paidOn: req.body.paidOn || new Date(),
    note: req.body.note || '',
    recordedBy: req.admin._id,
  })
  res.status(201).json({ payment })
})

router.delete('/:id', async (req, res) => {
  const payment = await Payment.findByIdAndDelete(req.params.id)
  if (!payment) throw notFound('Payment')
  res.json({ message: 'Payment deleted' })
})

export default router
