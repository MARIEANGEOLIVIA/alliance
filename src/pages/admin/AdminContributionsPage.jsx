import { useMemo, useState } from 'react'
import { siteConfig } from '../../config/siteConfig'
import { useApp } from '../../context/useApp'
import { formatDateFr, formatFcfa } from '../../utils/formatters'

export function AdminContributionsPage() {
  const { members, contributions, adminAddContribution } = useApp()

  const [memberId, setMemberId] = useState(members[0]?.id || '')
  const [type, setType] = useState('Cotisation mensuelle')
  const [amountFcfa, setAmountFcfa] = useState(15000)
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [method, setMethod] = useState('Espèces — Accueil')
  const [note, setNote] = useState('')
  const [filterMemberId, setFilterMemberId] = useState('Tous')
  const [notice, setNotice] = useState('')

  const memberLookup = useMemo(() => {
    const map = {}
    members.forEach((m) => {
      map[m.id] = m
    })
    return map
  }, [members])

  const visibleContributions = useMemo(() => {
    return contributions
      .filter((c) => filterMemberId === 'Tous' || c.memberId === filterMemberId)
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [contributions, filterMemberId])

  const totalAll = contributions.reduce((acc, c) => acc + c.amountFcfa, 0)
  const totalFiltered = visibleContributions.reduce((acc, c) => acc + c.amountFcfa, 0)

  const summaryByType = useMemo(() => {
    const map = {}
    visibleContributions.forEach((c) => {
      map[c.type] = (map[c.type] || 0) + c.amountFcfa
    })
    return Object.entries(map)
  }, [visibleContributions])

  function handleSubmit(e) {
    e.preventDefault()
    adminAddContribution({
      memberId,
      type,
      amountFcfa,
      date,
      method,
      note,
    })
    setNotice('Cotisation / contribution enregistrée.')
    setNote('')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Gestion des cotisations & contributions</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Enregistrez les cotisations et contributions, et consultez les historiques et récapitulatifs.
        </p>
      </div>

      <div className="alert alert-warning">
        <span>{siteConfig.contributionsNotice}</span>
      </div>

      <div className="grid-3">
        <div className="stat-card">
          <span className="stat-label">Total général enregistré</span>
          <span className="stat-value">{formatFcfa(totalAll)}</span>
          <span className="stat-hint">{contributions.length} opération(s)</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total sélection active</span>
          <span className="stat-value">{formatFcfa(totalFiltered)}</span>
          <span className="stat-hint">{visibleContributions.length} opération(s)</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Répartition par type</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.2rem', fontSize: '0.84rem' }}>
            {summaryByType.map(([label, amount]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                <strong>{formatFcfa(amount)}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Formulaire enregistrement */}
      <div className="card card-accent-top">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>Enregistrer une cotisation ou contribution</h2>
        {notice && (
          <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
            <span>{notice}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="c-member">Membre</label>
              <select
                id="c-member"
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
              <label className="form-label" htmlFor="c-type">Type</label>
              <select
                id="c-type"
                className="form-control"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Cotisation mensuelle">Cotisation mensuelle</option>
                <option value="Contribution spéciale">Contribution spéciale</option>
                <option value="Offrande d’action de grâce">Offrande d’action de grâce</option>
                <option value="Soutien œuvre sociale">Soutien œuvre sociale</option>
              </select>
            </div>
          </div>

          <div className="grid-3">
            <div className="form-group">
              <label className="form-label" htmlFor="c-amount">Montant (FCFA)</label>
              <input
                id="c-amount"
                type="number"
                min="500"
                step="500"
                className="form-control"
                value={amountFcfa}
                onChange={(e) => setAmountFcfa(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="c-date">Date</label>
              <input
                id="c-date"
                type="date"
                className="form-control"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="c-method">Mode de versement</label>
              <select
                id="c-method"
                className="form-control"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
              >
                <option value="Espèces — Accueil">Espèces — Accueil</option>
                <option value="Mobile Money (Démo)">Mobile Money (Démo)</option>
                <option value="Virement">Virement</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="c-note">Note / Observation</label>
            <input
              id="c-note"
              type="text"
              className="form-control"
              placeholder="Ex. Cotisation décembre 2026"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div>
            <button type="submit" className="btn btn-primary">
              Enregistrer l’opération
            </button>
          </div>
        </form>
      </div>

      {/* Historique */}
      <div className="card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.2rem' }}>Historique des opérations</h2>
          <select
            className="form-control"
            style={{ maxWidth: '280px' }}
            value={filterMemberId}
            onChange={(e) => setFilterMemberId(e.target.value)}
          >
            <option value="Tous">Tous les membres</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.fullName}
              </option>
            ))}
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Référence</th>
                <th>Membre</th>
                <th>Type</th>
                <th>Mode</th>
                <th>Montant</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {visibleContributions.map((item) => {
                const mem = memberLookup[item.memberId]
                return (
                  <tr key={item.id}>
                    <td>{formatDateFr(item.date)}</td>
                    <td><code>{item.reference}</code></td>
                    <td><strong>{mem ? mem.fullName : 'Membre inconnu'}</strong></td>
                    <td>{item.type}</td>
                    <td>{item.method}</td>
                    <td><strong>{formatFcfa(item.amountFcfa)}</strong></td>
                    <td>{item.note || '—'}</td>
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
