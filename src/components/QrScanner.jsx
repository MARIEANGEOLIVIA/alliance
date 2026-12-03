import { useEffect, useRef, useState } from 'react'

/**
 * Lecteur de QR code par la caméra (API BarcodeDetector du navigateur).
 * Disponible sur Chrome / Edge / Android ; sinon, utiliser la saisie du code
 * ou la recherche manuelle prévues à côté.
 * `onDetect(value)` est appelé à chaque QR code lu (au plus une fois toutes les 2,5 s
 * pour une même valeur, afin d'éviter les doubles lectures involontaires).
 */
export function QrScanner({ onDetect }) {
  const videoRef = useRef(null)
  const lastRef = useRef({ value: '', at: 0 })
  const onDetectRef = useRef(onDetect)
  const [active, setActive] = useState(false)
  const [error, setError] = useState('')
  const supported = typeof window !== 'undefined' && 'BarcodeDetector' in window

  useEffect(() => {
    onDetectRef.current = onDetect
  }, [onDetect])

  useEffect(() => {
    if (!active) return undefined
    let stream = null
    let timer = null
    let stopped = false

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        })
        if (stopped) return
        const video = videoRef.current
        video.srcObject = stream
        await video.play()
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] })
        timer = setInterval(async () => {
          try {
            const codes = await detector.detect(video)
            const value = codes[0]?.rawValue
            if (!value) return
            const now = Date.now()
            if (value === lastRef.current.value && now - lastRef.current.at < 2500) return
            lastRef.current = { value, at: now }
            onDetectRef.current(value)
          } catch {
            // Image non exploitable : on réessaie au prochain passage
          }
        }, 400)
      } catch {
        setError('Caméra inaccessible. Autorisez la caméra ou utilisez la saisie manuelle.')
        setActive(false)
      }
    }

    start()
    return () => {
      stopped = true
      if (timer) clearInterval(timer)
      if (stream) stream.getTracks().forEach((t) => t.stop())
    }
  }, [active])

  if (!supported) {
    return (
      <div className="alert alert-warning">
        <span>
          Ce navigateur ne permet pas la lecture de QR code par la caméra. Utilisez Chrome ou Edge,
          un lecteur de QR code externe (qui saisit le code dans le champ ci-dessous) ou la recherche manuelle.
        </span>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {active && (
        <div className="relative overflow-hidden rounded-2xl bg-petrole-950">
          <video ref={videoRef} className="aspect-video w-full object-cover" muted playsInline />
          <div className="pointer-events-none absolute inset-8 rounded-2xl border-2 border-turquoise-400/80" />
          <div className="pointer-events-none absolute inset-x-8 top-1/2 h-0.5 animate-pulse bg-rouge-500/80" />
        </div>
      )}
      <div>
        <button
          type="button"
          className={`btn btn-sm ${active ? 'btn-outline' : 'btn-primary'}`}
          onClick={() => {
            setError('')
            setActive((v) => !v)
          }}
        >
          {active ? 'Arrêter la caméra' : 'Scanner avec la caméra'}
        </button>
      </div>
      {error && <p className="text-sm text-rouge-600">{error}</p>}
    </div>
  )
}
