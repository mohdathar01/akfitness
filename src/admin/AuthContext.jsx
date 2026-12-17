import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, setUnauthorizedHandler, tokenStore } from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(tokenStore.get()))

  const logout = useCallback(() => {
    tokenStore.clear()
    setAdmin(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(logout)
    if (!tokenStore.get()) return
    api('/auth/me')
      .then((d) => setAdmin(d.admin))
      .catch(() => logout())
      .finally(() => setLoading(false))
  }, [logout])

  const startSession = useCallback(({ token, admin: a }) => {
    tokenStore.set(token)
    setAdmin(a)
  }, [])

  const value = useMemo(
    () => ({
      admin,
      loading,
      setAdmin,
      logout,
      login: (email, password) => api('/auth/login', { method: 'POST', body: { email, password }, auth: false }).then(startSession),
      signup: (body) => api('/auth/signup', { method: 'POST', body, auth: false }).then(startSession),
    }),
    [admin, loading, logout, startSession],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
