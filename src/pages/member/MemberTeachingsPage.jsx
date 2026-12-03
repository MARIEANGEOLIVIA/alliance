import { useApp } from '../../context/useApp'
import { MediaLibrary } from '../../components/media/MediaLibrary'

export function MemberTeachingsPage() {
  const { teachings } = useApp()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Médiathèque</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Écoutez les enseignements et prédications audio pour votre édification personnelle.
        </p>
      </div>

      <MediaLibrary teachings={teachings} />
    </div>
  )
}
