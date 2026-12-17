import mongoose from 'mongoose'
import { env } from '../config/env.js'

export function notFoundHandler(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` })
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  let status = err.status || err.statusCode || 500
  let message = err.message || 'Something went wrong'
  let details = err.details

  if (err instanceof mongoose.Error.ValidationError) {
    status = 400
    details = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }))
    message = details[0]?.message || 'Invalid data'
  } else if (err instanceof mongoose.Error.CastError) {
    status = 400
    message = `Invalid ${err.path}`
  } else if (err?.code === 11000) {
    status = 409
    message = `${Object.keys(err.keyValue || {})[0] || 'Value'} already exists`
  } else if (err?.type === 'entity.parse.failed') {
    status = 400
    message = 'Invalid JSON body'
  }

  if (status >= 500) {
    console.error(err)
    if (env.isProd) message = 'Something went wrong'
  }

  res.status(status).json({ message, ...(details && { details }) })
}
