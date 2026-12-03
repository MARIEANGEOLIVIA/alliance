import { useState } from 'react'
import { useApp } from '../../context/useApp'
import { formatDateFr } from '../../utils/formatters'
import { DEMO_AUDIO_URL } from '../../data/mockData'
import { AudioPlayer } from '../../components/media/AudioPlayer'

const EMPTY_FORM = {
  id: null,
  title: '',
  theme: '',
  speaker: '',
  date: new Date().toISOString().slice(0, 10),
  duration: '',
  summary: '',
  audioUrl: DEMO_AUDIO_URL,
}

/**
 * Gestion de la médiathèque (permission « media ») : ajouter, modifier,
 * classer (thème, prédicateur, date) ou retirer les audios.
 */
export function AdminMediaPage() {
  const { teachings, adminSaveAudio, adminDeleteAudio } = useApp()
  const [form, setForm] = useState(EMPTY_FORM)
  const [notice, setNotice] = useState('')
  const [previewId, setPreviewId] = useState(null)

  const sorted = [...teachings].sort((a, b) => b.date.localeCompare(a.date))
  const previewTrack = teachings.find((t) => t.id === previewId) || null

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    // Démonstration : le fichier reste dans le navigateur (lien temporaire, perdu au rechargement).
    // En Phase 2, il sera envoyé au serveur de stockage.
    update('audioUrl', URL.createObjectURL(file))
  }

  function startEdit(t) {
    setForm({
      id: t.id,
      title: t.title,
      theme: t.theme || t.series || '',
      speaker: t.speaker,
      date: t.date,
      duration: t.duration || '',
      summary: t.summary || '',
      audioUrl: t.audioUrl || '',
    })
    setNotice('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    adminSaveAudio(form)
    setNotice(
      form.id
        ? 'Audio mis à jour.'
        : 'Audio ajouté. Une notification « Nouvel enseignement » a été publiée pour les membres.',
    )
    setForm(EMPTY_FORM)
  }

  function handleDelete(t) {
    if (!window.confirm(`Retirer « ${t.title} » de la médiathèque ?`)) return
    adminDeleteAudio(t.id)
    if (previewId === t.id) setPreviewId(null)
    setNotice('Audio retiré de la médiathèque.')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Gestion de la médiathèque</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Ajoutez, modifiez, classez ou retirez les enseignements et prédications audio.
        </p>
      </div>

      <div className="card card-accent-top">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>
          {form.id ? 'Modifier un audio' : 'Ajouter un audio'}
        </h2>
        {notice && (
          <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
            <span>{notice}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="m-title">Titre</label>
              <input id="m-title" className="form-control" value={form.title} onChange={(e) => update('title', e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="m-theme">Thème</label>
              <input id="m-theme" className="form-control" value={form.theme} onChange={(e) => update('theme', e.target.value)} placeholder="Foi, Prière, Famille…" required />
            </div>
          </div>
          <div className="grid-3">
            <div className="form-group">
              <label className="form-label" htmlFor="m-speaker">Prédicateur</label>
              <input id="m-speaker" className="form-control" value={form.speaker} onChange={(e) => update('speaker', e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="m-date">Date</label>
              <input id="m-date" type="date" className="form-control" value={form.date} onChange={(e) => update('date', e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="m-duration">Durée</label>
              <input id="m-duration" className="form-control" value={form.duration} onChange={(e) => update('duration', e.target.value)} placeholder="45 min" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="m-summary">Description</label>
            <textarea id="m-summary" rows="3" className="form-control" value={form.summary} onChange={(e) => update('summary', e.target.value)} required />
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="m-url">Adresse du fichier audio</label>
              <input id="m-url" className="form-control" value={form.audioUrl} onChange={(e) => update('audioUrl', e.target.value)} placeholder="/audio/mon-fichier.mp3" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="m-file">… ou choisir un fichier (démo, non conservé)</label>
              <input id="m-file" type="file" accept="audio/*" className="form-control" onChange={handleFile} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary">
              {form.id ? 'Enregistrer les modifications' : 'Ajouter à la médiathèque'}
            </button>
            {form.id && (
              <button type="button" className="btn btn-outline" onClick={() => setForm(EMPTY_FORM)}>
                Annuler
              </button>
            )}
          </div>
        </form>
      </div>

      {previewTrack && <AudioPlayer track={previewTrack} autoPlay />}

      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Audios publiés ({teachings.length})</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Titre</th>
                <th>Thème</th>
                <th>Prédicateur</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((t) => (
                <tr key={t.id}>
                  <td>{formatDateFr(t.date)}</td>
                  <td><strong>{t.title}</strong></td>
                  <td><span className="badge badge-sky">{t.theme || t.series}</span></td>
                  <td>{t.speaker}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPreviewId(t.id)}>
                        Écouter
                      </button>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => startEdit(t)}>
                        Modifier
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(t)}>
                        Retirer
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
