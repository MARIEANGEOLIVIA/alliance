import { Navigate, Outlet } from 'react-router-dom'
import { useApp } from '../context/useApp'

export function MemberProtectedRoute() {
  const { currentMember } = useApp()
  if (!currentMember) {
    return <Navigate to="/connexion-membre" replace />
  }
  return <Outlet />
}

export function AdminProtectedRoute({ requiredPermission }) {
  const { currentAdmin } = useApp()
  if (!currentAdmin) {
    return <Navigate to="/connexion-admin" replace />
  }
  if (
    requiredPermission &&
    !currentAdmin.permissions.includes(requiredPermission)
  ) {
    return <Navigate to="/admin" replace />
  }
  return <Outlet />
}
