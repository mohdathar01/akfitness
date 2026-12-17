import crypto from 'node:crypto'
import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { z } from 'zod'
import { env } from '../config/env.js'
import Admin from '../models/Admin.js'
import { requireAuth, requireOwner, signToken } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { HttpError, notFound } from '../utils/http.js'
import { password } from '../utils/schemas.js'

const router = Router()

// Slow down password guessing: 10 attempts per 15 minutes per IP.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many attempts. Please try again in 15 minutes.' },
})

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest()
const keyMatches = (given) => Boolean(env.signupKey) && crypto.timingSafeEqual(sha(given), sha(env.signupKey))

const session = (admin) => ({ token: signToken(admin), admin })

/** Tells the login page whether signup is possible and whether a key is needed. */
router.get('/setup', async (_req, res) => {
  const hasAdmin = (await Admin.estimatedDocumentCount()) > 0
  res.json({ hasAdmin, signupOpen: !hasAdmin || Boolean(env.signupKey), keyRequired: hasAdmin })
})

const signupSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(80),
  email: z.email('Enter a valid email').trim().toLowerCase(),
  password,
  signupKey: z.string().optional(),
})

router.post('/signup', authLimiter, validate(signupSchema), async (req, res) => {
  const { name, email, password: pw, signupKey } = req.body
  const isFirst = (await Admin.countDocuments()) === 0

  if (!isFirst) {
    if (!env.signupKey) throw new HttpError(403, 'Signup is closed. Ask the owner to add you.')
    if (!keyMatches(signupKey || '')) throw new HttpError(403, 'Invalid signup key')
  }
  if (await Admin.exists({ email })) throw new HttpError(409, 'An account with this email already exists')

  const admin = await Admin.create({ name, email, password: pw, role: isFirst ? 'owner' : 'admin' })
  res.status(201).json(session(admin))
})

const loginSchema = z.object({
  email: z.email('Enter a valid email').trim().toLowerCase(),
  password: z.string().min(1, 'Enter your password'),
})

router.post('/login', authLimiter, validate(loginSchema), async (req, res) => {
  const admin = await Admin.findOne({ email: req.body.email }).select('+password')
  if (!admin || !(await admin.checkPassword(req.body.password))) {
    throw new HttpError(401, 'Wrong email or password')
  }
  admin.lastLoginAt = new Date()
  await admin.save()
  res.json(session(admin))
})

router.get('/me', requireAuth, (req, res) => res.json({ admin: req.admin }))

router.patch(
  '/me',
  requireAuth,
  validate(z.object({ name: z.string().trim().min(2).max(80) })),
  async (req, res) => {
    req.admin.name = req.body.name
    await req.admin.save()
    res.json({ admin: req.admin })
  },
)

router.post(
  '/password',
  requireAuth,
  authLimiter,
  validate(z.object({ currentPassword: z.string().min(1, 'Enter your current password'), newPassword: password })),
  async (req, res) => {
    const admin = await Admin.findById(req.admin.id).select('+password')
    if (!(await admin.checkPassword(req.body.currentPassword))) {
      throw new HttpError(400, 'Current password is wrong')
    }
    admin.password = req.body.newPassword
    await admin.save()
    res.json({ message: 'Password updated' })
  },
)

// ── Owner: manage admin accounts ──────────────────────────
router.get('/admins', requireAuth, requireOwner, async (_req, res) => {
  res.json({ admins: await Admin.find().sort({ createdAt: 1 }) })
})

router.post(
  '/admins',
  requireAuth,
  requireOwner,
  validate(signupSchema.omit({ signupKey: true })),
  async (req, res) => {
    if (await Admin.exists({ email: req.body.email })) {
      throw new HttpError(409, 'An account with this email already exists')
    }
    const admin = await Admin.create({ ...req.body, role: 'admin' })
    res.status(201).json({ admin })
  },
)

router.delete('/admins/:id', requireAuth, requireOwner, async (req, res) => {
  if (req.params.id === req.admin.id) throw new HttpError(400, 'You cannot delete your own account')
  const admin = await Admin.findByIdAndDelete(req.params.id)
  if (!admin) throw notFound('Admin')
  res.json({ message: 'Admin removed' })
})

export default router
