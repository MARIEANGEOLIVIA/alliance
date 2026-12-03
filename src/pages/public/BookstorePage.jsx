import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'
import { useApp } from '../../context/useApp'
import { formatFcfa } from '../../utils/formatters'
import { BookCover } from '../../components/BookCover'
import { StatusBadge } from '../../components/StatusBadge'

export function BookstorePage() {
  const { books } = useApp()
  const [availabilityFilter, setAvailabilityFilter] = useState('Tous')
  const [query, setQuery] = useState('')

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase()
    return books.filter((book) => {
      const matchesAvail =
        availabilityFilter === 'Tous' || book.availability === availabilityFilter
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.shortDescription.toLowerCase().includes(q)
      return matchesAvail && matchesQuery
    })
  }, [books, availabilityFilter, query])

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--turquoise-300)' }}>
            Boutique indépendante
          </span>
          <h1>Librairie du CARN</h1>
          <p>
            Parcourez les ouvrages et enseignements publiés, consultez leur fiche détaillée, leur prix en FCFA et envoyez une demande de commande.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <div className="alert alert-info">
            <div>
              <strong>Modalités de commande et livraison :</strong> {siteConfig.bookstoreTerms.notice}
            </div>
          </div>

          <div className="card">
            <div className="form-row-2" style={{ alignItems: 'center' }}>
              <div className="tabs-bar">
                {['Tous', 'Disponible', 'Stock limité', 'Épuisé'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`tab-btn ${availabilityFilter === status ? 'active' : ''}`}
                    onClick={() => setAvailabilityFilter(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="form-control"
                placeholder="Rechercher un titre ou un auteur..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="card">
              <p style={{ color: 'var(--text-secondary)' }}>
                Aucun ouvrage ne correspond aux critères sélectionnés.
              </p>
            </div>
          ) : (
            <div className="grid-3">
              {filteredBooks.map((book) => (
                <article key={book.id} className="card card-interactive book-card">
                  <BookCover book={book} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="price-tag">{formatFcfa(book.priceFcfa)}</span>
                      <StatusBadge status={book.availability} />
                    </div>
                    <h2 style={{ fontSize: '1.15rem' }}>{book.title}</h2>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Par {book.author}
                    </p>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', flex: 1 }}>
                      {book.shortDescription}
                    </p>
                    <Link to={`/librairie/${book.id}`} className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                      Consulter la fiche & commander
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
