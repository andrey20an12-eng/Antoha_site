import type { Metadata } from 'next'

import { asMedia } from '@/components/MediaImg'

import { getSettings } from './cms'

/** Вкладка SEO у страницы, услуги, события, статьи и главной (плагин SEO + «Скрыть от поисковиков») */
export type SeoMeta =
  | { title?: string | null; description?: string | null; image?: unknown; noindex?: boolean | null }
  | null
  | undefined

type Input = {
  /** адрес страницы от корня сайта: «/», «/svadba», «/afisha/feykovaya-svadba-2-0» */
  path: string
  meta?: SeoMeta
  /** название страницы: если SEO-заголовка нет, к нему добавится хвост из настроек */
  title?: string | null
  /** описание, если в SEO пусто (обычно «Коротко» у документа) */
  description?: string | null
  /** картинка, если в SEO пусто (обычно обложка) */
  image?: unknown
  type?: 'website' | 'article'
  noindex?: boolean
  publishedTime?: string | null
}

export const siteSuffix = (s: { siteName?: string | null; titleSuffix?: string | null }) =>
  s.titleSuffix || s.siteName || 'Антон Лешко'

/** Полный заголовок страницы — тот же, что увидит Яндекс (нужен для разметки и карточки соцсетей) */
export async function fullTitle(meta: SeoMeta, title?: string | null) {
  const s = await getSettings()
  return meta?.title || (title ? `${title} | ${siteSuffix(s)}` : s.defaultTitle || s.siteName || 'Антон Лешко')
}

/** Адрес картинки-карточки, которую сайт рисует сам из заголовка (src/app/(frontend)/og) */
export const ogPath = (path: string) => `/og${path === '/' ? '' : path}`

/**
 * Метаданные страницы: title, description, canonical, Open Graph, robots.
 * Порядок: вкладка SEO документа → его название и «Коротко» → «Настройки сайта → Сайт и SEO».
 * Картинка: SEO → обложка → картинка по умолчанию → карточка из заголовка (если включена).
 */
export async function buildMetadata(o: Input): Promise<Metadata> {
  const s = await getSettings()
  const meta = o.meta ?? {}
  const titleText = await fullTitle(meta, o.title)
  const description = meta.description || o.description || s.defaultDescription || undefined

  const media = asMedia(meta.image) || asMedia(o.image) || asMedia(s.ogImage)
  const images = media?.url
    ? [{ url: media.url, width: media.width ?? undefined, height: media.height ?? undefined, alt: media.alt || titleText }]
    : s.ogAuto !== false
      ? [{ url: ogPath(o.path), width: 1200, height: 630, alt: titleText }]
      : undefined

  const closed = s.allowIndexing === false
  const hide = closed || o.noindex || Boolean(meta.noindex)

  return {
    // Свой SEO-заголовок идёт как есть; иначе к названию добавится хвост из шаблона в layout
    title: meta.title ? { absolute: meta.title } : o.title ? o.title : { absolute: titleText },
    description,
    alternates: { canonical: o.path },
    robots: hide ? { index: false, follow: !closed } : undefined,
    openGraph: {
      type: o.type ?? 'website',
      locale: 'ru_RU',
      siteName: s.siteName || 'Антон Лешко',
      url: o.path,
      title: titleText,
      description,
      images,
      ...(o.type === 'article' && o.publishedTime ? { publishedTime: o.publishedTime } : {}),
    },
    twitter: { card: images ? 'summary_large_image' : 'summary', title: titleText, description, images },
  }
}
