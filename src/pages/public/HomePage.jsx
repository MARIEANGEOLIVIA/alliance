import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'
import { useApp } from '../../context/useApp'
import { formatDateFr, formatFcfa, isUpcomingEvent } from '../../utils/formatters'
import { BookCover } from '../../components/BookCover'
import { StatusBadge } from '../../components/StatusBadge'
import { ButtonLink } from '../../components/ui/Button'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import {
  ArrowRightIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from '../../components/Icons'

const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']

// Découpe une date « AAAA-MM-JJ » en jour et mois abrégé pour la pastille de date
function splitDate(dateString) {
  const [, month, day] = (dateString || '').split('-')
  return { day: day || '--', month: MONTHS_SHORT[Number(month) - 1] || '' }
}

export function HomePage() {
  const { events, books, teachings } = useApp()

  const upcomingEvents = events
    .filter((e) => isUpcomingEvent(e.date))
    .sort((a, b) => a.date.localeCompare(b.date))
  const upcomingPreview = upcomingEvents.slice(0, 3)
  const booksPreview = books.slice(0, 3)
  const latestTeachings = [...teachings].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

  return (
    <div className="bg-white">
      {/* ===== Vitrine & message de bienvenue ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-petrole-950 via-petrole-900 to-petrole-800 text-white">
        {/* Halos lumineux animés */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-turquoise-500/25 blur-3xl animate-float" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-turquoise-400/20 blur-3xl animate-float [animation-delay:-3s]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:py-24 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-turquoise-100 backdrop-blur-sm animate-fade-up">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rouge-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-rouge-500" />
              </span>
              {siteConfig.tagline}
            </span>

            <h1 className="mt-5 font-serif text-4xl leading-[1.1] font-bold text-white animate-fade-up [animation-delay:120ms] md:text-5xl lg:text-6xl">
              Centre d’Alliance de{' '}
              <span className="bg-gradient-to-r from-turquoise-300 to-turquoise-500 bg-clip-text text-transparent">
                Réveil des Nations
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-turquoise-100/90 animate-fade-up [animation-delay:240ms]">
              {siteConfig.pastor.shortWelcome}
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5 animate-fade-up [animation-delay:360ms]">
              <ButtonLink to="/programmes" variant="accent" arrow>
                Découvrir les programmes
              </ButtonLink>
              <ButtonLink to="/a-propos" variant="light">
                Notre église
              </ButtonLink>
              <ButtonLink to="/mon-compte" variant="light">
                Mon compte
              </ButtonLink>
            </div>

            <dl className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-6 animate-fade-up [animation-delay:480ms]">
              <div>
                <dt className="text-xs tracking-wide text-turquoise-300 uppercase">Programmes à venir</dt>
                <dd className="mt-1 font-serif text-3xl font-bold text-white">{upcomingEvents.length}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-turquoise-300 uppercase">Ouvrages en librairie</dt>
                <dd className="mt-1 font-serif text-3xl font-bold text-white">{books.length}</dd>
              </div>
            </dl>
          </div>

          {/* Carte du pasteur */}
          <div className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:300ms]">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-turquoise-500/40 to-turquoise-300/20 blur-xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 shadow-2xl animate-float">
              <img
                src={siteConfig.pastor.photo}
                alt={siteConfig.pastor.name}
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-petrole-950/70 px-4 py-3 backdrop-blur-md">
                <p className="text-sm font-semibold text-white">{siteConfig.pastor.name}</p>
                <p className="text-xs text-turquoise-300">{siteConfig.pastor.title}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Identité & valeurs ===== */}
      <section className="bg-doux py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
              <SectionHeading
                eyebrow="Notre identité"
                title="Une assemblée bâtie sur la Parole et la fraternité"
              />
              <p className="text-gris md:text-right">{siteConfig.about.vision}</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.about.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 90}>
                <article className="group h-full rounded-2xl border border-turquoise-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-turquoise-300 hover:shadow-xl hover:shadow-turquoise-500/10">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-turquoise-100 font-serif text-sm font-bold text-turquoise-600 transition-colors duration-300 group-hover:bg-turquoise-600 group-hover:text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-petrole-900">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gris">{value.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-8">
            <ButtonLink to="/a-propos" variant="outline" size="sm" arrow>
              Histoire, vision et biographie
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* ===== Prochains programmes ===== */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Vie de l’église"
                title="Prochains programmes"
                subtitle="Cultes, veillées de prière, séminaires et temps forts à venir au CARN."
              />
              <ButtonLink to="/programmes" variant="outline" size="sm" arrow>
                Tous les programmes
              </ButtonLink>
            </div>
          </Reveal>

          {upcomingPreview.length === 0 ? (
            <p className="mt-10 rounded-2xl border border-dashed border-turquoise-200 bg-turquoise-50 p-8 text-center text-sm text-gris">
              Aucun programme à venir pour le moment. Revenez bientôt !
            </p>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {upcomingPreview.map((evt, index) => {
                const { day, month } = splitDate(evt.date)
                return (
                  <Reveal key={evt.id} delay={index * 110}>
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-turquoise-300 hover:shadow-xl hover:shadow-petrole-900/10">
                      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-turquoise-500 to-rouge-500 transition-transform duration-500 group-hover:scale-x-100" />
                      <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-petrole-900 text-white transition-colors duration-300 group-hover:bg-turquoise-600">
                          <span className="font-serif text-xl leading-none font-bold">{day}</span>
                          <span className="mt-0.5 text-[0.65rem] tracking-wide uppercase">{month}</span>
                        </div>
                        <div className="min-w-0">
                          <span className="inline-block rounded-full bg-turquoise-100 px-2.5 py-0.5 text-[0.7rem] font-semibold text-turquoise-600">
                            {evt.category}
                          </span>
                          <h3 className="mt-1.5 text-base leading-snug font-semibold text-petrole-900">{evt.title}</h3>
                        </div>
                      </div>
                      <p className="mt-4 flex-1 text-sm leading-relaxed text-gris">{evt.description}</p>
                      <div className="mt-4 flex flex-col gap-1.5 border-t border-slate-100 pt-4 text-xs text-gris">
                        <span className="flex items-center gap-2">
                          <ClockIcon size={14} /> {evt.time}
                        </span>
                        <span className="flex items-center gap-2">
                          <MapPinIcon size={14} /> {evt.location}
                        </span>
                      </div>
                    </article>
                  </Reveal>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* ===== Derniers enseignements (médiathèque) ===== */}
      <section className="bg-petrole-900 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                light
                eyebrow="Médiathèque"
                title="Derniers enseignements"
                subtitle="Écoutez les prédications et enseignements récents du CARN."
              />
              <ButtonLink to="/mediatheque" variant="light" size="sm" arrow>
                Toute la médiathèque
              </ButtonLink>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {latestTeachings.map((t, index) => (
              <Reveal key={t.id} delay={index * 110}>
                <Link
                  to="/mediatheque"
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-turquoise-400/60 hover:bg-white/10"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-turquoise-500 text-petrole-950 transition-transform duration-300 group-hover:scale-110">
                      <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M4 2.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 4 2.5Z" />
                      </svg>
                    </span>
                    <span className="rounded-full bg-turquoise-500/15 px-2.5 py-0.5 text-[0.7rem] font-semibold text-turquoise-200">
                      {t.theme || t.series}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base leading-snug font-semibold text-white">{t.title}</h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-turquoise-100/80">{t.summary}</p>
                  <p className="mt-4 text-xs text-turquoise-200">
                    {t.speaker} · {formatDateFr(t.date)}
                    {t.duration ? ` · ${t.duration}` : ""}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Sélection de livres ===== */}
      <section className="bg-gradient-to-b from-turquoise-50 to-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Librairie du CARN"
                title="Sélection d’ouvrages"
                subtitle="Les enseignements écrits et ouvrages disponibles à la librairie de l’église."
              />
              <ButtonLink to="/librairie" variant="outline" size="sm" arrow>
                Toute la librairie
              </ButtonLink>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {booksPreview.map((book, index) => (
              <Reveal key={book.id} delay={index * 110}>
                <Link
                  to={`/librairie/${book.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200/70 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-petrole-900/10"
                >
                  <div className="overflow-hidden rounded-xl">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                      <BookCover book={book} compact />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-turquoise-700">{formatFcfa(book.priceFcfa)}</span>
                    <StatusBadge status={book.availability} />
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-petrole-900">{book.title}</h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-gris">{book.shortDescription}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-turquoise-600">
                    Voir la fiche & commander
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRightIcon size={13} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-petrole-900 px-6 py-10 md:px-12 md:py-12">
              <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-10 h-64 w-64 rounded-full bg-turquoise-500/25 blur-3xl animate-float" />
              <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
                <div>
                  <SectionHeading
                    light
                    eyebrow="Rester connecté"
                    title="Nous rendre visite ou nous écrire"
                    subtitle="Un renseignement, un entretien pastoral ou une information pratique ? Nous sommes à votre écoute."
                  />
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <ButtonLink to="/contact" variant="accent" arrow>
                      Nous contacter
                    </ButtonLink>
                    <ButtonLink to="/mon-compte" variant="light">
                      Espace membre
                    </ButtonLink>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { icon: <MapPinIcon size={16} />, text: siteConfig.contact.address },
                    { icon: <PhoneIcon size={16} />, text: siteConfig.contact.phones.join(' · ') },
                    { icon: <MailIcon size={16} />, text: siteConfig.contact.email },
                  ].map((item) => (
                    <div
                      key={item.text}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-turquoise-100 transition-colors duration-300 hover:bg-white/10"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-turquoise-500/20 text-turquoise-300">
                        {item.icon}
                      </span>
                      {item.text}
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {siteConfig.contact.socials.map((soc) => (
                      <span
                        key={soc.name}
                        className="rounded-full border border-white/15 px-3 py-1 text-xs text-turquoise-200 transition-colors duration-300 hover:border-turquoise-300 hover:text-white"
                      >
                        {soc.name} · {soc.handle}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
