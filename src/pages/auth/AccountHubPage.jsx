import { Link } from 'react-router-dom'
import { useApp } from '../../context/useApp'
import { ArrowRightIcon, UserIcon } from '../../components/Icons'

// L'accès à l'administration n'est volontairement pas affiché ici :
// les responsables se connectent via l'URL directe /mon-compte/admin.
export function AccountHubPage() {
  const { currentMember, currentAdmin } = useApp()

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--turquoise-300)' }}>
            Espace personnel
          </span>
          <h1>Mon compte</h1>
          <p>
            Accédez à votre espace membre pour suivre votre vie au sein du CARN.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: '720px' }}>
          <div className="alert alert-warning">
            <div>
              <strong>Avertissement Phase 1 (Section 7) :</strong> cette version est une démonstration frontend fonctionnant sur données fictives. L’authentification sécurisée et la vérification des droits côté serveur seront mises en place en Phase 2.
            </div>
          </div>

          {/* Espace Membre */}
          <div className="card card-accent-top" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
                <span className="badge badge-sky">
                  <UserIcon size={15} /> Espace Membre
                </span>
              </div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>Compte personnel membre</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Consultez votre profil, les programmes et annonces, les enseignements, vos demandes de commande en librairie, votre historique de cotisations et vos présences.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.9rem', color: 'var(--text-secondary)', paddingLeft: '1rem', listStyle: 'disc' }}>
                <li>Accès strictement limité à vos propres données</li>
                <li>Notifications et annonces importantes</li>
                <li>Modification des informations personnelles autorisées</li>
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {currentMember ? (
                <Link to="/membre" className="btn btn-primary">
                  <span>Ouvrir mon espace membre ({currentMember.fullName})</span>
                  <ArrowRightIcon size={16} />
                </Link>
              ) : (
                <Link to="/connexion-membre" className="btn btn-primary">
                  <span>Se connecter à l’espace membre</span>
                  <ArrowRightIcon size={16} />
                </Link>
              )}

              {/* Visible uniquement pour un responsable déjà connecté */}
              {currentAdmin && (
                <Link to="/admin" className="btn btn-outline">
                  <span>Retour à l’administration</span>
                  <ArrowRightIcon size={16} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
