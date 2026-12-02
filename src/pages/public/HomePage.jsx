import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'
import { useApp } from '../../context/useApp'
import { formatDateFr, formatFcfa, isUpcomingEvent } from '../../utils/formatters'
import { BookCover } from '../../components/BookCover'
import { StatusBadge } from '../../components/StatusBadge'
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from '../../components/Icons'

export function HomePage() {
  const { events, books } = useApp()

  const upcomingPreview = events
    .filter((e) => isUpcomingEvent(e.date))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3)

  const booksPreview = books.slice(0, 3)

  return (
    <>
      {/* Vitrine & Message de bienvenue */}
      <section className="hero-home">
        <div className="container hero-grid">
          <div>
            <span className="hero-badge">
              {siteConfig.churchShortName} · {siteConfig.tagline}
            </span>
            <h1 className="hero-title">{siteConfig.churchName}</h1>
            <p className="hero-lead">{siteConfig.pastor.welcomeMessage}</p>
            <div className="hero-actions">
              <Link to="/programmes" className="btn btn-gold">
                <span>Découvrir les programmes</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/a-propos" className="btn btn-outline-light">
                Présentation de l’église
              </Link>
              <Link to="/mon-compte" className="btn btn-outline-light">
                Accéder à Mon compte
              </Link>
            </div>
          </div>

          <div className="hero-pastor-card">
            <img
              src={siteConfig.pastor.photo}
              alt={siteConfig.pastor.name}
              className="hero-pastor-photo"
            />
            <div className="hero-pastor-caption">
              <h3>{siteConfig.pastor.name}</h3>
              <p>{siteConfig.pastor.title}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Courte présentation */}
      <section className="section">
        <div className="container">
          <div className="card card-gold-top" style={{ padding: '2rem' }}>
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <span className="section-eyebrow">Notre identité</span>
                <h2 className="section-title">Une assemblée bâtie sur la Parole et la fraternité</h2>
                <p className="section-subtitle">{siteConfig.pastor.shortWelcome}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ color: 'var(--text-secondary)' }}>
                  {siteConfig.about.vision}
                </p>
                <div>
                  <Link to="/a-propos" className="btn btn-primary">
                    <span>Lire l’histoire, la vision et la biographie</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Aperçu des programmes à venir */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Vie de l’église</span>
              <h2 className="section-title">Prochains programmes</h2>
              <p className="section-subtitle">
                Cultes, veillées de prière, séminaires et temps forts à venir au CARN.
              </p>
            </div>
            <Link to="/programmes" className="btn btn-outline">
              <span>Voir tous les programmes</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {upcomingPreview.map((evt) => (
              <article key={evt.id} className="card card-interactive event-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                    <span className="badge badge-sky">{evt.category}</span>
                    <span className="badge badge-gold">À venir</span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.65rem' }}>{evt.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    {evt.description}
                  </p>
                </div>
                <div className="event-meta">
                  <span className="event-meta-row">
                    <CalendarIcon /> {formatDateFr(evt.date)}
                  </span>
                  <span className="event-meta-row">
                    <ClockIcon /> {evt.time}
                  </span>
                  <span className="event-meta-row">
                    <MapPinIcon /> {evt.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sélection de livres */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Librairie du CARN</span>
              <h2 className="section-title">Sélection d’ouvrages</h2>
              <p className="section-subtitle">
                Découvrez les enseignements écrits et ouvrages disponibles à la librairie de l’église.
              </p>
            </div>
            <Link to="/librairie" className="btn btn-outline">
              <span>Explorer toute la librairie</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {booksPreview.map((book) => (
              <article key={book.id} className="card card-interactive book-card">
                <BookCover book={book} compact />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="price-tag">{formatFcfa(book.priceFcfa)}</span>
                    <StatusBadge status={book.availability} />
                  </div>
                  <h3 style={{ fontSize: '1.1rem' }}>{book.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', flex: 1 }}>
                    {book.shortDescription}
                  </p>
                  <Link to={`/librairie/${book.id}`} className="btn btn-secondary btn-sm" style={{ marginTop: '0.5rem' }}>
                    Voir la fiche & commander
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Coordonnées & Réseaux sociaux */}
      <section className="section section-surface">
        <div className="container">
          <div className="card" style={{ padding: '2rem' }}>
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <span className="section-eyebrow">Rester connecté</span>
                <h2 className="section-title">Coordonnées & Réseaux sociaux</h2>
                <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
                  Besoin d’un renseignement, d’un entretien pastoral ou d’une information pratique ?
                </p>
                <div className="event-meta">
                  <span className="event-meta-row">
                    <MapPinIcon /> {siteConfig.contact.address}
                  </span>
                  <span className="event-meta-row">
                    <PhoneIcon /> {siteConfig.contact.phones.join(' · ')}
                  </span>
                  <span className="event-meta-row">
                    <MailIcon /> {siteConfig.contact.email}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {siteConfig.contact.socials.map((soc) => (
                    <span key={soc.name} className="badge badge-sky" style={{ padding: '0.45rem 0.85rem' }}>
                      {soc.name} : {soc.handle}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <Link to="/contact" className="btn btn-primary">
                    Nous contacter & plan d’accès
                  </Link>
                  <Link to="/mon-compte" className="btn btn-outline">
                    Espace Membre / Admin
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
