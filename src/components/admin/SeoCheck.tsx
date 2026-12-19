import type { Payload, ServerProps } from 'payload'
import { isSimple } from '@/lib/simple-mode'

/**
 * Карточка «Проверка SEO» на стартовой панели: что поправить, чтобы страницы нормально выглядели в Яндексе.
 * Считает заголовки и описания так же, как сайт (src/lib/seo.ts): своё из вкладки SEO или запасное.
 */

type Issue = { level: 'error' | 'tip'; text: string; href?: string }
type Row = {
  label: string
  href: string
  title: string
  description: string
  ownTitle: boolean
  ownDescription: boolean
  noindex: boolean
}
type Meta = { title?: string | null; description?: string | null; noindex?: boolean | null } | null | undefined

const TITLE_MAX = 70
const DESC_MIN = 70
const DESC_MAX = 160

async function collectRows(payload: Payload, admin: string): Promise<{ rows: Row[]; settings: Record<string, unknown> }> {
  const s = await payload.findGlobal({ slug: 'settings', depth: 0 })
  const suffix = s.titleSuffix || s.siteName || 'Антон Лешко'
  const row = (label: string, href: string, meta: Meta, title?: string | null, excerpt?: string | null): Row => ({
    label,
    href,
    title: meta?.title || (title ? `${title} | ${suffix}` : s.defaultTitle || s.siteName || ''),
    description: meta?.description || excerpt || s.defaultDescription || '',
    ownTitle: Boolean(meta?.title),
    ownDescription: Boolean(meta?.description || excerpt),
    noindex: Boolean(meta?.noindex),
  })
  const published = { _status: { equals: 'published' } } as const
  const [home, services, pages, events, posts] = await Promise.all([
    payload.findGlobal({ slug: 'home', depth: 0 }),
    payload.find({ collection: 'services', where: published, depth: 0, limit: 100 }),
    payload.find({ collection: 'pages', where: published, depth: 0, limit: 100 }),
    payload.find({ collection: 'events', where: published, depth: 0, limit: 100 }),
    payload.find({ collection: 'posts', where: published, depth: 0, limit: 100 }),
  ])
  const c = (slug: string, id: number) => `${admin}/collections/${slug}/${id}`
  return {
    settings: s as unknown as Record<string, unknown>,
    rows: [
      row('Главная', `${admin}/globals/home`, home.meta),
      row('Раздел «Афиша»', `${admin}/globals/settings`, { title: s.afisha?.metaTitle, description: s.afisha?.metaDescription }, s.afisha?.title || 'Афиша', s.afisha?.intro),
      row('Раздел «Блог»', `${admin}/globals/settings`, { title: s.blog?.metaTitle, description: s.blog?.metaDescription }, s.blog?.title || 'Блог', s.blog?.intro),
      ...services.docs.map((d) => row(`Услуга «${d.title}»`, c('services', d.id), d.meta, d.title, d.excerpt)),
      ...pages.docs.map((d) => row(`Страница «${d.title}»`, c('pages', d.id), d.meta, d.title)),
      ...events.docs.map((d) => row(`Событие «${d.title}»`, c('events', d.id), d.meta, d.title, d.excerpt)),
      ...posts.docs.map((d) => row(`Статья «${d.title}»`, c('posts', d.id), d.meta, d.title, d.excerpt)),
    ],
  }
}

function audit(rows: Row[], s: Record<string, unknown>, admin: string): Issue[] {
  const settingsHref = `${admin}/globals/settings`
  const out: Issue[] = []
  if (s.allowIndexing === false)
    out.push({ level: 'error', text: 'Сайт закрыт от поисковиков (Аналитика → «Разрешить индексировать»)', href: settingsHref })
  if (!s.yandexVerification) out.push({ level: 'tip', text: 'Не подтверждён Яндекс Вебмастер (Аналитика)', href: settingsHref })
  if (!s.metrikaId) out.push({ level: 'tip', text: 'Не указан счётчик Яндекс Метрики (Аналитика)', href: settingsHref })
  if (!s.ogImage && s.ogAuto === false)
    out.push({ level: 'tip', text: 'Нет картинки для соцсетей: ссылки будут без превью (Сайт и SEO)', href: settingsHref })

  const indexed = rows.filter((r) => !r.noindex)
  const dup = (key: 'title' | 'description') => {
    const seen = new Map<string, Row[]>()
    for (const r of indexed) if (r[key]) seen.set(r[key], [...(seen.get(r[key]) ?? []), r])
    return [...seen.values()].filter((g) => g.length > 1)
  }
  for (const g of dup('title'))
    out.push({ level: 'error', text: `Одинаковый заголовок: ${g.map((r) => r.label).join(', ')}`, href: g[0].href })
  for (const g of dup('description'))
    out.push({ level: 'error', text: `Одинаковое описание: ${g.map((r) => r.label).join(', ')}`, href: g[0].href })

  for (const r of indexed) {
    if (!r.description) out.push({ level: 'error', text: `${r.label}: нет описания для поиска`, href: r.href })
    else if (!r.ownDescription) out.push({ level: 'tip', text: `${r.label}: описание общее, напишите своё`, href: r.href })
    else if (r.description.length > DESC_MAX)
      out.push({ level: 'tip', text: `${r.label}: описание длиннее ${DESC_MAX} символов — Яндекс обрежет`, href: r.href })
    else if (r.description.length < DESC_MIN)
      out.push({ level: 'tip', text: `${r.label}: описание короче ${DESC_MIN} символов`, href: r.href })
    if (r.title.length > TITLE_MAX)
      out.push({ level: 'tip', text: `${r.label}: заголовок длиннее ${TITLE_MAX} символов`, href: r.href })
  }
  return out
}

const card: React.CSSProperties = {
  border: '1px solid var(--theme-elevation-150)',
  borderRadius: 8,
  padding: '20px 22px',
  background: 'var(--theme-elevation-0)',
  marginBottom: 32,
}
const mono: React.CSSProperties = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 11,
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  color: 'var(--theme-elevation-500)',
}

export async function SeoCheck({ payload, user }: ServerProps) {
  // В «Простом режиме» проверка SEO не показывается: это работа администратора
  if (isSimple(user)) return null
  const admin = payload.config.routes.admin
  const { rows, settings } = await collectRows(payload, admin)
  const issues = audit(rows, settings, admin)
  const errors = issues.filter((i) => i.level === 'error').length
  const hidden = rows.filter((r) => r.noindex)
  const shown = issues.slice(0, 12)

  return (
    <section style={card}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
        <span style={mono}>Проверка SEO · {rows.length - hidden.length} страниц в поиске</span>
        <span style={{ display: 'flex', gap: 16, fontSize: 13 }}>
          <a href="/sitemap.xml" target="_blank" rel="noreferrer">
            sitemap.xml ↗
          </a>
          <a href="/robots.txt" target="_blank" rel="noreferrer">
            robots.txt ↗
          </a>
          <a href={`${admin}/collections/redirects`}>Редиректы →</a>
        </span>
      </div>
      <p style={{ margin: '10px 0 0', fontSize: 15 }}>
        {issues.length === 0
          ? 'Всё в порядке: у каждой страницы свой заголовок и описание.'
          : errors
            ? `Нужно поправить: ${errors}. Советов: ${issues.length - errors}.`
            : `Ошибок нет. Советов: ${issues.length}.`}
      </p>
      {shown.length > 0 && (
        <ul style={{ listStyle: 'none', margin: '12px 0 0', padding: 0 }}>
          {shown.map((i, n) => (
            <li
              key={n}
              style={{ borderTop: '1px solid var(--theme-elevation-100)', padding: '7px 0', display: 'flex', gap: 10, fontSize: 13 }}
            >
              <span style={{ color: i.level === 'error' ? '#C62828' : 'var(--theme-elevation-500)', flex: 'none' }}>
                {i.level === 'error' ? '●' : '○'}
              </span>
              {i.href ? (
                <a href={i.href} style={{ textDecoration: 'none' }}>
                  {i.text}
                </a>
              ) : (
                <span>{i.text}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {issues.length > shown.length && (
        <p style={{ ...mono, margin: '8px 0 0' }}>и ещё {issues.length - shown.length}</p>
      )}
      {hidden.length > 0 && (
        <p style={{ margin: '12px 0 0', fontSize: 13, color: 'var(--theme-elevation-500)' }}>
          Скрыты от поисковиков: {hidden.map((r) => r.label).join(', ')}.
        </p>
      )}
    </section>
  )
}
