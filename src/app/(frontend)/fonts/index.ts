import localFont from 'next/font/local'

/**
 * Шрифты v4: Inter Tight (заголовки 800–900, текст 400–600) и JetBrains Mono (подписи).
 * Файлы лежат в репозитории (лицензия OFL рядом) — ни при сборке, ни на сайте нет запросов к Google.
 *
 * Кириллица и латиница — отдельные файлы. next/font/local не умеет unicode-range,
 * поэтому каждое начертание собрано из двух семейств: браузер берёт кириллические буквы из первого,
 * остальное (латиница, цифры, знаки) — из второго. Оба грузятся заранее (preload).
 */
const interCyr = localFont({
  src: './inter-tight-cyrillic-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-sans-cyr',
  display: 'swap',
  fallback: [],
})

const interLat = localFont({
  src: './inter-tight-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-sans-lat',
  display: 'swap',
  fallback: ['system-ui', 'Arial'],
})

const monoCyr = localFont({
  src: './jetbrains-mono-cyrillic-wght-normal.woff2',
  weight: '100 800',
  variable: '--font-mono-cyr',
  display: 'swap',
  fallback: [],
})

const monoLat = localFont({
  src: './jetbrains-mono-latin-wght-normal.woff2',
  weight: '100 800',
  variable: '--font-mono-lat',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
})

export const fontVars = [interCyr, interLat, monoCyr, monoLat].map((f) => f.variable).join(' ')
