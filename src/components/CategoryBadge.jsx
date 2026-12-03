/**
 * Pastille indiquant le type d'une annonce / notification.
 * Les annonces urgentes et les changements d'horaire ou de lieu ressortent en rouge vif.
 */
export function CategoryBadge({ category }) {
  if (!category) return null
  const important = category === 'Annonce urgente' || category.startsWith('Changement')
  return <span className={`badge ${important ? 'badge-accent' : 'badge-navy'}`}>{category}</span>
}

