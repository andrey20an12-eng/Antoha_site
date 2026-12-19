import type { MetadataRoute } from 'next'

import { asMedia } from '@/components/MediaImg'
import { getHome, getPages, getPastEvents, getPosts, getServices, getSettings, getUpcomingEvents, siteUrl } from '@/lib/cms'
import type { SeoMeta } from '@/lib/seo'

export const revalidate = 3600

type Doc = { slug?: string | null; updatedAt: string; meta?: SeoMeta; cover?: unknown }

const img = (...m: unknown[]) =>
  m
    .map((x) => asMedia(x)?.url)
    .filter((u): u is string => Boolean(u))
    .map((u) => (u.startsWith('http') ? u : `${siteUrl}${u}`))

/**
 * Карта сайта для Яндекса и Google. Сюда попадают только опубликованные страницы
 * без галочки «Скрыть страницу от поисковиков». Если индексация закрыта в настройках — карта пустая.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [s, home, services, pages, upcoming, past, posts] = await Promise.all([
    getSettings(),
    getHome(),
    getServices(),
    getPages(),
    getUpcomingEvents(100),
    getPastEvents(),
    getPosts(),
  ])
  if (s.allowIndexing === false) return []

  const open = <T extends Doc>(list: T[]) => list.filter((d) => d.slug && !d.meta?.noindex)
  const latest = (list: Doc[]) =>
    list.reduce((m, d) => (new Date(d.updatedAt) > m ? new Date(d.updatedAt) : m), new Date(0))
  const events = [...upcoming, ...past]

  return [
    {
      url: `${siteUrl}/`,
      lastModified: home.updatedAt ? new Date(home.updatedAt) : undefined,
      changeFrequency: 'weekly',
      priority: 1,
      images: img(home.meta?.image, s.ogImage),
    },
    ...open(services).map((d) => ({
      url: `${siteUrl}/${d.slug}`,
      lastModified: new Date(d.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      images: img(d.meta?.image, d.cover, d.hoverImage),
    })),
    ...open(pages).map((d) => ({
      url: `${siteUrl}/${d.slug}`,
      lastModified: new Date(d.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      images: img(d.meta?.image),
    })),
    { url: `${siteUrl}/afisha`, lastModified: events.length ? latest(events) : undefined, changeFrequency: 'weekly', priority: 0.6 },
    ...open(events).map((d) => ({
      url: `${siteUrl}/afisha/${d.slug}`,
      lastModified: new Date(d.updatedAt),
      // Будущие события важнее архива
      priority: new Date(d.startsAt) > new Date() ? 0.7 : 0.4,
      images: img(d.meta?.image, d.cover),
    })),
    { url: `${siteUrl}/blog`, lastModified: posts.length ? latest(posts) : undefined, changeFrequency: 'weekly', priority: 0.5 },
    ...open(posts).map((d) => ({
      url: `${siteUrl}/blog/${d.slug}`,
      lastModified: new Date(d.updatedAt),
      priority: 0.5,
      images: img(d.meta?.image, d.cover),
    })),
    ...(s.privacyPolicy ? [{ url: `${siteUrl}/privacy`, priority: 0.1 }] : []),
  ]
}
