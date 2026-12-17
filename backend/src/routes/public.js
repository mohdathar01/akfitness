import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { z } from 'zod'
import Plan from '../models/Plan.js'
import Enquiry from '../models/Enquiry.js'
import { validate } from '../middleware/validate.js'
import { phone } from '../utils/schemas.js'

/** Endpoints the public website uses — no login needed. */
const router = Router()

router.get('/plans', async (_req, res) => {
  const plans = await Plan.find({ active: true })
    .sort({ sortOrder: 1, durationMonths: 1 })
    .select('name durationMonths price tagline featured')
  res.set('Cache-Control', 'public, max-age=60')
  res.json({ plans })
})

// Stop form spam: 5 enquiries per 10 minutes per IP.
const enquiryLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many enquiries. Please call or WhatsApp us instead.' },
})

const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(80),
  phone,
  interest: z.string().trim().max(80).optional(),
  message: z.string().trim().max(1000).optional(),
  website: z.string().max(0).optional(), // honeypot — real people leave it empty
})

router.post('/enquiries', enquiryLimiter, validate(enquirySchema), async (req, res) => {
  const { website: _honeypot, ...data } = req.body
  await Enquiry.create(data)
  res.status(201).json({ message: 'Thanks! We will contact you soon.' })
})

export default router
