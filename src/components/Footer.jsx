import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { BrandEmblem, MailIcon, MapPinIcon, PhoneIcon } from './Icons'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="brand-mark">
              <BrandEmblem size={18} />
            </span>
            <div>
              <div className="footer-brand-name">{siteConfig.churchShortName}</div>
              <div className="footer-brand-sub">{siteConfig.churchName}</div>
            </div>
          </div>

          <nav aria-label="Liens du pied de page">
            <ul className="footer-links footer-links-inline">
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/a-propos">À propos</Link></li>
              <li><Link to="/programmes">Programmes</Link></li>
              <li><Link to="/librairie">Librairie</Link></li>
              <li><Link to="/mediatheque">Médiathèque</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/mon-compte">Mon compte</Link></li>
            </ul>
          </nav>

          <ul className="footer-links footer-contact">
            <li>
              <MapPinIcon size={14} />
              <span>{siteConfig.contact.address}</span>
            </li>
            <li>
              <PhoneIcon size={14} />
              <span>{siteConfig.contact.phones[0]}</span>
            </li>
            <li>
              <MailIcon size={14} />
              <span>{siteConfig.contact.email}</span>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteConfig.churchName} ({siteConfig.churchShortName}).
          </span>
          <span className="footer-socials">
            {siteConfig.contact.socials.map((soc) => (
              <a key={soc.name} href={soc.url} title={soc.handle}>
                {soc.name}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  )
}
