import { useApp } from '../../context/useApp'
import { formatDateFr, isUpcomingEvent } from '../../utils/formatters'
import { CalendarIcon, ClockIcon, MapPinIcon } from '../../components/Icons'
import { CategoryBadge } from '../../components/CategoryBadge'

export function MemberProgramsPage() {
  const { events, announcements } = useApp()

  const upcoming = events
    .filter((e) => isUpcomingEvent(e.date))
    .sort((a, b) => a.date.localeCompare(b.date))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Programmes & Annonces</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Consultez les communications officielles et les prochains rendez-vous de l’assemblée.
        </p>
      </div>

      <div className="card card-accent-top">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Annonces officielles ({announcements.length})</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {announcements.map((ann) => (
            <div
              key={ann.id}
              style={{
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                <h3 style={{ fontSize: '1.05rem' }}>{ann.title}</h3>
                <span style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  <CategoryBadge category={ann.category} />
                  <span className="badge badge-sky">{ann.audience}</span>
                </span>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: '0.45rem' }}>
                {ann.content}
              </p>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Publié le {formatDateFr(ann.date)} · {ann.author}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Prochains programmes ({upcoming.length})</h2>
        <div className="grid-2">
          {upcoming.map((evt) => (
            <article key={evt.id} className="card event-card">
              <div>
                <span className="badge badge-sky" style={{ marginBottom: '0.6rem' }}>{evt.category}</span>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.45rem' }}>{evt.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                  {evt.description}
                </p>
              </div>
              <div className="event-meta">
                <span className="event-meta-row"><CalendarIcon /> {formatDateFr(evt.date)}</span>
                <span className="event-meta-row"><ClockIcon /> {evt.time}</span>
                <span className="event-meta-row"><MapPinIcon /> {evt.location}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
