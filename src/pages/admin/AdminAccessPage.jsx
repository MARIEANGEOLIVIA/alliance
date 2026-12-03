import { useState } from 'react'
import { siteConfig } from '../../config/siteConfig'
import { useApp } from '../../context/useApp'
import { StatusBadge } from '../../components/StatusBadge'

export function AdminAccessPage() {
  const {
    currentAdmin,
    adminAccounts,
    adminAddAdminAccount,
    adminUpdateAdminAccount,
  } = useApp()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Responsable Adjoint')
  const [permissions, setPermissions] = useState(['events'])
  const [notice, setNotice] = useState('')

  function toggleNewPermission(key) {
    setPermissions((prev) =>
      prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key],
    )
  }

  function handleCreate(e) {
    e.preventDefault()
    if (permissions.length === 0) {
      setNotice('Veuillez attribuer au moins une permission au compte.')
      return
    }
    adminAddAdminAccount({ fullName, email, role, permissions })
    setNotice(`Compte individuel créé pour ${fullName}.`)
    setFullName('')
    setEmail('')
    setPermissions(['events'])
  }

  function toggleAccountPermission(account, key) {
    const has = account.permissions.includes(key)
    const next = has
      ? account.permissions.filter((p) => p !== key)
      : [...account.permissions, key]
    adminUpdateAdminAccount(account.id, { permissions: next })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Gestion des accès administratifs</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Invitez ou créez des comptes individuels pour les responsables autorisés et attribuez leurs rôles et permissions.
        </p>
      </div>

      <div className="alert alert-info">
        <span>
          <strong>Principe de sécurité (Section 6) :</strong> chaque responsable dispose d’un compte individuel nominatif. Aucun code universel partagé ne doit être utilisé.
        </span>
      </div>

      {/* Création / Invitation */}
      <div className="card card-accent-top">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>
          Inviter / créer un compte responsable individuel
        </h2>
        {notice && (
          <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
            <span>{notice}</span>
          </div>
        )}

        <form onSubmit={handleCreate} className="form-grid">
          <div className="grid-3">
            <div className="form-group">
              <label className="form-label" htmlFor="adm-name">Nom du responsable</label>
              <input
                id="adm-name"
                type="text"
                className="form-control"
                placeholder="Ex. Pasteur Adjoint..."
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="adm-mail">Courriel individuel</label>
              <input
                id="adm-mail"
                type="email"
                className="form-control"
                placeholder="nom@carn-admin.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="adm-role">Rôle / Fonction</label>
              <input
                id="adm-role"
                type="text"
                className="form-control"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <span className="form-label">Permissions attribuées</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.25rem' }}>
              {siteConfig.adminPermissionsCatalog.map((perm) => (
                <label
                  key={perm.key}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem' }}
                >
                  <input
                    type="checkbox"
                    checked={permissions.includes(perm.key)}
                    onChange={() => toggleNewPermission(perm.key)}
                  />
                  <span>{perm.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <button type="submit" className="btn btn-primary">
              Créer le compte responsable
            </button>
          </div>
        </form>
      </div>

      {/* Comptes existants */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
          Comptes individuels actifs ({adminAccounts.length})
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Responsable</th>
                <th>Rôle</th>
                <th>Dernière connexion</th>
                <th>Permissions</th>
                <th>État</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {adminAccounts.map((acc) => {
                const isSelf = acc.id === currentAdmin.id
                return (
                  <tr key={acc.id}>
                    <td>
                      <strong>{acc.fullName}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{acc.email}</div>
                    </td>
                    <td>{acc.role}</td>
                    <td style={{ fontSize: '0.84rem' }}>{acc.lastLogin}</td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {siteConfig.adminPermissionsCatalog.map((perm) => {
                          const enabled = acc.permissions.includes(perm.key)
                          return (
                            <button
                              key={perm.key}
                              type="button"
                              disabled={isSelf && perm.key === 'access'}
                              onClick={() => toggleAccountPermission(acc, perm.key)}
                              className={`badge ${enabled ? 'badge-navy' : 'badge-sky'}`}
                              style={{
                                cursor: isSelf && perm.key === 'access' ? 'not-allowed' : 'pointer',
                                border: 'none',
                                opacity: enabled ? 1 : 0.45,
                              }}
                              title={enabled ? `Retirer ${perm.label}` : `Accorder ${perm.label}`}
                            >
                              {perm.label}
                            </button>
                          )
                        })}
                      </div>
                    </td>
                    <td><StatusBadge status={acc.status} /></td>
                    <td>
                      <button
                        type="button"
                        disabled={isSelf}
                        className="btn btn-outline btn-sm"
                        onClick={() =>
                          adminUpdateAdminAccount(acc.id, {
                            status: acc.status === 'Actif' ? 'Désactivé' : 'Actif',
                          })
                        }
                      >
                        {isSelf ? 'Session active' : acc.status === 'Actif' ? 'Désactiver' : 'Réactiver'}
                      </button>
                    </td>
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
