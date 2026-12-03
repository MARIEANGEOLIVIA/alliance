import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/useApp'

export function MemberLoginPage() {
  const navigate = useNavigate()
  const { members, loginMember } = useApp()
  const [identifier, setIdentifier] = useState('grace.kouadio@demo-carn.org')
  const [password, setPassword] = useState('demo-membre')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const res = loginMember(identifier)
    if (res.ok) {
      navigate('/membre')
    } else {
      setError(res.error)
    }
  }

  function handleQuickSelect(email) {
    setIdentifier(email)
    const res = loginMember(email)
    if (res.ok) {
      navigate('/membre')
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
          <h1 style={{ marginTop: '0.45rem' }}>Connexion — Espace Membre</h1>
          <p>Accédez à votre espace personnel CARN avec votre compte membre.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
            <div className="card card-accent-top">
              <h2 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Identifiants personnels</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.2rem' }}>
                Saisissez votre adresse courriel ou votre code membre (ex. <code>CARN-M-001</code>).
              </p>

              {error && (
                <div className="alert alert-danger" style={{ marginBottom: '1rem' }}>
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="member-id">Courriel ou code membre</label>
                  <input
                    id="member-id"
                    type="text"
                    className="form-control"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="member-pass">Mot de passe (démo)</label>
                  <input
                    id="member-pass"
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Se connecter à l’espace membre
                </button>
              </form>
            </div>

            <div className="card" style={{ backgroundColor: 'var(--turquoise-50)' }}>
              <span className="section-eyebrow">Comptes de démonstration</span>
              <h3 style={{ marginBottom: '0.5rem' }}>Tester l’isolation des profils membres</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Sélectionnez un compte membre fictif pour vérifier que chaque membre accède uniquement à ses propres cotisations, présences et commandes.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {members.map((m) => (
                  <button
                    key={m.id}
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
                    onClick={() => handleQuickSelect(m.email)}
                  >
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--petrole-900)' }}>{m.fullName}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {m.memberCode} · {m.email}
                      </div>
                    </div>
                    <span className="badge badge-sky">{m.status}</span>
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
