const COVER_THEMES = {
  navy: 'linear-gradient(150deg, #0F2744 0%, #1F487A 100%)',
  royal: 'linear-gradient(150deg, #16365E 0%, #2B6AA6 100%)',
  slate: 'linear-gradient(150deg, #10253F 0%, #3B82C4 100%)',
  deep: 'linear-gradient(150deg, #071426 0%, #16365E 100%)',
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
