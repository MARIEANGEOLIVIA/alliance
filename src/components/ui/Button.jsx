import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../Icons'

const BASE =
  'group relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full font-semibold ' +
  'transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise-500'

const SIZES = {
  sm: 'px-3.5 py-1.5 text-xs',
  md: 'px-4.5 py-2 text-sm',
}

const VARIANTS = {
  accent:
    'bg-rouge-500 text-white shadow-md shadow-rouge-500/25 hover:bg-rouge-600 hover:shadow-lg hover:shadow-rouge-500/35',
  primary:
    'bg-turquoise-600 text-white shadow-md shadow-turquoise-600/25 hover:bg-turquoise-700 hover:shadow-lg',
  outline:
    'border border-petrole-900/15 bg-white text-petrole-900 hover:border-turquoise-500 hover:text-turquoise-600 hover:shadow-md',
  light:
    'border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20',
  soft: 'bg-turquoise-100 text-petrole-900 hover:bg-turquoise-200',
}

/**
 * Lien stylé en bouton (Tailwind), taille réduite, avec animations :
 * léger soulèvement au survol, flèche qui glisse, reflet sur la variante « accent ».
 */
export function ButtonLink({
  to,
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  className = '',
}) {
  return (
    <Link to={to} className={`${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${className}`}>
      {variant === 'accent' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-white/25 animate-shine"
        />
      )}
      <span className="relative">{children}</span>
      {arrow && (
        <span className="relative transition-transform duration-300 group-hover:translate-x-1">
          <ArrowRightIcon size={14} />
        </span>
      )}
    </Link>
  )
}
