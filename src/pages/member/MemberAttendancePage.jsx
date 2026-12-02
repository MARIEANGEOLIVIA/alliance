import { useApp } from '../../context/useApp'
import { formatDateFr } from '../../utils/formatters'
import { StatusBadge } from '../../components/StatusBadge'

export function MemberAttendancePage() {
  const { currentMember, attendance } = useApp()

  const myAttendance = attendance
    .filter((a) => a.memberId === currentMember.id)
    .sort((a, b) => b.date.localeCompare(a.date))

  const presentCount = myAttendance.filter((a) => a.status === 'Présent').length
  const rate =
    myAttendance.length > 0
      ? Math.round((presentCount / myAttendance.length) * 100)
      : 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Mes présences aux activités</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Suivi personnel de votre participation aux cultes, veillées, séminaires et activités du CARN.
        </p>
      </div>

      <div className="grid-3">
        <div className="stat-card">
          <span className="stat-label">Activités enregistrées</span>
          <span className="stat-value">{myAttendance.length}</span>
          <span className="stat-hint">Votre dossier personnel</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Présences effectives</span>
          <span className="stat-value">{presentCount}</span>
          <span className="stat-hint">Statut « Présent »</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Taux de présence</span>
          <span className="stat-value">{rate}%</span>
          <span className="stat-hint">Sur les activités suivies</span>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Historique de présence</h2>
        {myAttendance.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>
            Aucune donnée de présence enregistrée pour votre compte.
          </p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Activité / Programme</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {myAttendance.map((row) => (
                  <tr key={row.id}>
                    <td>{formatDateFr(row.date)}</td>
                    <td><strong>{row.eventTitle}</strong></td>
                    <td><StatusBadge status={row.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
