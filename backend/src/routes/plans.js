import { Router } from 'express'
import { z } from 'zod'
import Plan from '../models/Plan.js'
import { validate } from '../middleware/validate.js'
import { notFound } from '../utils/http.js'
import { defined, money } from '../utils/schemas.js'

const router = Router()

const planSchema = z.object({
  name: z.string().trim().min(2, 'Enter a plan name').max(60),
  durationMonths: z.coerce.number().int().min(1, 'At least 1 month').max(60),
  price: money,
  tagline: z.string().trim().max(140).optional(),
  featured: z.boolean().optional(),
  active: z.boolean().optional(),
  sortOrder: z.coerce.number().int().optional(),
})

router.get('/', async (_req, res) => {
  res.json({ plans: await Plan.find().sort({ sortOrder: 1, durationMonths: 1 }) })
})

router.post('/', validate(planSchema), async (req, res) => {
  res.status(201).json({ plan: await Plan.create(defined(req.body)) })
})

router.patch('/:id', validate(planSchema.partial()), async (req, res) => {
  const plan = await Plan.findByIdAndUpdate(req.params.id, defined(req.body), {
    returnDocument: 'after',
    runValidators: true,
  })
  if (!plan) throw notFound('Plan')
  res.json({ plan })
})

router.delete('/:id', async (req, res) => {
  const plan = await Plan.findByIdAndDelete(req.params.id)
  if (!plan) throw notFound('Plan')
  res.json({ message: 'Plan deleted' })
})

export default router
