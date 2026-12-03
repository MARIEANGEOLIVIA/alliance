import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'
import { useApp } from '../../context/useApp'
import { formatDateFr, formatFcfa, isUpcomingEvent } from '../../utils/formatters'
import { StatusBadge } from '../../components/StatusBadge'

export function AdminDashboardPage() {
  const {
    currentAdmin,
    members,
    events,
    books,
    orders,
    contributions,
    attendance,
    contactMessages,
  } = useApp()

  const hasPerm = (perm) => currentAdmin.permissions.includes(perm)

  const activeMembers = members.filter((m) => m.status === 'Actif').length
  const upcomingEvents = events.filter((e) => isUpcomingEvent(e.date)).length
  const pendingOrders = orders.filter((o) => o.status === 'En attente').length
  const totalContributions = contributions.reduce((sum, c) => sum + c.amountFcfa, 0)
  const presentRecords = attendance.filter((a) => a.status === 'Présent').length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.65rem' }}>Tableau de bord — Administration CARN</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Connecté en tant que <strong>{currentAdmin.fullName}</strong> ({currentAdmin.role}).
        </p>
      </div>

      {/* Permissions actives du responsable */}
      <div className="card" style={{ padding: '1rem 1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
          <strong style={{ fontSize: '0.9rem', color: 'var(--petrole-900)' }}>
            Permissions attribuées à votre compte :
          </strong>
          {siteConfig.adminPermissionsCatalog
            .filter((p) => hasPerm(p.key))
            .map((p) => (
              <span key={p.key} className="badge badge-sky">
                {p.label}
              </span>
            ))}
        </div>
      </div>

      {/* Indicateurs selon permissions */}
      <div className="grid-4">
        {hasPerm('members') && (
          <div className="stat-card">
            <span className="stat-label">Membres enregistrés</span>
            <span className="stat-value">{members.length}</span>
            <span className="stat-hint">{activeMembers} compte(s) actif(s)</span>
          </div>
        )}
        {hasPerm('events') && (
          <div className="stat-card">
            <span className="stat-label">Programmes à venir</span>
            <span className="stat-value">{upcomingEvents}</span>
            <span className="stat-hint">{events.length} événement(s) au total</span>
          </div>
        )}
        {hasPerm('bookstore') && (
          <div className="stat-card">
            <span className="stat-label">Commandes en attente</span>
            <span className="stat-value">{pendingOrders}</span>
            <span className="stat-hint">{books.length} ouvrage(s) en catalogue</span>
          </div>
        )}
        {hasPerm('finances') && (
          <div className="stat-card">
            <span className="stat-label">Cotisations & contributions</span>
            <span className="stat-value">{formatFcfa(totalContributions)}</span>
            <span className="stat-hint">{contributions.length} enregistrement(s)</span>
          </div>
        )}
        {hasPerm('attendance') && (
          <div className="stat-card">
            <span className="stat-label">Présences enregistrées</span>
            <span className="stat-value">{presentRecords}</span>
            <span className="stat-hint">Sur {attendance.length} pointage(s)</span>
          </div>
        )}
      </div>

      {/* Raccourcis de gestion */}
      <div className="grid-3">
        {hasPerm('members') && (
          <div className="card card-accent-top">
            <h2 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>Gestion des membres</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Ajouter, consulter, modifier les dossiers membres et gérer l’état des comptes.
            </p>
            <Link to="/admin/membres" className="btn btn-primary btn-sm">
              Ouvrir la gestion des membres
            </Link>
          </div>
        )}

        {hasPerm('events') && (
          <div className="card card-accent-top">
            <h2 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>Programmes & annonces</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Créer, modifier, supprimer des événements et publier les annonces officielles.
            </p>
            <Link to="/admin/programmes" className="btn btn-primary btn-sm">
              Gérer programmes & annonces
            </Link>
          </div>
        )}

        {hasPerm('bookstore') && (
          <div className="card card-accent-top">
            <h2 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>Librairie & commandes</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Mettre à jour les ouvrages, prix en FCFA, stocks et suivre les demandes de commande.
            </p>
            <Link to="/admin/librairie" className="btn btn-primary btn-sm">
              Gérer la librairie
            </Link>
          </div>
        )}

        {hasPerm('finances') && (
          <div className="card card-accent-top">
            <h2 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>Cotisations & contributions</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Enregistrer les contributions des membres et consulter les récapitulatifs financiers.
            </p>
            <Link to="/admin/cotisations" className="btn btn-primary btn-sm">
              Gérer les cotisations
            </Link>
          </div>
        )}

        {hasPerm('attendance') && (
          <div className="card card-accent-top">
            <h2 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>Gestion des présences</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Enregistrer les présences aux activités et produire les récapitulatifs.
            </p>
            <Link to="/admin/presences" className="btn btn-primary btn-sm">
              Gérer les présences
            </Link>
          </div>
        )}

        {hasPerm('access') && (
          <div className="card card-accent-top">
            <h2 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>Gestion des accès</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Créer des comptes individuels pour les responsables et attribuer leurs permissions.
            </p>
            <Link to="/admin/acces" className="btn btn-primary btn-sm">
              Gérer les comptes d’accès
            </Link>
          </div>
        )}
      </div>

      {/* Dernières commandes ou messages contact */}
      {hasPerm('bookstore') && (
        <div className="card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.9rem' }}>Dernières demandes de commande</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Demandeur</th>
                  <th>Ouvrage</th>
                  <th>Total</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((ord) => (
                  <tr key={ord.id}>
                    <td>{formatDateFr(ord.createdAt)}</td>
                    <td>{ord.customerName}</td>
                    <td>{ord.bookTitle} (x{ord.quantity})</td>
                    <td><strong>{formatFcfa(ord.totalFcfa)}</strong></td>
                    <td><StatusBadge status={ord.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {contactMessages.length > 0 && (
        <div className="card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.9rem' }}>
            Messages reçus via le formulaire de contact ({contactMessages.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {contactMessages.map((msg) => (
              <div key={msg.id} style={{ padding: '0.85rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
                <strong>{msg.subject}</strong> — {msg.name} ({msg.email})
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
