import { useState } from 'react'
import { useApp } from '../../context/useApp'
import { formatDateFr } from '../../utils/formatters'
import { StatusBadge } from '../../components/StatusBadge'

export function MemberProfilePage() {
  const { currentMember, updateMemberAllowedProfile } = useApp()

  const [phone, setPhone] = useState(currentMember.phone)
  const [address, setAddress] = useState(currentMember.address)
  const [notifyEvents, setNotifyEvents] = useState(currentMember.notifyEvents)
  const [notifyBookstore, setNotifyBookstore] = useState(currentMember.notifyBookstore)
  const [saved, setSaved] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    updateMemberAllowedProfile(currentMember.id, {
      phone,
      address,
      notifyEvents,
      notifyBookstore,
    })
    setSaved(true)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Mon profil personnel</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Consultez votre dossier membre et mettez à jour uniquement les informations autorisées.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Informations administratives (lecture seule) */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.2rem' }}>Identité & Rattachement</h2>
            <StatusBadge status={currentMember.status} />
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Ces champs sont gérés par le secrétariat du CARN et ne peuvent pas être modifiés directement ici.
          </p>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Code membre</label>
              <input className="form-control" value={currentMember.memberCode} disabled />
            </div>
            <div className="form-group">
              <label className="form-label">Nom complet</label>
              <input className="form-control" value={currentMember.fullName} disabled />
            </div>
            <div className="form-group">
              <label className="form-label">Courriel du compte</label>
              <input className="form-control" value={currentMember.email} disabled />
            </div>
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Département</label>
                <input className="form-control" value={currentMember.department} disabled />
              </div>
              <div className="form-group">
                <label className="form-label">Membre depuis</label>
                <input className="form-control" value={formatDateFr(currentMember.joinedAt)} disabled />
              </div>
            </div>
          </div>
        </div>

        {/* Informations modifiables autorisées */}
        <div className="card card-accent-top">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>
            Informations modifiables
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.1rem' }}>
            Maintenez vos coordonnées à jour pour recevoir les informations de l’église.
          </p>

          {saved && (
            <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
              <span>Vos informations autorisées ont bien été enregistrées.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="prof-phone">Téléphone</label>
              <input
                id="prof-phone"
                type="tel"
                className="form-control"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value)
                  setSaved(false)
                }}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="prof-address">Adresse / Quartier</label>
              <input
                id="prof-address"
                type="text"
                className="form-control"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value)
                  setSaved(false)
                }}
                required
              />
            </div>

            <div className="form-group" style={{ gap: '0.55rem', paddingTop: '0.25rem' }}>
              <span className="form-label">Préférences de notifications</span>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.92rem' }}>
                <input
                  type="checkbox"
                  checked={notifyEvents}
                  onChange={(e) => {
                    setNotifyEvents(e.target.checked)
                    setSaved(false)
                  }}
                />
                <span>Recevoir les rappels de programmes et annonces</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.92rem' }}>
                <input
                  type="checkbox"
                  checked={notifyBookstore}
                  onChange={(e) => {
                    setNotifyBookstore(e.target.checked)
                    setSaved(false)
                  }}
                />
                <span>Être informé des nouveautés de la librairie</span>
              </label>
            </div>

            <button type="submit" className="btn btn-primary">
              Enregistrer les modifications
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
