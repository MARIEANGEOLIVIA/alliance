export function StatusBadge({ status }) {
  const normalized = (status || '').toLowerCase()

  let variant = 'badge-sky'
  if (
    ['disponible', 'actif', 'confirmée', 'livrée', 'présent'].includes(normalized)
  ) {
    variant = 'badge-success'
  } else if (
    ['stock limité', 'en attente', 'excusé'].includes(normalized)
  ) {
    variant = 'badge-warning'
  } else if (
    ['épuisé', 'suspendu', 'désactivé', 'annulée', 'absent'].includes(normalized)
  ) {
    variant = 'badge-danger'
  }

  return <span className={`badge ${variant}`}>{status}</span>
}
