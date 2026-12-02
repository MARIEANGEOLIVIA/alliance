import { useState } from 'react'
import { useApp } from '../../context/useApp'
import { formatDateFr } from '../../utils/formatters'

export function MemberTeachingsPage() {
  const { teachings } = useApp()
  const [activeId, setActiveId] = useState(teachings[0]?.id || null)

  const selected = teachings.find((t) => t.id === activeId) || teachings[0]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Enseignements mis à disposition</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Retrouvez les messages, notes d’étude et enseignements du pasteur pour votre édification personnelle.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {teachings.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveId(t.id)}
              className="card"
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: selected?.id === t.id ? 'var(--navy-900)' : 'var(--border)',
                backgroundColor: selected?.id === t.id ? 'var(--sky-50)' : 'var(--white)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <span className="badge badge-gold">{t.series}</span>
                <span className="badge badge-sky">{t.duration}</span>
              </div>
              <h2 style={{ fontSize: '1.08rem', marginBottom: '0.25rem' }}>{t.title}</h2>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {t.speaker} · {formatDateFr(t.date)}
              </div>
            </button>
          ))}
        </div>

        {selected && (
          <div className="card card-gold-top" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <span className="badge badge-navy" style={{ marginBottom: '0.5rem' }}>{selected.format}</span>
              <h2 style={{ fontSize: '1.35rem' }}>{selected.title}</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Série : {selected.series} · {selected.speaker} · {formatDateFr(selected.date)}
              </p>
            </div>

            <p style={{ color: 'var(--text-secondary)' }}>{selected.summary}</p>

            <div
              style={{
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--sky-50)',
                border: '1px solid var(--sky-200)',
              }}
            >
              <h3 style={{ fontSize: '1rem', marginBottom: '0.6rem' }}>Points clés de l’enseignement</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', paddingLeft: '1.1rem', listStyle: 'disc', color: 'var(--text-secondary)' }}>
                {selected.keyPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className="alert alert-info">
              <span>
                Lecteur audio / téléchargement PDF complet prêt à être relié au stockage média lors de la Phase 2 (backend).
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
