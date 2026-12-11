import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { cache } from 'react'

import type { Client, Event, Home, Post, Review, Service, Setting } from '@/payload-types'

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

export const getSettings = cache(() =>
  safe<Partial<Setting>>('settings', (p) => p.findGlobal({ slug: 'settings', depth: 0 }), {}),
)

export const getHome = cache(() =>
  safe<Partial<Home>>('home', (p) => p.findGlobal({ slug: 'home', depth: 1 }), {}),
)

export const getServices = cache(() =>
  safe<Service[]>(
    'services',
    async (p) => (await p.find({ collection: 'services', where: published, sort: 'order', depth: 1, limit: 50 })).docs,
    [],
  ),
)

export const getService = cache((slug: string) =>
  safe<Service | null>(
    `service:${slug}`,
    async (p) =>
      (
        await p.find({
          collection: 'services',
          where: { and: [published, { slug: { equals: slug } }] },
          depth: 2,
          limit: 1,
        })
      ).docs[0] ?? null,
    null,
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

export const getEvent = cache((slug: string) =>
  safe<Event | null>(
    `event:${slug}`,
    async (p) =>
      (await p.find({ collection: 'events', where: { and: [published, { slug: { equals: slug } }] }, depth: 1, limit: 1 }))
        .docs[0] ?? null,
    null,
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
