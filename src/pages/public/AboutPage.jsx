import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'

export function AboutPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--turquoise-300)' }}>
            À propos du CARN
          </span>
          <h1>{siteConfig.churchName}</h1>
          <p>
            Découvrez l’histoire, la vision, la mission, les valeurs de notre assemblée ainsi que le ministère du pasteur et prophète.
          </p>
        </div>
      </section>

      {/* Histoire et identité */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card card-accent-top">
              <span className="section-eyebrow">Histoire & Identité</span>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                Nos origines et notre appel
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', color: 'var(--text-secondary)' }}>
                {siteConfig.about.history.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="card" style={{ backgroundColor: 'var(--turquoise-50)' }}>
                <span className="section-eyebrow">Notre Vision</span>
                <h3 style={{ marginBottom: '0.5rem' }}>Où Dieu nous conduit</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{siteConfig.about.vision}</p>
              </div>
              <div className="card">
                <span className="section-eyebrow">Notre Mission</span>
                <h3 style={{ marginBottom: '0.5rem' }}>Ce que nous accomplissons</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{siteConfig.about.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Nos Piliers</span>
              <h2 className="section-title">Les valeurs du CARN</h2>
            </div>
          </div>
          <div className="grid-4">
            {siteConfig.about.values.map((val) => (
              <div key={val.title} className="card card-accent-top">
                <h3 style={{ fontSize: '1.08rem', marginBottom: '0.55rem' }}>{val.title}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pasteur / Prophète */}
      <section className="section">
        <div className="container">
          <div className="card" style={{ padding: '2rem' }}>
            <div className="grid-2" style={{ alignItems: 'center', gap: '2.25rem' }}>
              <div>
                <img
                  src={siteConfig.pastor.photo}
                  alt={siteConfig.pastor.name}
                  style={{
                    width: '100%',
                    maxWidth: '380px',
                    margin: '0 auto',
                    borderRadius: 'var(--radius-lg)',
                    border: '2px solid var(--turquoise-500)',
                    boxShadow: 'var(--shadow-md)',
                  }}
                />
                <p
                  style={{
                    textAlign: 'center',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                    marginTop: '0.65rem',
                  }}
                >
                  {siteConfig.pastor.photoNote}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                <span className="section-eyebrow">{siteConfig.pastor.title}</span>
                <h2 className="section-title">{siteConfig.pastor.name}</h2>
                {siteConfig.pastor.biography.map((para, index) => (
                  <p key={index} style={{ color: 'var(--text-secondary)' }}>
                    {para}
                  </p>
                ))}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <Link to="/librairie" className="btn btn-primary">
                    Découvrir ses ouvrages
                  </Link>
                  <Link to="/programmes" className="btn btn-outline">
                    Consulter les programmes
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
