import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/useApp'
import { formatDateFr, formatFcfa } from '../../utils/formatters'
import { StatusBadge } from '../../components/StatusBadge'
import { BookCover } from '../../components/BookCover'

export function MemberBookstorePage() {
  const { books, orders, currentMember, createOrder } = useApp()
  const [selectedBookId, setSelectedBookId] = useState(books[0]?.id || '')
  const [quantity, setQuantity] = useState(1)
  const [deliveryMode, setDeliveryMode] = useState('Retrait au stand librairie (dimanche)')
  const [note, setNote] = useState('')
  const [feedback, setFeedback] = useState(null)

  const myOrders = orders.filter((o) => o.memberId === currentMember.id)

  function handleQuickOrder(e) {
    e.preventDefault()
    const res = createOrder({
      bookId: selectedBookId,
      quantity,
      customerName: currentMember.fullName,
      customerPhone: currentMember.phone,
      customerEmail: currentMember.email,
      deliveryMode,
      note,
    })
    if (res.ok) {
      setFeedback({
        type: 'success',
        text: `Demande enregistrée pour « ${res.order.bookTitle} » (${formatFcfa(res.order.totalFcfa)}).`,
      })
      setNote('')
    } else {
      setFeedback({ type: 'danger', text: res.error })
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Librairie & Mes commandes</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Parcourez les ouvrages du CARN, envoyez une demande de commande et suivez vos demandes personnelles.
        </p>
      </div>

      {/* Formulaire rapide membre */}
      <div className="card card-accent-top">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>Envoyer une demande de commande</h2>
        {feedback && (
          <div className={`alert alert-${feedback.type}`} style={{ marginBottom: '1rem' }}>
            <span>{feedback.text}</span>
          </div>
        )}
        <form onSubmit={handleQuickOrder} className="form-grid">
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="mem-book">Ouvrage</label>
              <select
                id="mem-book"
                className="form-control"
                value={selectedBookId}
                onChange={(e) => setSelectedBookId(e.target.value)}
              >
                {books.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title} — {formatFcfa(b.priceFcfa)} ({b.availability})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="mem-qty">Quantité</label>
              <input
                id="mem-qty"
                type="number"
                min="1"
                max="20"
                className="form-control"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="mem-delivery">Mode souhaité</label>
              <select
                id="mem-delivery"
                className="form-control"
                value={deliveryMode}
                onChange={(e) => setDeliveryMode(e.target.value)}
              >
                <option value="Retrait au stand librairie (dimanche)">Retrait au stand librairie (dimanche)</option>
                <option value="Retrait au secrétariat en semaine">Retrait au secrétariat en semaine</option>
                <option value="Livraison à convenir avec la librairie">Livraison à convenir avec la librairie</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="mem-note">Précision</label>
              <input
                id="mem-note"
                type="text"
                className="form-control"
                placeholder="Ex. retrait après le culte..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button type="submit" className="btn btn-primary">
              Envoyer la demande de commande
            </button>
          </div>
        </form>
      </div>

      {/* Mes commandes */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Mes demandes de commande ({myOrders.length})</h2>
        {myOrders.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>Vous n’avez pas encore envoyé de demande de commande.</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Ouvrage</th>
                  <th>Qté</th>
                  <th>Total</th>
                  <th>Modalité</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {myOrders.map((ord) => (
                  <tr key={ord.id}>
                    <td>{formatDateFr(ord.createdAt)}</td>
                    <td><strong>{ord.bookTitle}</strong></td>
                    <td>{ord.quantity}</td>
                    <td>{formatFcfa(ord.totalFcfa)}</td>
                    <td>{ord.deliveryMode}</td>
                    <td><StatusBadge status={ord.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Catalogue */}
      <div>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Catalogue complet</h2>
        <div className="grid-3">
          {books.map((book) => (
            <div key={book.id} className="card book-card">
              <BookCover book={book} compact />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="price-tag">{formatFcfa(book.priceFcfa)}</span>
                <StatusBadge status={book.availability} />
              </div>
              <h3 style={{ fontSize: '1.05rem' }}>{book.title}</h3>
              <Link to={`/librairie/${book.id}`} className="btn btn-outline btn-sm">
                Voir la fiche détaillée
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
