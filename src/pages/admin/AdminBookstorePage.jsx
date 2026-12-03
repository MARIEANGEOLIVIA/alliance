import { useState } from 'react'
import { useApp } from '../../context/useApp'
import { formatDateFr, formatFcfa } from '../../utils/formatters'
import { StatusBadge } from '../../components/StatusBadge'

export function AdminBookstorePage() {
  const { books, orders, adminSaveBook, adminUpdateOrderStatus } = useApp()

  const [editingId, setEditingId] = useState(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('Prophète Emmanuel K. Mensah (Démo)')
  const [priceFcfa, setPriceFcfa] = useState(5000)
  const [stock, setStock] = useState(10)
  // '' = disponibilité calculée automatiquement selon le stock
  const [availability, setAvailability] = useState('')
  const [shortDescription, setShortDescription] = useState('')
  const [fullDescription, setFullDescription] = useState('')
  const [notice, setNotice] = useState('')

  function startEdit(book) {
    setEditingId(book.id)
    setTitle(book.title)
    setAuthor(book.author)
    setPriceFcfa(book.priceFcfa)
    setStock(book.stock)
    setAvailability('')
    setShortDescription(book.shortDescription)
    setFullDescription(book.fullDescription)
    setNotice('')
  }

  function resetForm() {
    setEditingId(null)
    setTitle('')
    setAuthor('Prophète Emmanuel K. Mensah (Démo)')
    setPriceFcfa(5000)
    setStock(10)
    setAvailability('')
    setShortDescription('')
    setFullDescription('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    adminSaveBook({
      id: editingId,
      title,
      author,
      priceFcfa,
      stock,
      availability,
      shortDescription,
      fullDescription: fullDescription || shortDescription,
    })
    setNotice(editingId ? 'Ouvrage mis à jour.' : 'Ouvrage ajouté au catalogue.')
    resetForm()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Gestion de la librairie</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Ajoutez et modifiez les ouvrages, mettez à jour les prix en FCFA et la disponibilité, et suivez les demandes de commande.
        </p>
      </div>

      {/* Formulaire ouvrage */}
      <div className="card card-accent-top">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>
          {editingId ? 'Modifier un ouvrage' : 'Ajouter un nouvel ouvrage'}
        </h2>
        {notice && (
          <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
            <span>{notice}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="b-title">Titre de l’ouvrage</label>
              <input
                id="b-title"
                type="text"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="b-author">Auteur</label>
              <input
                id="b-author"
                type="text"
                className="form-control"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid-3">
            <div className="form-group">
              <label className="form-label" htmlFor="b-price">Prix (FCFA)</label>
              <input
                id="b-price"
                type="number"
                min="0"
                step="100"
                className="form-control"
                value={priceFcfa}
                onChange={(e) => setPriceFcfa(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="b-stock">Stock indicatif</label>
              <input
                id="b-stock"
                type="number"
                min="0"
                className="form-control"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="b-avail">Disponibilité</label>
              <select
                id="b-avail"
                className="form-control"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
              >
                <option value="">Automatique (selon le stock)</option>
                <option value="Disponible">Disponible</option>
                <option value="Stock limité">Stock limité</option>
                <option value="Épuisé">Épuisé</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="b-short">Résumé court</label>
            <input
              id="b-short"
              type="text"
              className="form-control"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="b-full">Description complète</label>
            <textarea
              id="b-full"
              rows="3"
              className="form-control"
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Enregistrer les modifications' : 'Ajouter l’ouvrage'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-outline" onClick={resetForm}>
                Annuler
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Catalogue */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Catalogue des ouvrages ({books.length})</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Titre</th>
                <th>Auteur</th>
                <th>Prix</th>
                <th>Stock</th>
                <th>Disponibilité</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td><strong>{book.title}</strong></td>
                  <td>{book.author}</td>
                  <td><strong>{formatFcfa(book.priceFcfa)}</strong></td>
                  <td>{book.stock}</td>
                  <td><StatusBadge status={book.availability} /></td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => startEdit(book)}
                    >
                      Modifier prix / stock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Suivi des demandes de commande */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
          Suivi des demandes de commande ({orders.length})
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Client / Membre</th>
                <th>Ouvrage</th>
                <th>Total</th>
                <th>Modalité</th>
                <th>Statut actuel</th>
                <th>Mettre à jour</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((ord) => (
                <tr key={ord.id}>
                  <td>{formatDateFr(ord.createdAt)}</td>
                  <td>
                    <strong>{ord.customerName}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {ord.customerPhone}
                    </div>
                  </td>
                  <td>{ord.bookTitle} (x{ord.quantity})</td>
                  <td><strong>{formatFcfa(ord.totalFcfa)}</strong></td>
                  <td>{ord.deliveryMode}</td>
                  <td><StatusBadge status={ord.status} /></td>
                  <td>
                    <select
                      className="form-control"
                      style={{ minWidth: '140px', padding: '0.35rem 0.5rem' }}
                      value={ord.status}
                      onChange={(e) => adminUpdateOrderStatus(ord.id, e.target.value)}
                    >
                      <option value="En attente">En attente</option>
                      <option value="Confirmée">Confirmée</option>
                      <option value="Livrée">Livrée</option>
                      <option value="Annulée">Annulée</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
