import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import Admin from '../models/Admin.js'
import { HttpError } from '../utils/http.js'

export const signToken = (admin) =>
  jwt.sign({ sub: admin.id, role: admin.role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn })

/** Requires a valid "Authorization: Bearer <token>" header. Sets req.admin. */
export async function requireAuth(req, _res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) throw new HttpError(401, 'Please log in')

  let payload
  try {
    payload = jwt.verify(token, env.jwtSecret)
  } catch {
    throw new HttpError(401, 'Session expired, please log in again')
  }

  const admin = await Admin.findById(payload.sub)
  if (!admin) throw new HttpError(401, 'Account no longer exists')
  req.admin = admin
  next()
}

export const requireOwner = (req, _res, next) => {
  if (req.admin?.role !== 'owner') throw new HttpError(403, 'Only the owner can do this')
  next()
}
