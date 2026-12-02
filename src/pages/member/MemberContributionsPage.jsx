import { siteConfig } from '../../config/siteConfig'
import { useApp } from '../../context/useApp'
import { formatDateFr, formatFcfa } from '../../utils/formatters'

export function MemberContributionsPage() {
  const { currentMember, contributions } = useApp()

  const myContributions = contributions
    .filter((c) => c.memberId === currentMember.id)
    .sort((a, b) => b.date.localeCompare(a.date))

  const totalAmount = myContributions.reduce((acc, c) => acc + c.amountFcfa, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Mes cotisations & contributions</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Historique strictement personnel de vos cotisations et contributions enregistrées.
        </p>
      </div>

      <div className="alert alert-info">
        <span>{siteConfig.contributionsNotice}</span>
      </div>

      <div className="grid-3">
        <div className="stat-card">
          <span className="stat-label">Total cumulé</span>
          <span className="stat-value">{formatFcfa(totalAmount)}</span>
          <span className="stat-hint">Compte {currentMember.memberCode}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Nombre d’opérations</span>
          <span className="stat-value">{myContributions.length}</span>
          <span className="stat-hint">Historique personnel</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Dernière contribution</span>
          <span className="stat-value" style={{ fontSize: '1.25rem' }}>
            {myContributions[0] ? formatDateFr(myContributions[0].date) : 'Aucune'}
          </span>
          <span className="stat-hint">
            {myContributions[0] ? formatFcfa(myContributions[0].amountFcfa) : '—'}
          </span>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Historique détaillé</h2>
        {myContributions.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>
            Aucune cotisation ou contribution enregistrée sur votre compte.
          </p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Référence</th>
                  <th>Type</th>
                  <th>Mode</th>
                  <th>Montant</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {myContributions.map((item) => (
                  <tr key={item.id}>
                    <td>{formatDateFr(item.date)}</td>
                    <td><code>{item.reference}</code></td>
                    <td><strong>{item.type}</strong></td>
                    <td>{item.method}</td>
                    <td><strong>{formatFcfa(item.amountFcfa)}</strong></td>
                    <td>{item.note || '—'}</td>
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
