import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

import { getEvent, getHome, getPage, getPost, getService, getSettings, siteUrl } from '@/lib/cms'
import { dateLong } from '@/lib/dates'

/**
 * Карточка для соцсетей 1200×630, которую сайт рисует сам из заголовка страницы:
 * белый фон, имя, крупный заголовок капсом и строка внизу — как в дизайне v4.
 * Используется, только если у страницы нет своей картинки и нет картинки по умолчанию.
 * Адрес повторяет адрес страницы: /og/svadba, /og/afisha/feykovaya-svadba-2-0, /og (главная).
 */
export const revalidate = 86400

const dir = join(process.cwd(), 'src/app/(frontend)/fonts/og')
const font = (f: string) => readFile(join(dir, f))
type Font = { name: string; data: Buffer; weight: 500 | 900; style: 'normal' }
let fonts: Promise<Font[]> | null = null
// Латиница (цифры, знаки) и кириллица — отдельными шрифтами с разными именами: так Satori берёт недостающие знаки из второго
const f = (name: string, file: string, weight: 500 | 900) =>
  font(file).then((data): Font => ({ name, data, weight, style: 'normal' }))
const loadFonts = () =>
  (fonts ??= Promise.all([
    f('Sans Lat', 'inter-tight-latin-900-normal.woff', 900),
    f('Sans Cyr', 'inter-tight-cyrillic-900-normal.woff', 900),
    f('Sans Lat', 'inter-tight-latin-500-normal.woff', 500),
    f('Sans Cyr', 'inter-tight-cyrillic-500-normal.woff', 500),
    f('Mono Lat', 'jetbrains-mono-latin-500-normal.woff', 500),
    f('Mono Cyr', 'jetbrains-mono-cyrillic-500-normal.woff', 500),
  ]))

const SANS = 'Sans Cyr, Sans Lat'
const MONO = 'Mono Cyr, Mono Lat'

type Card = { title: string; label?: string | null }

/** Заголовок страницы по её адресу. Нет страницы — нет карточки. */
async function resolve(parts: string[]): Promise<Card | null> {
  const s = await getSettings()
  const [a, b] = parts
  if (!a) {
    const home = await getHome()
    const hero = home.layout?.find((x) => x.blockType === 'heroVideo' && !x.hidden)
    return { title: (hero && 'title' in hero && hero.title) || s.siteName || 'Антон Лешко' }
  }
  if (parts.length === 1) {
    if (a === 'afisha') return { title: s.afisha?.title || 'Афиша' }
    if (a === 'blog') return { title: s.blog?.title || 'Блог' }
    if (a === 'privacy') return { title: s.privacyPage?.title || 'Политика' }
    const doc = (await getService(a)) || (await getPage(a))
    return doc ? { title: doc.title } : null
  }
  if (parts.length === 2 && a === 'afisha') {
    const e = await getEvent(b)
    return e ? { title: e.title, label: [dateLong(e.startsAt), e.venue].filter(Boolean).join(' · ') } : null
  }
  if (parts.length === 2 && a === 'blog') {
    const p = await getPost(b)
    return p ? { title: p.title, label: s.blog?.title || 'Блог' } : null
  }
  return null
}

const sizeFor = (t: string) => (t.length <= 14 ? 128 : t.length <= 24 ? 100 : t.length <= 40 ? 78 : t.length <= 70 ? 60 : 48)

export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const parts = ((await params).path ?? []).map((p) => decodeURIComponent(p))
  const [s, card] = await Promise.all([getSettings(), resolve(parts)])
  if (!card || s.ogAuto === false) return new Response('Not found', { status: 404 })

  const name = s.siteName || 'Антон Лешко'
  const accent = s.accent || '#2F3CFF'
  const host = new URL(siteUrl).host
  const title = card.title.toUpperCase()

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#FFFFFF',
          color: '#0A0A0A',
          padding: '64px 72px',
          fontFamily: SANS,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: MONO,
            fontSize: 24,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: accent }} />
            <span>{name}</span>
          </div>
          <span style={{ color: '#6B6B66' }}>{card.label || ''}</span>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: sizeFor(title),
            fontWeight: 900,
            lineHeight: 0.92,
            letterSpacing: '-0.035em',
            maxWidth: 1056,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #E6E6E1',
            paddingTop: 24,
            fontFamily: MONO,
            fontSize: 22,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#6B6B66',
          }}
        >
          <span>{s.ogTagline || ''}</span>
          <span>{host}</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await loadFonts() },
  )
}
