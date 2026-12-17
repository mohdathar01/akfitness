import mongoose from 'mongoose'
import { env } from './config/env.js'
import { connectDB } from './config/db.js'
import Plan from './models/Plan.js'
import app from './app.js'

/** First run: create the three plans shown on the website (prices can be set in the admin panel). */
async function seedPlans() {
  if (await Plan.estimatedDocumentCount()) return
  await Plan.insertMany([
    { name: 'Kickstart', durationMonths: 3, price: 0, tagline: 'Build the habit. Feel the change.', sortOrder: 1 },
    { name: 'Commit', durationMonths: 6, price: 0, tagline: 'Visible results need consistency.', sortOrder: 2 },
    { name: 'Transform', durationMonths: 12, price: 0, tagline: 'A full year to rebuild your body.', featured: true, sortOrder: 3 },
  ])
  console.log('✔ Default membership plans created — set their prices in Admin → Plans')
}

async function start() {
  try {
    await connectDB()
    await seedPlans()
  } catch (err) {
    console.error('✖ Could not connect to MongoDB:', err.message)
    process.exit(1)
  }

  const server = app.listen(env.port, () => console.log(`✔ API running on http://localhost:${env.port}`))

  const shutdown = (signal) => {
    console.log(`${signal} received, shutting down…`)
    server.close(() => mongoose.connection.close().then(() => process.exit(0)))
    setTimeout(() => process.exit(1), 10000).unref()
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

start()
