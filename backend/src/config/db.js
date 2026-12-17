import mongoose from 'mongoose'
import { env } from './env.js'

// Query filters are always built server-side from validated values (never from raw
// req.query / req.body objects), and Express 5's simple query parser never produces
// nested objects — so `$` operator injection is not possible.
mongoose.set('strictQuery', true)

export async function connectDB() {
  await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 10000 })
  console.log(`✔ MongoDB connected (${mongoose.connection.name})`)
}
