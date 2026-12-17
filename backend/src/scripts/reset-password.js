// Forgot the admin password? Run on the server / your PC (with backend/.env filled in):
//   npm run reset-password -- owner@email.com NewPassword123
import mongoose from 'mongoose'
import '../config/env.js'
import { connectDB } from '../config/db.js'
import Admin from '../models/Admin.js'

const [email, password] = process.argv.slice(2)
if (!email || !password || password.length < 8) {
  console.error('Usage: npm run reset-password -- <email> <new-password (min 8 chars)>')
  process.exit(1)
}

await connectDB()
const admin = await Admin.findOne({ email: email.toLowerCase() })
if (!admin) {
  console.error(`✖ No admin with email ${email}`)
} else {
  admin.password = password
  await admin.save()
  console.log(`✔ Password reset for ${admin.email}`)
}
await mongoose.disconnect()
