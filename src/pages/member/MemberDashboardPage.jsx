import { Link } from 'react-router-dom'
import { useApp } from '../../context/useApp'
import { formatDateFr, formatFcfa, isUpcomingEvent } from '../../utils/formatters'
import { StatusBadge } from '../../components/StatusBadge'
import { CategoryBadge } from '../../components/CategoryBadge'

export function MemberDashboardPage() {
  const {
    currentMember,
    events,
    announcements,
    contributions,
    attendance,
    orders,
    notifications,
    markNotificationRead,
  } = useApp()

  const myNotifications = notifications.filter((n) => n.memberId === currentMember.id)
  const unreadCount = myNotifications.filter((n) => !n.read).length

  const myContributions = contributions.filter((c) => c.memberId === currentMember.id)
  const totalFcfa = myContributions.reduce((acc, item) => acc + item.amountFcfa, 0)

  const myAttendance = attendance.filter((a) => a.memberId === currentMember.id)
  const presentCount = myAttendance.filter((a) => a.status === 'Présent').length

  const myOrders = orders.filter((o) => o.memberId === currentMember.id)
  const upcomingEvents = events
    .filter((e) => isUpcomingEvent(e.date))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.65rem' }}>Bienvenue, {currentMember.fullName}</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Votre espace personnel CARN · Département : {currentMember.department}
        </p>
      </div>

      {/* Statistiques personnelles */}
      <div className="grid-4">
        <div className="stat-card">
          <span className="stat-label">Notifications non lues</span>
          <span className="stat-value">{unreadCount}</span>
          <span className="stat-hint">{myNotifications.length} au total</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Mes contributions</span>
          <span className="stat-value">{formatFcfa(totalFcfa)}</span>
          <span className="stat-hint">{myContributions.length} opération(s)</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Mes présences</span>
          <span className="stat-value">{presentCount} / {myAttendance.length}</span>
          <span className="stat-hint">Activités enregistrées</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Mes commandes librairie</span>
          <span className="stat-value">{myOrders.length}</span>
          <span className="stat-hint">Suivi personnel</span>
        </div>
      </div>

      {/* Notifications importantes */}
      <div className="card card-accent-top">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.2rem' }}>Notifications & informations importantes</h2>
          <span className="badge badge-accent">{unreadCount} non lue(s)</span>
        </div>

        {myNotifications.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>Aucune notification personnelle pour le moment.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {myNotifications.map((notif) => (
              <div
                key={notif.id}
                style={{
                  padding: '0.9rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  backgroundColor: notif.read ? 'var(--white)' : 'var(--turquoise-50)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--petrole-900)' }}>{notif.title}</div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    {notif.message}
                  </p>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {formatDateFr(notif.date)}
                  </span>
                </div>
                {!notif.read ? (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => markNotificationRead(notif.id)}
                  >
                    Marquer comme lu
                  </button>
                ) : (
                  <span className="badge badge-sky">Lu</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid-2">
        {/* Prochains programmes */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.15rem' }}>Prochains programmes</h2>
            <Link to="/membre/programmes" className="btn btn-outline btn-sm">
              Tout voir
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {upcomingEvents.map((evt) => (
              <div key={evt.id} style={{ paddingBottom: '0.7rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <strong>{evt.title}</strong>
                  <span className="badge badge-sky">{evt.category}</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {formatDateFr(evt.date)} · {evt.time} · {evt.location}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dernières annonces */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.15rem' }}>Annonces de l’église</h2>
            <StatusBadge status={currentMember.status} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {announcements.slice(0, 3).map((ann) => (
              <div key={ann.id} style={{ paddingBottom: '0.7rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, color: 'var(--petrole-900)' }}>{ann.title}</span>
                  <CategoryBadge category={ann.category} />
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  {ann.content}
                </p>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {formatDateFr(ann.date)} · {ann.author}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
