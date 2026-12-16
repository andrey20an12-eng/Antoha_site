import type { CSSProperties } from 'react'

/** Акценты v4 из «Настройки сайта → Оформление» и их пара для чёрной кнопки (пульсирующая точка) */
const accents: Record<string, { onInk: string }> = {
  '#2F3CFF': { onInk: '#8C95FF' },
  '#E8411C': { onInk: '#E8411C' },
  '#0A0A0A': { onInk: '#FFFFFF' },
}

export const DEFAULT_ACCENT = '#2F3CFF'

export const accentVars = (accent?: string | null): CSSProperties => {
  const a = accent && accents[accent] ? accent : DEFAULT_ACCENT
  return { '--accent': a, '--accent-on-ink': accents[a].onInk } as CSSProperties
}
