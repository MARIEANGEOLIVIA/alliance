import { useState } from 'react'
import { siteConfig } from '../../config/siteConfig'
import { useApp } from '../../context/useApp'
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from '../../components/Icons'

export function ContactPage() {
  const { submitContactMessage } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('Demande d’information')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    submitContactMessage({ name, email, phone, subject, message })
    setSent(true)
    setName('')
    setEmail('')
    setPhone('')
    setMessage('')
  }

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--turquoise-300)' }}>
            Nous joindre
          </span>
          <h1>Contact & Localisation</h1>
          <p>
            Retrouvez les coordonnées officielles du CARN, nos réseaux sociaux et un formulaire pour nous écrire directement.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
            {/* Coordonnées & Carte */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card card-accent-top">
                <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Coordonnées de l’église</h2>
                <div className="event-meta" style={{ gap: '0.85rem' }}>
                  <div className="event-meta-row">
                    <MapPinIcon />
                    <span>
                      <strong>Adresse :</strong> {siteConfig.contact.address} — {siteConfig.contact.city}
                    </span>
                  </div>
                  <div className="event-meta-row">
                    <PhoneIcon />
                    <span>
                      <strong>Téléphones :</strong> {siteConfig.contact.phones.join(' / ')}
                    </span>
                  </div>
                  <div className="event-meta-row">
                    <MailIcon />
                    <span>
                      <strong>Courriel :</strong> {siteConfig.contact.email}
                    </span>
                  </div>
                  <div className="event-meta-row">
                    <ClockIcon />
                    <span>
                      <strong>Accueil :</strong> {siteConfig.contact.officeHours}
                    </span>
                  </div>
                </div>

                <div style={{ marginTop: '1.35rem' }}>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.6rem' }}>Réseaux sociaux</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {siteConfig.contact.socials.map((soc) => (
                      <span key={soc.name} className="badge badge-sky" style={{ padding: '0.4rem 0.75rem' }}>
                        {soc.name} · {soc.handle}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Carte de localisation */}
              <div className="card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Carte de localisation</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '0.9rem' }}>
                  {siteConfig.contact.coordinates.label} ({siteConfig.contact.coordinates.lat},{' '}
                  {siteConfig.contact.coordinates.lng})
                </p>
                <div
                  style={{
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--turquoise-50)',
                    padding: '1.25rem',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignItems: 'center', textAlign: 'center' }}>
                    <span className="badge badge-navy">CARN — Repère de localisation</span>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                      {siteConfig.contact.address}
                    </p>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      La carte interactive (OpenStreetMap / Google Maps) sera branchée avec les coordonnées GPS exactes validées par l’église avant la mise en production.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulaire de contact */}
            <div className="card">
              <span className="section-eyebrow">Écrire au secrétariat</span>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Formulaire de contact</h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Posez vos questions concernant les cultes, la librairie ou l’accueil au sein du CARN.
              </p>

              {sent && (
                <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
                  <span>
                    Votre message a bien été enregistré (mode démonstration). L’équipe d’accueil du CARN vous répondra dans les meilleurs délais.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Nom complet</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-control"
                    placeholder="Votre nom"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-email">Courriel</label>
                    <input
                      id="contact-email"
                      type="email"
                      className="form-control"
                      placeholder="nom@exemple.org"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-phone">Téléphone</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      className="form-control"
                      placeholder="+225 ..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-subject">Objet</label>
                  <select
                    id="contact-subject"
                    className="form-control"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    <option value="Demande d’information">Demande d’information</option>
                    <option value="Rendez-vous pastoral / Prière">Rendez-vous pastoral / Prière</option>
                    <option value="Question sur la librairie">Question sur la librairie</option>
                    <option value="Devenir membre">Devenir membre</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    className="form-control"
                    placeholder="Votre message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
