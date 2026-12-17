// Create an admin from the command line (with backend/.env filled in):
//   npm run create-admin -- <email> <password> [name] [owner|admin]
// If this is the first account it is always made the owner.
import mongoose from 'mongoose'
import '../config/env.js'
import { connectDB } from '../config/db.js'
import Admin from '../models/Admin.js'

const [email, password, name = 'Azad Khan', roleArg] = process.argv.slice(2)
if (!email || !password || password.length < 8) {
  console.error('Usage: npm run create-admin -- <email> <password (min 8 chars)> [name] [owner|admin]')
  process.exit(1)
}

await connectDB()
try {
  if (await Admin.exists({ email: email.toLowerCase() })) {
    console.error(`✖ ${email} already exists. Use "npm run reset-password" to change its password.`)
  } else {
    const isFirst = (await Admin.countDocuments()) === 0
    const role = isFirst || roleArg === 'owner' ? 'owner' : 'admin'
    const admin = await Admin.create({ name, email, password, role })
    console.log(`✔ Created ${admin.role} account: ${admin.email}`)
  }
} finally {
  await mongoose.disconnect()
}
