// Backend base URL. Set VITE_API_URL in .env.local (dev) or in your hosting
// dashboard (production), e.g. https://azad-khan-fitness-api.onrender.com
const BASE = (import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:5000' : '')).replace(/\/$/, '')
export const API_URL = `${BASE}/api`

const TOKEN_KEY = 'akf_admin_token'
export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message)
    this.status = status
    this.details = details
  }
}

let onUnauthorized = () => {}
export const setUnauthorizedHandler = (fn) => (onUnauthorized = fn)

/** fetch wrapper: JSON in/out, adds the admin token, throws ApiError with the server message. */
export async function api(path, { method = 'GET', body, query, signal, auth = true, keepalive } = {}) {
  const url = new URL(API_URL + path, window.location.origin)
  if (query) {
    Object.entries(query).forEach(([k, v]) => v !== undefined && v !== '' && v !== null && url.searchParams.set(k, v))
  }

  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  const token = auth && tokenStore.get()
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(url, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined, signal, keepalive })
  } catch (err) {
    if (err.name === 'AbortError') throw err
    throw new ApiError(0, 'Cannot reach the server. Check your internet connection.')
  }

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401 && token) onUnauthorized()
    throw new ApiError(res.status, data.message || `Request failed (${res.status})`, data.details)
  }
  return data
}
