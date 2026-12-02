import { useMemo, useState } from 'react'
import { useApp } from '../../context/useApp'
import { formatDateFr } from '../../utils/formatters'
import { StatusBadge } from '../../components/StatusBadge'

export function AdminAttendancePage() {
  const { members, events, attendance, adminRecordAttendance } = useApp()

  const [eventId, setEventId] = useState(events[0]?.id || '')
  const [memberId, setMemberId] = useState(members[0]?.id || '')
  const [status, setStatus] = useState('Présent')
  const [filterEventId, setFilterEventId] = useState('Tous')
  const [notice, setNotice] = useState('')

  const memberLookup = useMemo(() => {
    const map = {}
    members.forEach((m) => {
      map[m.id] = m
    })
    return map
  }, [members])

  const filteredRecords = useMemo(() => {
    return attendance
      .filter((a) => filterEventId === 'Tous' || a.eventId === filterEventId)
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [attendance, filterEventId])

  const summary = useMemo(() => {
    const present = filteredRecords.filter((r) => r.status === 'Présent').length
    const excused = filteredRecords.filter((r) => r.status === 'Excusé').length
    const absent = filteredRecords.filter((r) => r.status === 'Absent').length
    const total = filteredRecords.length
    const rate = total > 0 ? Math.round((present / total) * 100) : 0
    return { present, excused, absent, total, rate }
  }, [filteredRecords])

  function handleSubmit(e) {
    e.preventDefault()
    adminRecordAttendance({ eventId, memberId, status })
    setNotice('Présence enregistrée.')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Gestion des présences</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Enregistrez les présences aux activités, consultez les historiques et produisez des récapitulatifs.
        </p>
      </div>

      <div className="grid-4">
        <div className="stat-card">
          <span className="stat-label">Total pointages</span>
          <span className="stat-value">{summary.total}</span>
          <span className="stat-hint">Sélection actuelle</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Présents</span>
          <span className="stat-value">{summary.present}</span>
          <span className="stat-hint">Taux : {summary.rate}%</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Excusés</span>
          <span className="stat-value">{summary.excused}</span>
          <span className="stat-hint">Absences justifiées</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Absents</span>
          <span className="stat-value">{summary.absent}</span>
          <span className="stat-hint">Suivi pastoral</span>
        </div>
      </div>

      {/* Enregistrement */}
      <div className="card card-gold-top">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>Enregistrer une présence</h2>
        {notice && (
          <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
            <span>{notice}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="grid-3">
            <div className="form-group">
              <label className="form-label" htmlFor="a-event">Activité / Programme</label>
              <select
                id="a-event"
                className="form-control"
                value={eventId}
                onChange={(e) => setEventId(e.target.value)}
                required
              >
                {events.map((evt) => (
                  <option key={evt.id} value={evt.id}>
                    {evt.title} ({formatDateFr(evt.date)})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="a-member">Membre</label>
              <select
                id="a-member"
                className="form-control"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                required
              >
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.fullName} ({m.memberCode})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="a-status">Statut</label>
              <select
                id="a-status"
                className="form-control"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Présent">Présent</option>
                <option value="Excusé">Excusé</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
          </div>
          <div>
            <button type="submit" className="btn btn-primary">
              Enregistrer la présence
            </button>
          </div>
        </form>
      </div>

      {/* Historique */}
      <div className="card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.2rem' }}>Historique & récapitulatif des présences</h2>
          <select
            className="form-control"
            style={{ maxWidth: '320px' }}
            value={filterEventId}
            onChange={(e) => setFilterEventId(e.target.value)}
          >
            <option value="Tous">Toutes les activités</option>
            {events.map((evt) => (
              <option key={evt.id} value={evt.id}>
                {evt.title}
              </option>
            ))}
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Activité</th>
                <th>Membre</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((rec) => {
                const mem = memberLookup[rec.memberId]
                return (
                  <tr key={rec.id}>
                    <td>{formatDateFr(rec.date)}</td>
                    <td><strong>{rec.eventTitle}</strong></td>
                    <td>{mem ? `${mem.fullName} (${mem.memberCode})` : 'Membre inconnu'}</td>
                    <td><StatusBadge status={rec.status} /></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
