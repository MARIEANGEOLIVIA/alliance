/** Titre de section de la page d'accueil : surtitre, titre et sous-titre. */
export function SectionHeading({ eyebrow, title, subtitle, light = false, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <span
        className={`mb-2 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase ${
          light ? 'text-turquoise-300' : 'text-turquoise-700'
        }`}
      >
        <span className="h-0.5 w-5 rounded-full bg-current" />
        {eyebrow}
      </span>
      <h2
        className={`font-serif text-3xl leading-tight font-bold md:text-4xl ${
          light ? 'text-white' : 'text-petrole-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base ${light ? 'text-turquoise-200' : 'text-gris'}`}>{subtitle}</p>
      )}
    </div>
  )
}
