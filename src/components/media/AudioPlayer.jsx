import { useEffect, useRef, useState } from 'react'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

/**
 * Lecteur audio de la médiathèque : lancer, mettre en pause, reprendre,
 * avancer/reculer de 15 s et se déplacer dans la piste (cahier des charges, section 5).
 * La position d'écoute est conservée tant que la même piste reste sélectionnée.
 */
export function AudioPlayer({ track, autoPlay = false }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState('')

  // Nouvelle piste : on lance la lecture si demandé
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !track?.audioUrl) return
    if (autoPlay) {
      audio.play().catch(() => {
        // Lecture automatique bloquée par le navigateur : l'utilisateur cliquera sur Lecture
      })
    }
  }, [track?.id, track?.audioUrl, autoPlay])

  if (!track) return null

  if (!track.audioUrl) {
    return (
      <div className="rounded-2xl border border-dashed border-turquoise-200 bg-turquoise-50 p-4 text-sm text-gris">
        Fichier audio à fournir par l’église pour cet enseignement.
      </div>
    )
  }

  function togglePlay() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play().catch(() => setError('Lecture impossible pour ce fichier.'))
    } else {
      audio.pause()
    }
  }

  function skip(delta) {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = Math.min(Math.max(0, audio.currentTime + delta), audio.duration || 0)
  }

  function seek(e) {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = Number(e.target.value)
  }

  const progress = duration > 0 ? (current / duration) * 100 : 0

  return (
    <div className="rounded-2xl bg-petrole-900 p-4 text-white shadow-lg shadow-petrole-900/20">
      <audio
        key={track.id}
        ref={audioRef}
        src={track.audioUrl}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration)
          setCurrent(0)
          setPlaying(!e.currentTarget.paused)
          setError('')
        }}
        onError={() => setError('Fichier audio introuvable ou illisible.')}
      />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => skip(-15)}
          className="rounded-full px-2 py-1 text-xs text-turquoise-200 transition hover:bg-white/10 active:scale-95"
          aria-label="Reculer de 15 secondes"
        >
          −15 s
        </button>

        <button
          type="button"
          onClick={togglePlay}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-turquoise-500 text-petrole-950 shadow-md transition hover:scale-105 hover:bg-turquoise-400 active:scale-95"
          aria-label={playing ? 'Mettre en pause' : current > 0 ? 'Reprendre la lecture' : 'Lancer la lecture'}
        >
          {playing ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <rect x="3" y="2" width="3.5" height="12" rx="1" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M4 2.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 4 2.5Z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => skip(15)}
          className="rounded-full px-2 py-1 text-xs text-turquoise-200 transition hover:bg-white/10 active:scale-95"
          aria-label="Avancer de 15 secondes"
        >
          +15 s
        </button>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{track.title}</p>
          <p className="truncate text-xs text-turquoise-200">
            {track.speaker}
            {playing && (
              <span className="ml-2 inline-flex items-end gap-0.5 align-middle" aria-hidden="true">
                <span className="h-2 w-0.5 animate-pulse rounded bg-turquoise-300" />
                <span className="h-3 w-0.5 animate-pulse rounded bg-turquoise-300 [animation-delay:150ms]" />
                <span className="h-1.5 w-0.5 animate-pulse rounded bg-turquoise-300 [animation-delay:300ms]" />
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3 text-[0.7rem] text-turquoise-200 tabular-nums">
        <span>{formatTime(current)}</span>
        <input
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={current}
          onChange={seek}
          aria-label="Position dans l’audio"
          className="h-1 flex-1 cursor-pointer appearance-none rounded-full accent-turquoise-400"
          style={{
            background: `linear-gradient(to right, #2dd4bf ${progress}%, rgba(255,255,255,0.2) ${progress}%)`,
          }}
        />
        <span>{formatTime(duration)}</span>
      </div>

      {error && <p className="mt-2 text-xs text-rouge-400">{error}</p>}
    </div>
  )
}
