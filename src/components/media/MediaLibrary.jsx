import { useMemo, useState } from 'react'
import { formatDateFr } from '../../utils/formatters'
import { AudioPlayer } from './AudioPlayer'

/**
 * Médiathèque : liste des enseignements audio, classés par thème,
 * prédicateur ou date, avec un lecteur audio (cahier des charges, sections 2 et 5).
 * Utilisée sur la page publique /mediatheque et dans l'espace membre.
 */
export function MediaLibrary({ teachings }) {
  const [theme, setTheme] = useState('Tous')
  const [speaker, setSpeaker] = useState('Tous')
  const [sort, setSort] = useState('recent')
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(null)
  const [autoPlay, setAutoPlay] = useState(false)

  const themes = useMemo(
    () => ['Tous', ...new Set(teachings.map((t) => t.theme || t.series).filter(Boolean))],
    [teachings],
  )
  const speakers = useMemo(
    () => ['Tous', ...new Set(teachings.map((t) => t.speaker).filter(Boolean))],
    [teachings],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return teachings
      .filter((t) => theme === 'Tous' || (t.theme || t.series) === theme)
      .filter((t) => speaker === 'Tous' || t.speaker === speaker)
      .filter(
        (t) =>
          !q ||
          t.title.toLowerCase().includes(q) ||
          (t.summary || '').toLowerCase().includes(q),
      )
      .sort((a, b) =>
        sort === 'recent' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
      )
  }, [teachings, theme, speaker, sort, query])

  const selected = filtered.find((t) => t.id === activeId) || filtered[0] || null

  function selectTrack(id) {
    setActiveId(id)
    setAutoPlay(true)
  }

  const selectClass =
    'w-full rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-petrole-900 transition focus:border-turquoise-500 focus:outline-none focus:ring-2 focus:ring-turquoise-500/20'

  return (
    <div className="flex flex-col gap-6">
      {/* Filtres */}
      <div className="grid gap-3 rounded-2xl border border-turquoise-100 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col gap-1 text-xs font-semibold text-gris">
          Rechercher
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Titre, sujet…"
            className={selectClass}
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold text-gris">
          Thème
          <select value={theme} onChange={(e) => setTheme(e.target.value)} className={selectClass}>
            {themes.map((t) => (
              <option key={t} value={t}>{t === 'Tous' ? 'Tous les thèmes' : t}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold text-gris">
          Prédicateur
          <select value={speaker} onChange={(e) => setSpeaker(e.target.value)} className={selectClass}>
            {speakers.map((s) => (
              <option key={s} value={s}>{s === 'Tous' ? 'Tous les prédicateurs' : s}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold text-gris">
          Date
          <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
            <option value="recent">Plus récents d’abord</option>
            <option value="ancien">Plus anciens d’abord</option>
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-turquoise-200 bg-turquoise-50 p-8 text-center text-sm text-gris">
          Aucun enseignement ne correspond à votre recherche.
        </p>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Liste des audios */}
          <ul className="flex flex-col gap-2.5">
            {filtered.map((t) => {
              const isActive = selected?.id === t.id
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => selectTrack(t.id)}
                    className={`group flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] ${
                      isActive
                        ? 'border-turquoise-500 bg-turquoise-50 shadow-sm'
                        : 'border-slate-200/70 bg-white hover:border-turquoise-300'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isActive
                          ? 'bg-turquoise-600 text-white'
                          : 'bg-turquoise-100 text-turquoise-700 group-hover:bg-turquoise-600 group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M4 2.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 4 2.5Z" />
                      </svg>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-petrole-900">{t.title}</span>
                      <span className="block truncate text-xs text-gris">
                        {t.speaker} · {formatDateFr(t.date)}
                      </span>
                    </span>
                    <span className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                      <span className="rounded-full bg-turquoise-100 px-2 py-0.5 text-[0.68rem] font-semibold text-turquoise-700">
                        {t.theme || t.series}
                      </span>
                      {t.duration && <span className="text-[0.68rem] text-gris">{t.duration}</span>}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Détail + lecteur */}
          {selected && (
            <div key={selected.id} className="flex flex-col gap-4 rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm animate-fade-up lg:sticky lg:top-24">
              <div>
                <span className="rounded-full bg-turquoise-100 px-2.5 py-0.5 text-xs font-semibold text-turquoise-700">
                  {selected.theme || selected.series}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-petrole-900">{selected.title}</h2>
                <p className="mt-1 text-sm text-gris">
                  {selected.speaker} · {formatDateFr(selected.date)}
                  {selected.duration ? ` · ${selected.duration}` : ''}
                </p>
              </div>

              <AudioPlayer track={selected} autoPlay={autoPlay} />

              {selected.summary && <p className="text-sm leading-relaxed text-gris">{selected.summary}</p>}

              {selected.keyPoints?.length > 0 && (
                <div className="rounded-xl border border-turquoise-100 bg-turquoise-50 p-4">
                  <h3 className="text-sm font-semibold text-petrole-900">Points clés</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gris">
                    {selected.keyPoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
