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
    // Ne pas révéler l'adresse de connexion admin : retour au portail Mon compte
    return <Navigate to="/mon-compte" replace />
  }
  if (
    requiredPermission &&
    !currentAdmin.permissions.includes(requiredPermission)
  ) {
    return <Navigate to="/admin" replace />
  }
  return <Outlet />
}
