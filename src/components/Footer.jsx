import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { CrossEmblem, MailIcon, MapPinIcon, PhoneIcon } from './Icons'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.9rem' }}>
              <span className="brand-mark">
                <CrossEmblem size={22} />
              </span>
              <div>
                <div style={{ fontWeight: 800, color: '#ffffff' }}>{siteConfig.churchShortName}</div>
                <div style={{ fontSize: '0.8rem', color: '#9fc5ea' }}>{siteConfig.churchName}</div>
              </div>
            </div>
            <p style={{ fontSize: '0.92rem', color: '#d1e4f6', lineHeight: 1.65 }}>
              {siteConfig.tagline}. Une communauté accueillante, structurée et dédiée à l’enseignement de la Parole.
            </p>
          </div>

          <div>
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/a-propos">À propos</Link></li>
              <li><Link to="/programmes">Programmes</Link></li>
              <li><Link to="/librairie">Librairie</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Espaces privés</h4>
            <ul className="footer-links">
              <li><Link to="/mon-compte">Portail Mon compte</Link></li>
              <li><Link to="/connexion-membre">Espace membre</Link></li>
              <li><Link to="/connexion-admin">Espace administration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Coordonnées</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <MapPinIcon size={16} />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <PhoneIcon size={16} />
                <span>{siteConfig.contact.phones[0]}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <MailIcon size={16} />
                <span>{siteConfig.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteConfig.churchName} ({siteConfig.churchShortName}).
          </span>
          <span>
            Interface frontend de démonstration — Informations et comptes réels à connecter en Phase 2.
          </span>
        </div>
      </div>
    </footer>
  )
}
