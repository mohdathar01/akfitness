import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import morgan from 'morgan'
import mongoose from 'mongoose'
import { env } from './config/env.js'
import { requireAuth } from './middleware/auth.js'
import { errorHandler, notFoundHandler } from './middleware/error.js'
import authRoutes from './routes/auth.js'
import publicRoutes from './routes/public.js'
import planRoutes from './routes/plans.js'
import memberRoutes from './routes/members.js'
import paymentRoutes from './routes/payments.js'
import enquiryRoutes from './routes/enquiries.js'
import dashboardRoutes from './routes/dashboard.js'

const app = express()

app.set('trust proxy', 1) // behind Render / Railway / Nginx — needed for correct client IPs in rate limits
app.disable('x-powered-by')

app.use(helmet())
app.use(
  cors({
    origin(origin, cb) {
      // Allow same-origin / server-to-server requests (no Origin header) and listed sites.
      if (!origin || env.clientOrigins.includes(origin.replace(/\/$/, ''))) return cb(null, true)
      cb(null, false)
    },
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 86400,
  }),
)
app.use(compression())
app.use(express.json({ limit: '100kb' }))
app.use(morgan(env.isProd ? 'combined' : 'dev'))

app.get('/', (_req, res) => res.json({ name: 'Azad Khan Fitness API', status: 'ok' }))
app.get('/api/health', (_req, res) =>
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected', time: new Date() }),
)

app.use('/api/auth', authRoutes)
app.use('/api/public', publicRoutes)
app.use('/api/plans', requireAuth, planRoutes)
app.use('/api/members', requireAuth, memberRoutes)
app.use('/api/payments', requireAuth, paymentRoutes)
app.use('/api/enquiries', requireAuth, enquiryRoutes)
app.use('/api/dashboard', requireAuth, dashboardRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
