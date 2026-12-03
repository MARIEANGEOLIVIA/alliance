import { useState } from 'react'
import { useApp } from '../../context/useApp'
import { formatDateFr } from '../../utils/formatters'
import { StatusBadge } from '../../components/StatusBadge'

export function AdminMembersPage() {
  const { members, adminAddMember, adminUpdateMember } = useApp()

  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [department, setDepartment] = useState('Accueil & Protocole')
  const [status, setStatus] = useState('Actif')
  const [notice, setNotice] = useState('')

  const filteredMembers = members.filter((m) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      m.fullName.toLowerCase().includes(q) ||
      m.memberCode.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q)
    )
  })

  function startEdit(member) {
    setEditingId(member.id)
    setFullName(member.fullName)
    setEmail(member.email)
    setPhone(member.phone)
    setAddress(member.address)
    setDepartment(member.department)
    setStatus(member.status)
    setNotice('')
  }

  function resetForm() {
    setEditingId(null)
    setFullName('')
    setEmail('')
    setPhone('')
    setAddress('')
    setDepartment('Accueil & Protocole')
    setStatus('Actif')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (editingId) {
      adminUpdateMember(editingId, {
        fullName,
        email,
        phone,
        address,
        department,
        status,
      })
      setNotice('Le dossier membre a été mis à jour.')
    } else {
      adminAddMember({
        fullName,
        email,
        phone,
        address,
        department,
        status,
      })
      setNotice('Le nouveau membre a été ajouté.')
    }
    resetForm()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Gestion des membres</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Ajoutez, consultez et modifiez les dossiers des membres ainsi que l’état de leurs comptes.
        </p>
      </div>

      {/* Formulaire ajout / modification */}
      <div className="card card-accent-top">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>
          {editingId ? 'Modifier le dossier membre' : 'Ajouter un nouveau membre'}
        </h2>

        {notice && (
          <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
            <span>{notice}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="m-name">Nom complet</label>
              <input
                id="m-name"
                type="text"
                className="form-control"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="m-email">Courriel</label>
              <input
                id="m-email"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="m-phone">Téléphone</label>
              <input
                id="m-phone"
                type="tel"
                className="form-control"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="m-address">Adresse / Quartier</label>
              <input
                id="m-address"
                type="text"
                className="form-control"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="m-dept">Département</label>
              <input
                id="m-dept"
                type="text"
                className="form-control"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="m-status">État du compte</label>
              <select
                id="m-status"
                className="form-control"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Actif">Actif</option>
                <option value="En attente">En attente</option>
                <option value="Suspendu">Suspendu</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Enregistrer les modifications' : 'Ajouter le membre'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-outline" onClick={resetForm}>
                Annuler
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Liste des membres */}
      <div className="card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.2rem' }}>Dossiers membres ({filteredMembers.length})</h2>
          <input
            type="search"
            className="form-control"
            style={{ maxWidth: '300px' }}
            placeholder="Rechercher nom, code ou courriel..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Nom complet</th>
                <th>Téléphone</th>
                <th>Département</th>
                <th>Adhésion</th>
                <th>État</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id}>
                  <td><code>{member.memberCode}</code></td>
                  <td>
                    <strong>{member.fullName}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{member.email}</div>
                  </td>
                  <td>{member.phone}</td>
                  <td>{member.department}</td>
                  <td>{formatDateFr(member.joinedAt)}</td>
                  <td><StatusBadge status={member.status} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => startEdit(member)}
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() =>
                          adminUpdateMember(member.id, {
                            status: member.status === 'Actif' ? 'Suspendu' : 'Actif',
                          })
                        }
                      >
                        {member.status === 'Actif' ? 'Suspendre' : 'Activer'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
