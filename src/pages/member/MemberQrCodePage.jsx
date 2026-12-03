import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { useApp } from '../../context/useApp'

/**
 * QR code personnel du membre (cahier des charges, sections 3 et 4).
 * Un responsable habilité le scanne à l'entrée d'une activité pour enregistrer la présence.
 * Contenu du QR code : « CARN-MEMBRE:<code membre> ».
 */
export function MemberQrCodePage() {
  const { currentMember } = useApp()
  const [qrDataUrl, setQrDataUrl] = useState('')
  const qrValue = currentMember ? `CARN-MEMBRE:${currentMember.memberCode}` : ''

  useEffect(() => {
    if (!qrValue) return
    let cancelled = false
    QRCode.toDataURL(qrValue, {
      width: 320,
      margin: 1,
      color: { dark: '#0B3B50', light: '#FFFFFF' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url)
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('')
      })
    return () => {
      cancelled = true
    }
  }, [qrValue])

  if (!currentMember) return null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>Mon QR code de présence</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Présentez ce QR code à l’entrée d’une activité : un responsable le scanne pour enregistrer votre présence.
        </p>
      </div>

      <div className="mx-auto w-full max-w-sm animate-fade-up rounded-3xl border border-turquoise-100 bg-white p-6 text-center shadow-lg shadow-petrole-900/5">
        <div className="mx-auto flex aspect-square w-full max-w-[260px] items-center justify-center rounded-2xl border-4 border-turquoise-500 bg-white p-3">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt={`QR code de présence de ${currentMember.fullName}`} className="h-full w-full" />
          ) : (
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-turquoise-200 border-t-turquoise-600" />
          )}
        </div>
        <p className="mt-4 text-base font-semibold text-petrole-900">{currentMember.fullName}</p>
        <p className="text-sm text-gris">Code membre : {currentMember.memberCode}</p>
        {qrDataUrl && (
          <a
            href={qrDataUrl}
            download={`QR-${currentMember.memberCode}.png`}
            className="btn btn-primary btn-sm"
            style={{ marginTop: '1rem' }}
          >
            Enregistrer l’image
          </a>
        )}
      </div>

      <div className="alert alert-info">
        <span>
          En cas de problème de téléphone ou de lecture, le responsable peut vous retrouver manuellement
          par votre nom ou votre code membre.
        </span>
      </div>
    </div>
  )
}
