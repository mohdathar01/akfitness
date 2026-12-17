import dotenv from 'dotenv'
dotenv.config({ quiet: true })

// The gym is in India: day/month boundaries (expiry dates, monthly revenue) use IST
// even when the server runs in UTC.
process.env.TZ ||= 'Asia/Kolkata'

const required = ['MONGODB_URI', 'JWT_SECRET']
const missing = required.filter((k) => !process.env[k])
if (missing.length) {
  console.error(`✖ Missing environment variables: ${missing.join(', ')}. Copy .env.example to .env and fill them in.`)
  process.exit(1)
}

const isProd = process.env.NODE_ENV === 'production'

if (isProd && process.env.JWT_SECRET.length < 32) {
  console.error('✖ JWT_SECRET must be at least 32 characters in production.')
  process.exit(1)
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  isProd,
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  signupKey: process.env.ADMIN_SIGNUP_KEY || '',
  clientOrigins: (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean),
}
