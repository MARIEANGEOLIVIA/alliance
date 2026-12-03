import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'
import { useApp } from '../../context/useApp'
import { formatFcfa } from '../../utils/formatters'
import { BookCover } from '../../components/BookCover'
import { StatusBadge } from '../../components/StatusBadge'

export function BookDetailPage() {
  const { id } = useParams()
  const { books, currentMember, createOrder } = useApp()
  const book = books.find((b) => b.id === id)

  const [quantity, setQuantity] = useState(1)
  const [customerName, setCustomerName] = useState(currentMember?.fullName || '')
  const [customerPhone, setCustomerPhone] = useState(currentMember?.phone || '')
  const [customerEmail, setCustomerEmail] = useState(currentMember?.email || '')
  const [deliveryMode, setDeliveryMode] = useState('Retrait au stand librairie (dimanche)')
  const [note, setNote] = useState('')
  const [feedback, setFeedback] = useState(null)

  if (!book) {
    return (
      <section className="section">
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <h1 style={{ marginBottom: '0.75rem' }}>Ouvrage introuvable</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Le livre demandé n’existe pas ou a été retiré du catalogue.
            </p>
            <Link to="/librairie" className="btn btn-primary">
              Retour à la librairie
            </Link>
          </div>
        </div>
      </section>
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    const res = createOrder({
      bookId: book.id,
      quantity,
      customerName,
      customerPhone,
      customerEmail,
      deliveryMode,
      note,
    })
    if (res.ok) {
      setFeedback({
        type: 'success',
        text: `Votre demande de commande (${res.order.quantity} ex. — ${formatFcfa(res.order.totalFcfa)}) a bien été transmise à la librairie du CARN.`,
      })
      setNote('')
    } else {
      setFeedback({ type: 'danger', text: res.error })
    }
  }

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <Link to="/librairie" style={{ color: 'var(--turquoise-300)', fontSize: '0.9rem', fontWeight: 600 }}>
            ← Retour au catalogue
          </Link>
          <h1 style={{ marginTop: '0.5rem' }}>{book.title}</h1>
          <p>Par {book.author}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
            {/* Fiche détaillée */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ maxWidth: '300px', width: '100%' }}>
                <BookCover book={book} />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                <span className="price-tag" style={{ fontSize: '1.45rem' }}>
                  {formatFcfa(book.priceFcfa)}
                </span>
                <StatusBadge status={book.availability} />
                <span className="badge badge-sky">{book.pages} pages</span>
                <span className="badge badge-sky">Édition {book.year}</span>
              </div>

              <div>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Présentation de l’ouvrage</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  {book.shortDescription}
                </p>
                <p style={{ color: 'var(--text-secondary)' }}>{book.fullDescription}</p>
              </div>

              <div className="alert alert-warning">
                <div>
                  <strong>Modalités de commande, paiement & livraison :</strong>
                  <ul style={{ marginTop: '0.4rem', paddingLeft: '1.1rem', listStyle: 'disc' }}>
                    {siteConfig.bookstoreTerms.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Formulaire demande de commande */}
            <div className="card card-accent-top">
              <span className="section-eyebrow">Demande de commande</span>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
                Commander cet ouvrage
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                {book.availability === 'Épuisé'
                  ? 'Ouvrage actuellement épuisé : votre demande sera enregistrée comme pré-réservation.'
                  : `Stock indicatif disponible : ${book.stock} exemplaire(s).`}
              </p>

              {feedback && (
                <div className={`alert alert-${feedback.type}`} style={{ marginBottom: '1rem' }}>
                  <span>{feedback.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="order-qty">Quantité</label>
                    <input
                      id="order-qty"
                      type="number"
                      min="1"
                      max="20"
                      className="form-control"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Montant estimé</label>
                    <div
                      className="form-control"
                      style={{ backgroundColor: 'var(--turquoise-50)', fontWeight: 700, color: 'var(--petrole-900)' }}
                    >
                      {formatFcfa(book.priceFcfa * (Number(quantity) || 1))}
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="order-name">Nom complet</label>
                  <input
                    id="order-name"
                    type="text"
                    className="form-control"
                    placeholder="Votre nom et prénom"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="order-phone">Téléphone</label>
                    <input
                      id="order-phone"
                      type="tel"
                      className="form-control"
                      placeholder="+225 ..."
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="order-email">Courriel</label>
                    <input
                      id="order-email"
                      type="email"
                      className="form-control"
                      placeholder="nom@exemple.org"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="order-delivery">Modalité souhaitée (provisoire)</label>
                  <select
                    id="order-delivery"
                    className="form-control"
                    value={deliveryMode}
                    onChange={(e) => setDeliveryMode(e.target.value)}
                  >
                    <option value="Retrait au stand librairie (dimanche)">
                      Retrait au stand librairie (dimanche)
                    </option>
                    <option value="Retrait au secrétariat en semaine">
                      Retrait au secrétariat en semaine
                    </option>
                    <option value="Livraison à convenir avec la librairie">
                      Livraison à convenir avec la librairie
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="order-note">Précision ou commentaire</label>
                  <textarea
                    id="order-note"
                    rows="3"
                    className="form-control"
                    placeholder="Ex. disponibilité de passage, question sur l'ouvrage..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Envoyer la demande de commande
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
