import { useApp } from '../../context/useApp'
import { MediaLibrary } from '../../components/media/MediaLibrary'

export function MediathequePage() {
  const { teachings } = useApp()

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--turquoise-300)' }}>
            Enseignements & prédications
          </span>
          <h1>Médiathèque</h1>
          <p>
            Écoutez les enseignements et prédications du CARN, classés par thème, prédicateur ou date.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MediaLibrary teachings={teachings} />
          <p className="mt-6 text-xs text-gris">
            Démonstration : les audios utilisent un son d’essai. Les fichiers autorisés à la diffusion seront
            fournis par l’église. Le téléchargement pour écoute hors connexion reste à confirmer.
          </p>
        </div>
      </section>
    </>
  )
}
