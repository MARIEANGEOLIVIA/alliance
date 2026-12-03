import { useMemo, useState } from 'react'
import { useApp } from '../../context/useApp'
import { formatDateFr, isUpcomingEvent } from '../../utils/formatters'
import { CalendarIcon, ClockIcon, MapPinIcon } from '../../components/Icons'

const CATEGORIES = [
  'Tous',
  'Culte',
  'Veillée de prière',
  'Séminaire',
  'Conférence',
  'Programme spécial',
]

export function ProgramsPage() {
  const { events } = useApp()
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredEvents = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return events.filter((evt) => {
      const matchesCat =
        selectedCategory === 'Tous' || evt.category === selectedCategory
      const matchesSearch =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.description.toLowerCase().includes(q) ||
        evt.location.toLowerCase().includes(q)
      return matchesCat && matchesSearch
    })
  }, [events, selectedCategory, searchTerm])

  const upcomingEvents = filteredEvents
    .filter((e) => isUpcomingEvent(e.date))
    .sort((a, b) => a.date.localeCompare(b.date))

  const pastEvents = filteredEvents
    .filter((e) => !isUpcomingEvent(e.date))
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--turquoise-300)' }}>
            Calendrier officiel
          </span>
          <h1>Programmes & Événements</h1>
          <p>
            Retrouvez les cultes, veillées de prière, séminaires, conférences et programmes spéciaux du CARN.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Barre de filtres */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-row-2" style={{ alignItems: 'center' }}>
              <div className="tabs-bar" role="tablist" aria-label="Filtrer par catégorie">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div>
                <input
                  type="search"
                  className="form-control"
                  placeholder="Rechercher un programme ou un lieu..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Événements à venir */}
          <div>
            <div className="section-header" style={{ marginBottom: '1.25rem' }}>
              <div>
                <span className="section-eyebrow">Prochainement</span>
                <h2 className="section-title">Événements à venir ({upcomingEvents.length})</h2>
              </div>
            </div>

            {upcomingEvents.length === 0 ? (
              <div className="card">
                <p style={{ color: 'var(--text-secondary)' }}>
                  Aucun événement à venir ne correspond à votre recherche.
                </p>
              </div>
            ) : (
              <div className="grid-3">
                {upcomingEvents.map((evt) => (
                  <article key={evt.id} className="card card-accent-top event-card">
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <span className="badge badge-sky">{evt.category}</span>
                        <span className="badge badge-accent">À venir</span>
                      </div>
                      <h3 style={{ fontSize: '1.15rem', marginBottom: '0.55rem' }}>{evt.title}</h3>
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
            )}
          </div>

          {/* Événements passés */}
          <div style={{ paddingTop: '1rem' }}>
            <div className="section-header" style={{ marginBottom: '1.25rem' }}>
              <div>
                <span className="section-eyebrow">Archives</span>
                <h2 className="section-title">Événements passés ({pastEvents.length})</h2>
              </div>
            </div>

            {pastEvents.length === 0 ? (
              <div className="card">
                <p style={{ color: 'var(--text-secondary)' }}>
                  Aucun événement passé dans cette catégorie.
                </p>
              </div>
            ) : (
              <div className="grid-3">
                {pastEvents.map((evt) => (
                  <article
                    key={evt.id}
                    className="card event-card"
                    style={{ backgroundColor: 'var(--surface)', opacity: 0.92 }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <span className="badge badge-sky">{evt.category}</span>
                        <span className="badge badge-navy">Passé</span>
                      </div>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.55rem' }}>{evt.title}</h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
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
            )}
          </div>
        </div>
      </section>
    </>
  )
}
