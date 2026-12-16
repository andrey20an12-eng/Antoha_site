import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload, type Payload } from 'payload'
import { cache } from 'react'

import type { Client, Event, Footer, Header, Home, Page, Post, Review, Service, Setting } from '@/payload-types'

export const getClient = cache(() => getPayload({ config }))

/**
 * Любой запрос к CMS идёт через safe(): если база недоступна (например, во время сборки Docker-образа),
 * сайт собирается на текстах по умолчанию, а после старта сервера страницы пересобираются с реальными данными.
 */
async function safe<T>(label: string, fn: (p: Payload) => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn(await getClient())
  } catch (e) {
    console.warn(`[cms] ${label}: использую значения по умолчанию (${(e as Error)?.message?.slice(0, 120)})`)
    return fallback
  }
}

const published = { _status: { equals: 'published' } } as const

/** Режим черновиков включает живой предпросмотр из админки (/next/preview). Вне запроса — всегда выключен. */
export const isDraft = cache(async () => {
  try {
    return (await draftMode()).isEnabled
  } catch {
    return false
  }
})

/** Условие «опубликовано», которое в предпросмотре снимается */
const pub = async () => ((await isDraft()) ? {} : published)

export const getSettings = cache(() =>
  safe<Partial<Setting>>('settings', (p) => p.findGlobal({ slug: 'settings', depth: 1 }), {}),
)

export const getHome = cache(async () => {
  const draft = await isDraft()
  return safe<Partial<Home>>('home', (p) => p.findGlobal({ slug: 'home', depth: 2, draft }), {})
})

export const getHeader = cache(() =>
  safe<Partial<Header>>('header', (p) => p.findGlobal({ slug: 'header', depth: 1 }), {}),
)

export const getFooter = cache(() =>
  safe<Partial<Footer>>('footer', (p) => p.findGlobal({ slug: 'footer', depth: 1 }), {}),
)

export const getPage = cache(async (slug: string) => {
  const draft = await isDraft()
  return safe<Page | null>(
    `page:${slug}`,
    async (p) =>
      (
        await p.find({
          collection: 'pages',
          where: { and: [await pub(), { slug: { equals: slug } }] },
          depth: 2,
          limit: 1,
          draft,
        })
      ).docs[0] ?? null,
    null,
  )
})

export const getPages = cache(() =>
  safe<Page[]>(
    'pages',
    async (p) => (await p.find({ collection: 'pages', where: published, depth: 0, limit: 100 })).docs,
    [],
  ),
)

export const getServices = cache(() =>
  safe<Service[]>(
    'services',
    async (p) => (await p.find({ collection: 'services', where: published, sort: 'order', depth: 1, limit: 50 })).docs,
    [],
  ),
)

export const getService = cache(async (slug: string) => {
  const draft = await isDraft()
  return safe<Service | null>(
    `service:${slug}`,
    async (p) =>
      (
        await p.find({
          collection: 'services',
          where: { and: [await pub(), { slug: { equals: slug } }] },
          depth: 2,
          limit: 1,
          draft,
        })
      ).docs[0] ?? null,
    null,
  )
})

/** Строки списка форматов на главной: опубликованные услуги с галочкой «Показывать на главной» */
export const getHomeServices = cache(() =>
  safe<Service[]>(
    'services-home',
    async (p) =>
      (
        await p.find({
          collection: 'services',
          where: { and: [published, { showOnHome: { equals: true } }] },
          sort: 'homeOrder',
          depth: 1,
          limit: 12,
        })
      ).docs,
    [],
  ),
)

/** Занятость ближайших дат для чипов «Свободна ли дата?» (публично отдаём только статус) */
export const getDateStatuses = cache((fromISO: string, toISO: string) =>
  safe<{ date: string; status: 'busy' | 'hold' | 'free' }[]>(
    'dates',
    async (p) =>
      (
        await p.find({
          collection: 'dates',
          where: { and: [{ date: { greater_than_equal: fromISO } }, { date: { less_than_equal: toISO } }] },
          sort: 'date',
          depth: 0,
          limit: 100,
          overrideAccess: true,
          select: { date: true, status: true },
        })
      ).docs.map((d) => ({ date: d.date, status: d.status })),
    [],
  ),
)

export const getUpcomingEvents = cache((limit = 6) =>
  safe<Event[]>(
    'events',
    async (p) =>
      (
        await p.find({
          collection: 'events',
          where: { and: [published, { startsAt: { greater_than_equal: new Date().toISOString() } }] },
          sort: 'startsAt',
          depth: 1,
          limit,
        })
      ).docs,
    [],
  ),
)

export const getPastEvents = cache(() =>
  safe<Event[]>(
    'events-past',
    async (p) =>
      (
        await p.find({
          collection: 'events',
          where: { and: [published, { startsAt: { less_than: new Date().toISOString() } }] },
          sort: '-startsAt',
          depth: 1,
          limit: 12,
        })
      ).docs,
    [],
  ),
)

export const getEvent = cache(async (slug: string) => {
  const draft = await isDraft()
  return safe<Event | null>(
    `event:${slug}`,
    async (p) =>
      (
        await p.find({
          collection: 'events',
          where: { and: [await pub(), { slug: { equals: slug } }] },
          depth: 1,
          limit: 1,
          draft,
        })
      ).docs[0] ?? null,
    null,
  )
})

/** Полоска «Ближайшее событие»: ближайшее будущее событие с галочкой «Полоской на главной» */
export const getStripEvent = cache(() =>
  safe<Event | null>(
    'event-strip',
    async (p) =>
      (
        await p.find({
          collection: 'events',
          where: {
            and: [
              published,
              { showOnHome: { equals: true } },
              { startsAt: { greater_than_equal: new Date().toISOString() } },
            ],
          },
          sort: 'startsAt',
          depth: 1,
          limit: 1,
        })
      ).docs[0] ?? null,
    null,
  ),
)

/** Главный отзыв: только реальный и опубликованный */
export const getFeaturedReview = cache(() =>
  safe<Review | null>(
    'review-featured',
    async (p) =>
      (
        await p.find({
          collection: 'reviews',
          where: {
            and: [{ verified: { equals: true } }, { published: { equals: true } }, { featured: { equals: true } }],
          },
          sort: '-eventDate',
          depth: 1,
          limit: 1,
        })
      ).docs[0] ?? null,
    null,
  ),
)

/** Бегущая строка: клиенты с согласием и галочкой «В бегущей строке» */
export const getMarqueeClients = cache(() =>
  safe<Client[]>(
    'clients-marquee',
    async (p) =>
      (
        await p.find({
          collection: 'clients',
          where: { and: [{ publicAllowed: { equals: true } }, { showInMarquee: { equals: true } }] },
          sort: 'order',
          depth: 1,
          limit: 30,
        })
      ).docs,
    [],
  ),
)

/** Отзыв попадает на сайт, только если он отмечен как реальный и как опубликованный */
export const getReviews = cache((eventType?: string, limit = 6) =>
  safe<Review[]>(
    'reviews',
    async (p) =>
      (
        await p.find({
          collection: 'reviews',
          where: {
            and: [
              { verified: { equals: true } },
              { published: { equals: true } },
              ...(eventType ? [{ eventType: { equals: eventType } }] : []),
            ],
          },
          depth: 1,
          limit,
        })
      ).docs,
    [],
  ),
)

export const getClients = cache(() =>
  safe<Client[]>(
    'clients',
    async (p) =>
      (await p.find({ collection: 'clients', where: { publicAllowed: { equals: true } }, sort: 'order', depth: 1, limit: 30 }))
        .docs,
    [],
  ),
)

export const getPosts = cache(() =>
  safe<Post[]>(
    'posts',
    async (p) => (await p.find({ collection: 'posts', where: published, sort: '-publishedAt', depth: 1, limit: 50 })).docs,
    [],
  ),
)

export const getPost = cache((slug: string) =>
  safe<Post | null>(
    `post:${slug}`,
    async (p) =>
      (await p.find({ collection: 'posts', where: { and: [published, { slug: { equals: slug } }] }, depth: 1, limit: 1 }))
        .docs[0] ?? null,
    null,
  ),
)

export const getPackagesFor = cache((serviceId: number) =>
  safe(
    `packages:${serviceId}`,
    async (p) =>
      (await p.find({ collection: 'packages', where: { service: { equals: serviceId } }, sort: 'order', limit: 10 })).docs,
    [],
  ),
)

export const siteUrl = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

/** Публичная часть подключений: только ключ клиента капчи (секреты на сайт не попадают) */
export const getCaptchaKey = cache(() =>
  safe<string | null>(
    'captcha',
    async (p) => {
      const { captchaOn, getIntegrations } = await import('./integrations')
      const c = (await getIntegrations(p)).antispam.captcha
      return captchaOn(c) ? c.clientKey : null
    },
    null,
  ),
)
