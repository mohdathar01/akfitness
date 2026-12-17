import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './AuthContext'
import AdminLayout from './components/AdminLayout'
import { Spinner } from './components/ui'
import { Login, Signup } from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import MemberDetail from './pages/MemberDetail'
import Payments from './pages/Payments'
import Plans from './pages/Plans'
import Enquiries from './pages/Enquiries'
import SettingsPage from './pages/Settings'

function Protected({ children }) {
  const { admin, loading } = useAuth()
  if (loading) return <Spinner className="min-h-screen bg-ink" />
  if (!admin) return <Navigate to="/admin/login" replace />
  return children
}

function GuestOnly({ children }) {
  const { admin, loading } = useAuth()
  if (loading) return <Spinner className="min-h-screen bg-ink" />
  if (admin) return <Navigate to="/admin" replace />
  return children
}

/** Keeps search engines out of the admin panel. */
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    const prevTitle = document.title
    document.title = 'Admin | Azad Khan Fitness'
    return () => {
      meta.remove()
      document.title = prevTitle
    }
  }, [])
}

export default function AdminApp() {
  useNoIndex()
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<GuestOnly><Login /></GuestOnly>} />
        <Route path="signup" element={<GuestOnly><Signup /></GuestOnly>} />
        <Route element={<Protected><AdminLayout /></Protected>}>
          <Route index element={<Dashboard />} />
          <Route path="members" element={<Members />} />
          <Route path="members/:id" element={<MemberDetail />} />
          <Route path="payments" element={<Payments />} />
          <Route path="plans" element={<Plans />} />
          <Route path="enquiries" element={<Enquiries />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
