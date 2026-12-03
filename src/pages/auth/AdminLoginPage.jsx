import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/useApp'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const { adminAccounts, loginAdmin } = useApp()
  const [email, setEmail] = useState('pasteur@carn-admin.org')
  const [password, setPassword] = useState('demo-admin')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const res = loginAdmin(email)
    if (res.ok) {
      navigate('/admin')
    } else {
      setError(res.error)
    }
  }

  function handleQuickSelect(adminEmail) {
    setEmail(adminEmail)
    const res = loginAdmin(adminEmail)
    if (res.ok) {
      navigate('/admin')
    } else {
      setError(res.error)
    }
  }

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <Link to="/mon-compte" style={{ color: 'var(--turquoise-300)', fontSize: '0.9rem', fontWeight: 600 }}>
            ← Retour au portail Mon compte
          </Link>
          <h1 style={{ marginTop: '0.45rem' }}>Connexion — Espace Administration</h1>
          <p>
            Accès nominatif réservé au pasteur et aux responsables autorisés (compte individuel obligatoire, aucun code universel).
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
            <div className="card" style={{ borderTop: '3px solid var(--petrole-900)' }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Compte responsable individuel</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.2rem' }}>
                Connectez-vous avec votre adresse professionnelle nominative. Les rubriques affichées dépendent de votre rôle et de vos permissions.
              </p>

              {error && (
                <div className="alert alert-danger" style={{ marginBottom: '1rem' }}>
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="admin-email">Courriel du responsable</label>
                  <input
                    id="admin-email"
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="admin-pass">Mot de passe individuel (démo)</label>
                  <input
                    id="admin-pass"
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Accéder à l’administration
                </button>
              </form>
            </div>

            <div className="card" style={{ backgroundColor: 'var(--turquoise-50)' }}>
              <span className="section-eyebrow">Rôles & Permissions (Démo)</span>
              <h3 style={{ marginBottom: '0.5rem' }}>Tester selon les responsabilités</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Chaque compte ci-dessous possède ses propres permissions (ex. la Trésorerie accède aux finances, la Secrétaire aux membres et programmes, etc.).
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {adminAccounts.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    className="card"
                    style={{
                      textAlign: 'left',
                      padding: '0.85rem 1rem',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                    }}
                    onClick={() => handleQuickSelect(acc.email)}
                  >
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--petrole-900)' }}>{acc.fullName}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {acc.role} · {acc.email}
                      </div>
                    </div>
                    <span className="badge badge-accent">{acc.permissions.length} perm.</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
