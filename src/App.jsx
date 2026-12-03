import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { useApp } from './context/useApp'
import { PublicLayout } from './components/PublicLayout'
import { PrivateLayout } from './components/PrivateLayout'
import { AdminProtectedRoute, MemberProtectedRoute } from './components/ProtectedRoute'

import { HomePage } from './pages/public/HomePage'
import { AboutPage } from './pages/public/AboutPage'
import { ProgramsPage } from './pages/public/ProgramsPage'
import { BookstorePage } from './pages/public/BookstorePage'
import { BookDetailPage } from './pages/public/BookDetailPage'
import { ContactPage } from './pages/public/ContactPage'
import { MediathequePage } from './pages/public/MediathequePage'

import { AccountHubPage } from './pages/auth/AccountHubPage'
import { MemberLoginPage } from './pages/auth/MemberLoginPage'

// Espaces Membre et Administration chargés à la demande (code splitting) :
// les visiteurs du site public ne téléchargent pas ce code.
function lazyPage(loader, name) {
  return lazy(() => loader().then((module) => ({ default: module[name] })))
}

// Connexion admin : accessible uniquement par l'URL directe /mon-compte/admin
// (aucun lien public). Chargée à la demande pour ne pas apparaître dans le code public.
const AdminLoginPage = lazyPage(() => import('./pages/auth/AdminLoginPage'), 'AdminLoginPage')

const MemberDashboardPage = lazyPage(() => import('./pages/member/MemberDashboardPage'), 'MemberDashboardPage')
const MemberProfilePage = lazyPage(() => import('./pages/member/MemberProfilePage'), 'MemberProfilePage')
const MemberQrCodePage = lazyPage(() => import('./pages/member/MemberQrCodePage'), 'MemberQrCodePage')
const MemberProgramsPage = lazyPage(() => import('./pages/member/MemberProgramsPage'), 'MemberProgramsPage')
const MemberTeachingsPage = lazyPage(() => import('./pages/member/MemberTeachingsPage'), 'MemberTeachingsPage')
const MemberBookstorePage = lazyPage(() => import('./pages/member/MemberBookstorePage'), 'MemberBookstorePage')
const MemberContributionsPage = lazyPage(() => import('./pages/member/MemberContributionsPage'), 'MemberContributionsPage')
const MemberAttendancePage = lazyPage(() => import('./pages/member/MemberAttendancePage'), 'MemberAttendancePage')

const AdminDashboardPage = lazyPage(() => import('./pages/admin/AdminDashboardPage'), 'AdminDashboardPage')
const AdminMembersPage = lazyPage(() => import('./pages/admin/AdminMembersPage'), 'AdminMembersPage')
const AdminProgramsPage = lazyPage(() => import('./pages/admin/AdminProgramsPage'), 'AdminProgramsPage')
const AdminMediaPage = lazyPage(() => import('./pages/admin/AdminMediaPage'), 'AdminMediaPage')
const AdminBookstorePage = lazyPage(() => import('./pages/admin/AdminBookstorePage'), 'AdminBookstorePage')
const AdminContributionsPage = lazyPage(() => import('./pages/admin/AdminContributionsPage'), 'AdminContributionsPage')
const AdminAttendancePage = lazyPage(() => import('./pages/admin/AdminAttendancePage'), 'AdminAttendancePage')
const AdminAccessPage = lazyPage(() => import('./pages/admin/AdminAccessPage'), 'AdminAccessPage')

function PageLoader() {
  return (
    <div className="page-loader" role="status">
      <span className="page-loader-spinner" aria-hidden="true" />
      Chargement…
    </div>
  )
}

const MEMBER_NAV = [
  { to: '/membre', label: 'Tableau de bord', end: true },
  { to: '/membre/profil', label: 'Mon profil' },
  { to: '/membre/qr-code', label: 'Mon QR code' },
  { to: '/membre/programmes', label: 'Programmes & notifications' },
  { to: '/membre/enseignements', label: 'Médiathèque' },
  { to: '/membre/librairie', label: 'Librairie & commandes' },
  { to: '/membre/cotisations', label: 'Cotisations & contributions' },
  { to: '/membre/presences', label: 'Mes présences' },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function AdminPortalShell() {
  const { currentAdmin } = useApp()
  const perms = currentAdmin?.permissions || []

  const adminNav = [
    { to: '/admin', label: 'Tableau de bord', end: true },
    ...(perms.includes('members')
      ? [{ to: '/admin/membres', label: 'Gestion des membres' }]
      : []),
    ...(perms.includes('events')
      ? [{ to: '/admin/programmes', label: 'Programmes & notifications' }]
      : []),
    ...(perms.includes('media')
      ? [{ to: '/admin/mediatheque', label: 'Médiathèque audio' }]
      : []),
    ...(perms.includes('bookstore')
      ? [{ to: '/admin/librairie', label: 'Gestion librairie' }]
      : []),
    ...(perms.includes('finances')
      ? [{ to: '/admin/cotisations', label: 'Cotisations & contributions' }]
      : []),
    ...(perms.includes('attendance')
      ? [{ to: '/admin/presences', label: 'Gestion des présences' }]
      : []),
    ...(perms.includes('access')
      ? [{ to: '/admin/acces', label: 'Gestion des accès' }]
      : []),
  ]

  return <PrivateLayout mode="admin" navItems={adminNav} />
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Routes publiques */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/a-propos" element={<AboutPage />} />
            <Route path="/programmes" element={<ProgramsPage />} />
            <Route path="/librairie" element={<BookstorePage />} />
            <Route path="/librairie/:id" element={<BookDetailPage />} />
            <Route path="/mediatheque" element={<MediathequePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/mon-compte" element={<AccountHubPage />} />
            <Route path="/connexion-membre" element={<MemberLoginPage />} />
            <Route path="/mon-compte/admin" element={<AdminLoginPage />} />
          </Route>

          {/* Espace Membre (strictement séparé) */}
          <Route element={<MemberProtectedRoute />}>
            <Route element={<PrivateLayout mode="member" navItems={MEMBER_NAV} />}>
              <Route path="/membre" element={<MemberDashboardPage />} />
              <Route path="/membre/profil" element={<MemberProfilePage />} />
              <Route path="/membre/qr-code" element={<MemberQrCodePage />} />
              <Route path="/membre/programmes" element={<MemberProgramsPage />} />
              <Route path="/membre/enseignements" element={<MemberTeachingsPage />} />
              <Route path="/membre/librairie" element={<MemberBookstorePage />} />
              <Route path="/membre/cotisations" element={<MemberContributionsPage />} />
              <Route path="/membre/presences" element={<MemberAttendancePage />} />
            </Route>
          </Route>

          {/* Espace Administration (strictement séparé, permissions par rôle) */}
          <Route element={<AdminProtectedRoute />}>
            <Route element={<AdminPortalShell />}>
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route element={<AdminProtectedRoute requiredPermission="members" />}>
                <Route path="/admin/membres" element={<AdminMembersPage />} />
              </Route>
              <Route element={<AdminProtectedRoute requiredPermission="events" />}>
                <Route path="/admin/programmes" element={<AdminProgramsPage />} />
              </Route>
              <Route element={<AdminProtectedRoute requiredPermission="media" />}>
                <Route path="/admin/mediatheque" element={<AdminMediaPage />} />
              </Route>
              <Route element={<AdminProtectedRoute requiredPermission="bookstore" />}>
                <Route path="/admin/librairie" element={<AdminBookstorePage />} />
              </Route>
              <Route element={<AdminProtectedRoute requiredPermission="finances" />}>
                <Route path="/admin/cotisations" element={<AdminContributionsPage />} />
              </Route>
              <Route element={<AdminProtectedRoute requiredPermission="attendance" />}>
                <Route path="/admin/presences" element={<AdminAttendancePage />} />
              </Route>
              <Route element={<AdminProtectedRoute requiredPermission="access" />}>
                <Route path="/admin/acces" element={<AdminAccessPage />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </AppProvider>
  )
}
