import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { useApp } from '../context/useApp'
import { CloseIcon, BrandEmblem, MenuIcon, ShieldIcon, UserIcon } from './Icons'

const PUBLIC_LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/a-propos', label: 'À propos' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/librairie', label: 'Librairie' },
  { to: '/mediatheque', label: 'Médiathèque' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { currentMember, currentAdmin } = useApp()

  const accountTarget = currentAdmin
    ? '/admin'
    : currentMember
      ? '/membre'
      : '/mon-compte'

  const accountLabel = currentAdmin
    ? 'Espace Admin'
    : currentMember
      ? 'Espace Membre'
      : 'Mon compte'

  return (
    <header className="site-header">
      <div className="demo-strip">
        <strong>CARN — Phase 1 (Démonstration Frontend)</strong> · Données et visuels fictifs en attente de validation avant mise en production.
      </div>
      <div className="container navbar-inner">
        <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
          <span className="brand-mark">
            <BrandEmblem size={24} />
          </span>
          <span className="brand-text">
            <span className="brand-acronym">{siteConfig.churchShortName}</span>
            <span className="brand-full">{siteConfig.churchName}</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Navigation principale">
          {PUBLIC_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions-desktop">
          <NavLink
            to={accountTarget}
            className={({ isActive }) =>
              `nav-account-btn ${isActive ? 'active' : ''}`
            }
          >
            {currentAdmin ? <ShieldIcon size={16} /> : <UserIcon size={16} />}
            <span>{accountLabel}</span>
          </NavLink>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        {PUBLIC_LINKS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
        <NavLink
          to={accountTarget}
          className="nav-account-btn"
          style={{ marginTop: '0.5rem', justifyContent: 'center' }}
          onClick={() => setMobileOpen(false)}
        >
          {currentAdmin ? <ShieldIcon size={16} /> : <UserIcon size={16} />}
          <span>{accountLabel}</span>
        </NavLink>
      </div>
    </header>
  )
}
