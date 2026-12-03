import { useState } from 'react'
import { useApp } from '../../context/useApp'
import { formatDateFr, isUpcomingEvent } from '../../utils/formatters'
import { ANNOUNCEMENT_CATEGORIES } from '../../data/mockData'
import { CategoryBadge } from '../../components/CategoryBadge'

const CATEGORIES = [
  'Culte',
  'Veillée de prière',
  'Séminaire',
  'Conférence',
  'Programme spécial',
]

export function AdminProgramsPage() {
  const {
    events,
    announcements,
    adminSaveEvent,
    adminDeleteEvent,
    adminAddAnnouncement,
    adminDeleteAnnouncement,
  } = useApp()

  const [editingId, setEditingId] = useState(null)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Culte')
  const [date, setDate] = useState('2026-12-20')
  const [time, setTime] = useState('08h30 – 11h30')
  const [location, setLocation] = useState('Sanctuaire Principal du CARN')
  const [description, setDescription] = useState('')
  const [eventNotice, setEventNotice] = useState('')

  const [annTitle, setAnnTitle] = useState('')
  const [annAudience, setAnnAudience] = useState('Tous les membres')
  const [annCategory, setAnnCategory] = useState(ANNOUNCEMENT_CATEGORIES[0])
  const [annContent, setAnnContent] = useState('')
  const [annNotice, setAnnNotice] = useState('')

  function startEditEvent(evt) {
    setEditingId(evt.id)
    setTitle(evt.title)
    setCategory(evt.category)
    setDate(evt.date)
    setTime(evt.time)
    setLocation(evt.location)
    setDescription(evt.description)
    setEventNotice('')
  }

  function resetEventForm() {
    setEditingId(null)
    setTitle('')
    setCategory('Culte')
    setDate('2026-12-20')
    setTime('08h30 – 11h30')
    setLocation('Sanctuaire Principal du CARN')
    setDescription('')
  }

  function handleSaveEvent(e) {
    e.preventDefault()
    adminSaveEvent({
      id: editingId,
      title,
      category,
      date,
      time,
      location,
      description,
    })
    setEventNotice(editingId ? 'Événement mis à jour.' : 'Nouvel événement créé.')
    resetEventForm()
  }

  function handleAddAnnouncement(e) {
    e.preventDefault()
    adminAddAnnouncement({
      title: annTitle,
      audience: annAudience,
      category: annCategory,
      content: annContent,
    })
    setAnnNotice('Notification publiée : les membres la retrouvent dans leur espace.')
    setAnnTitle('')
    setAnnContent('')
  }

  const upcomingEvents = events
    .filter((e) => isUpcomingEvent(e.date))
    .sort((a, b) => a.date.localeCompare(b.date))
  const pastEvents = events
    .filter((e) => !isUpcomingEvent(e.date))
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Gestion des programmes & annonces</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Créez, modifiez ou supprimez des événements, publiez des annonces et consultez les événements passés.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Formulaire Événement */}
        <div className="card card-accent-top">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>
            {editingId ? 'Modifier un événement' : 'Créer un événement'}
          </h2>
          {eventNotice && (
            <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
              <span>{eventNotice}</span>
            </div>
          )}

          <form onSubmit={handleSaveEvent} className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="evt-title">Titre de l’événement</label>
              <input
                id="evt-title"
                type="text"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label" htmlFor="evt-cat">Catégorie</label>
                <select
                  id="evt-cat"
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="evt-date">Date</label>
                <input
                  id="evt-date"
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label" htmlFor="evt-time">Horaire</label>
                <input
                  id="evt-time"
                  type="text"
                  className="form-control"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="evt-loc">Lieu</label>
                <input
                  id="evt-loc"
                  type="text"
                  className="form-control"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="evt-desc">Description</label>
              <textarea
                id="evt-desc"
                rows="3"
                className="form-control"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '0.7rem' }}>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Mettre à jour' : 'Publier l’événement'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-outline" onClick={resetEventForm}>
                  Annuler
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Formulaire Annonce */}
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>Publier une annonce / notification</h2>
          {annNotice && (
            <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
              <span>{annNotice}</span>
            </div>
          )}

          <form onSubmit={handleAddAnnouncement} className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="ann-title">Titre de l’annonce</label>
              <input
                id="ann-title"
                type="text"
                className="form-control"
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ann-cat">Type de notification</label>
              <select
                id="ann-cat"
                className="form-control"
                value={annCategory}
                onChange={(e) => setAnnCategory(e.target.value)}
              >
                {ANNOUNCEMENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ann-aud">Public cible</label>
              <select
                id="ann-aud"
                className="form-control"
                value={annAudience}
                onChange={(e) => setAnnAudience(e.target.value)}
              >
                <option value="Tous les membres">Tous les membres</option>
                <option value="Membres & Visiteurs">Membres & Visiteurs</option>
                <option value="Ouvriers & Responsables">Ouvriers & Responsables</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ann-content">Contenu de l’annonce</label>
              <textarea
                id="ann-content"
                rows="4"
                className="form-control"
                value={annContent}
                onChange={(e) => setAnnContent(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-secondary">
              Publier l’annonce
            </button>
          </form>
        </div>
      </div>

      {/* Table événements à venir */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
          Événements à venir ({upcomingEvents.length})
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Titre</th>
                <th>Catégorie</th>
                <th>Horaire & Lieu</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {upcomingEvents.map((evt) => (
                <tr key={evt.id}>
                  <td>{formatDateFr(evt.date)}</td>
                  <td><strong>{evt.title}</strong></td>
                  <td><span className="badge badge-sky">{evt.category}</span></td>
                  <td>{evt.time} · {evt.location}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => startEditEvent(evt)}>
                        Modifier
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => adminDeleteEvent(evt.id)}>
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Événements passés */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
          Événements passés ({pastEvents.length})
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Titre</th>
                <th>Catégorie</th>
                <th>Lieu</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pastEvents.map((evt) => (
                <tr key={evt.id}>
                  <td>{formatDateFr(evt.date)}</td>
                  <td>{evt.title}</td>
                  <td><span className="badge badge-navy">{evt.category}</span></td>
                  <td>{evt.location}</td>
                  <td>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => adminDeleteEvent(evt.id)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Annonces publiées */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Annonces publiées ({announcements.length})</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {announcements.map((ann) => (
            <div
              key={ann.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '0.9rem',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <div>
                <strong>{ann.title}</strong>{' '}
                <CategoryBadge category={ann.category} />{' '}
                <span className="badge badge-sky" style={{ marginLeft: '0.2rem' }}>{ann.audience}</span>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                  {ann.content}
                </p>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  {formatDateFr(ann.date)} · {ann.author}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => adminDeleteAnnouncement(ann.id)}
              >
                Supprimer
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
