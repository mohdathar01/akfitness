import { Router } from 'express'
import { z } from 'zod'
import Enquiry from '../models/Enquiry.js'
import { validate } from '../middleware/validate.js'
import { escapeRegex, notFound, pagination } from '../utils/http.js'

const router = Router()
const STATUSES = ['new', 'contacted', 'joined', 'closed']

router.get('/', async (req, res) => {
  const { page, limit, skip } = pagination(req.query)
  const filter = {}
  if (STATUSES.includes(req.query.status)) filter.status = req.query.status
  if (req.query.q) {
    const rx = new RegExp(escapeRegex(String(req.query.q).trim()), 'i')
    filter.$or = [{ name: rx }, { phone: rx }]
  }
  const [items, total] = await Promise.all([
    Enquiry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Enquiry.countDocuments(filter),
  ])
  res.json({ items, total, page, pages: Math.ceil(total / limit) })
})

router.patch('/:id', validate(z.object({ status: z.enum(STATUSES) })), async (req, res) => {
  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { returnDocument: 'after' })
  if (!enquiry) throw notFound('Enquiry')
  res.json({ enquiry })
})

router.delete('/:id', async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id)
  if (!enquiry) throw notFound('Enquiry')
  res.json({ message: 'Enquiry deleted' })
})

export default router
