import { Link } from 'react-router-dom'
import { useApp } from '../../context/useApp'
import { ArrowRightIcon, ShieldIcon, UserIcon } from '../../components/Icons'

export function AccountHubPage() {
  const { currentMember, currentAdmin } = useApp()

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--gold-400)' }}>
            Espaces privés séparés
          </span>
          <h1>Mon compte — Portail d’accès</h1>
          <p>
            Conformément à l’organisation du CARN, l’espace membre et l’espace administration disposent de portes d’entrée distinctes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <div className="alert alert-warning">
            <div>
              <strong>Avertissement Phase 1 (Section 7) :</strong> cette version est une démonstration frontend fonctionnant sur données fictives. L’authentification sécurisée et la vérification des droits côté serveur seront mises en place en Phase 2.
            </div>
          </div>

          <div className="grid-2" style={{ gap: '1.75rem' }}>
            {/* Espace Membre */}
            <div className="card card-gold-top" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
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

              <div>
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
              </div>
            </div>

            {/* Espace Administration */}
            <div className="card" style={{ borderTop: '3px solid var(--navy-900)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
                  <span className="badge badge-navy">
                    <ShieldIcon size={15} /> Espace Administration
                  </span>
                </div>
                <h2 style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>Responsables & Pasteur</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Espace réservé au pasteur et aux responsables autorisés disposant d’un compte individuel nominatif et de permissions dédiées.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.9rem', color: 'var(--text-secondary)', paddingLeft: '1rem', listStyle: 'disc' }}>
                  <li>Compte individuel par responsable (aucun code universel partagé)</li>
                  <li>Gestion des membres, programmes, librairie, cotisations et présences</li>
                  <li>Attribution des rôles et permissions</li>
                </ul>
              </div>

              <div>
                {currentAdmin ? (
                  <Link to="/admin" className="btn btn-gold">
                    <span>Ouvrir l’administration ({currentAdmin.fullName})</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                ) : (
                  <Link to="/connexion-admin" className="btn btn-outline">
                    <span>Connexion responsable autorisé</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
