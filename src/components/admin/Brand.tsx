/** Логотип и иконка админки вместо стандартных Payload */
export function AdminLogo() {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: 'Georgia, serif', fontSize: 34, lineHeight: 1.1 }}>Антон Лешко</div>
      <div style={{ opacity: 0.6, marginTop: 6 }}>Управление сайтом</div>
    </div>
  )
}

export function AdminIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-label="Антон Лешко">
      <path d="M3 24V12a10 10 0 0 1 20 0v12z" fill="#c8456b" />
      <circle cx="13" cy="11" r="3.5" fill="#ffe7a8" />
    </svg>
  )
}
