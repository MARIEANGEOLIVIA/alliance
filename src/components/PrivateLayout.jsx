import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'
import { BrandEmblem, LogoutIcon } from './Icons'

export function PrivateLayout({ mode, navItems }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { currentMember, currentAdmin, logoutMember, logoutAdmin, resetDemoData } = useApp()

  const isAdmin = mode === 'admin'
  const userName = isAdmin ? currentAdmin?.fullName : currentMember?.fullName
  const userRole = isAdmin
    ? currentAdmin?.role
    : `Membre · ${currentMember?.memberCode || ''}`

  function handleLogout() {
    if (isAdmin) {
      logoutAdmin()
    } else {
      logoutMember()
    }
    navigate('/mon-compte')
  }

  return (
    <div className="portal-shell">
      <aside className={`portal-sidebar ${isAdmin ? 'admin-mode' : ''}`}>
        <div>
          <Link to="/" className="portal-brand">
            <span className="brand-mark">
              <BrandEmblem size={22} />
            </span>
            <div>
              <div style={{ fontWeight: 800, color: '#ffffff', lineHeight: 1.2 }}>CARN</div>
              <div style={{ fontSize: '0.74rem', color: 'var(--turquoise-300)' }}>Retour à l’accueil</div>
            </div>
          </Link>

          <span className="portal-space-tag">
            {isAdmin ? 'Espace Administration' : 'Espace Membre'}
          </span>

          <nav className="portal-nav" aria-label="Navigation espace privé">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `portal-nav-link ${isActive ? 'active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <Link to="/" className="btn btn-outline-light btn-sm">
            Accueil du site public
          </Link>
          <button
            type="button"
            className="btn btn-accent btn-sm"
            onClick={handleLogout}
          >
            <LogoutIcon size={15} />
            <span>Déconnexion</span>
          </button>
          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            style={{ fontSize: '0.76rem', opacity: 0.8 }}
            onClick={() => {
              resetDemoData()
              navigate('/mon-compte')
            }}
          >
            Réinitialiser démo
          </button>
        </div>
      </aside>

      <div className="portal-main">
        <header className="portal-topbar">
          <div>
            <div style={{ fontWeight: 700, color: 'var(--petrole-900)' }}>{userName}</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{userRole}</div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span className="badge badge-accent">
              Mode démonstration (Phase 1 sans serveur)
            </span>
            <Link to="/programmes" className="btn btn-outline btn-sm">
              Voir le site public
            </Link>
          </div>
        </header>

        <main className="portal-content">
          <div className="alert alert-info">
            <div>
              <strong>Note sécurité (Section 7 du cahier des charges) :</strong> cette interface
              frontend de démonstration utilise des données locales fictives. Les contrôles
              d’accès et protections réelles seront appliqués côté serveur lors de la Phase 2.
            </div>
          </div>
          <div key={pathname} className="page-transition">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
