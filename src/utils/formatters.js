export function formatFcfa(amount) {
  const num = Number(amount) || 0
  return `${new Intl.NumberFormat('fr-FR').format(num)} FCFA`
}

export function formatDateFr(dateString) {
  if (!dateString) return '—'
  const date = new Date(`${dateString}T00:00:00`)
  if (Number.isNaN(date.getTime())) return dateString
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function isUpcomingEvent(dateString) {
  if (!dateString) return false
  const todayStr = new Date().toISOString().slice(0, 10)
  return dateString >= todayStr
}
