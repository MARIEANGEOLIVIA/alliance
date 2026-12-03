const COVER_THEMES = {
  navy: 'linear-gradient(150deg, #0B3B50 0%, #1A5E7D 100%)',
  royal: 'linear-gradient(150deg, #114B66 0%, #0D9488 100%)',
  slate: 'linear-gradient(150deg, #0B3B50 0%, #14B8A6 100%)',
  deep: 'linear-gradient(150deg, #062433 0%, #114B66 100%)',
}

export function BookCover({ book, compact = false }) {
  const background = COVER_THEMES[book.theme] || COVER_THEMES.navy

  return (
    <div
      className="book-cover-box"
      style={{
        background,
        minHeight: compact ? '210px' : '270px',
      }}
    >
      <span className="book-cover-label">Éditions CARN</span>
      <h3 className="book-cover-title">{book.title}</h3>
      <span className="book-cover-author">{book.author}</span>
    </div>
  )
}
