/**
 * Разметка Schema.org (JSON-LD) для Яндекса и Google.
 * Правило проекта: в разметку попадает только то, что заполнено в админке. Пустое поле — нет свойства.
 * Отзывы и рейтинг — только из отзывов с отметками «реальный» и «показывать».
 */
import { asMedia } from '@/components/MediaImg'
import type { AnyBlock } from '@/components/blocks/types'
import type { Event, Package, Post, Review, Service, Setting } from '@/payload-types'

import { contactLink } from './links'
import { siteUrl } from './cms'
import { toEmbed } from './video'

type Node = Record<string, unknown>
type S = Partial<Setting>

export const ids = {
  website: `${siteUrl}/#website`,
  business: `${siteUrl}/#business`,
  person: `${siteUrl}/#person`,
}

const abs = (u?: string | null) => (!u ? undefined : /^https?:\/\//.test(u) ? u : `${siteUrl}${u}`)
const imgUrl = (m: unknown) => abs(asMedia(m)?.url)

/** Убирает пустые значения, чтобы в разметке не было «undefined», пустых строк и массивов */
export function clean<T>(v: T): T {
  if (Array.isArray(v)) {
    const arr = v.map(clean).filter((x) => x !== undefined && x !== null && x !== '')
    return (arr.length ? arr : undefined) as T
  }
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, val] of Object.entries(v)) {
      const c = clean(val)
      if (c !== undefined && c !== null && c !== '') out[k] = c
    }
    return (Object.keys(out).length ? out : undefined) as T
  }
  return v
}

const name = (s: S) => s.siteName || 'Антон Лешко'

const address = (s: S, street?: string | null) =>
  s.schema?.locality
    ? { '@type': 'PostalAddress', streetAddress: street, addressLocality: s.schema.locality, addressRegion: s.schema.region, addressCountry: 'RU' }
    : street
      ? { '@type': 'PostalAddress', streetAddress: street, addressCountry: 'RU' }
      : undefined

const areaServed = (s: S) => {
  const list = (s.schema?.areaServed ?? []).map((a) => a.name).filter(Boolean)
  if (list.length) return list
  const own = [s.schema?.locality, s.schema?.region].filter(Boolean)
  return own.length ? own : s.workArea || undefined
}

const sameAs = (s: S) =>
  [
    contactLink('channel', s)?.href,
    s.vk || undefined,
    ...(s.schema?.sameAs ?? []).map((x) => x.url),
  ].filter((u): u is string => Boolean(u && /^https?:\/\//.test(u)))

/* ───────── Отзывы ───────── */

const sourceName: Record<string, string> = {
  yandex: 'Яндекс Карты',
  '2gis': '2ГИС',
  gorko: 'Горько',
  vk: 'VK',
}

/** Отзывы, которые можно размечать: реальные, опубликованные и при включённой разметке */
export const markableReviews = (s: S, reviews: Review[]) =>
  s.schema?.reviewsMarkup === false ? [] : reviews.filter((r) => r.verified && r.published)

export function reviewNodes(reviews: Review[]) {
  return reviews.map((r) => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: r.author },
    reviewBody: r.text,
    datePublished: r.reviewDate?.slice(0, 10),
    reviewRating: r.rating ? { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 } : undefined,
    publisher: r.source && sourceName[r.source] ? { '@type': 'Organization', name: sourceName[r.source] } : undefined,
  }))
}

/** Рейтинг считается только по отзывам с оценкой. Нет оценок — нет рейтинга. */
export function aggregateRating(reviews: Review[]) {
  const rated = reviews.filter((r) => typeof r.rating === 'number' && r.rating >= 1 && r.rating <= 5)
  if (!rated.length) return undefined
  const avg = rated.reduce((sum, r) => sum + (r.rating as number), 0) / rated.length
  return {
    '@type': 'AggregateRating',
    ratingValue: Math.round(avg * 10) / 10,
    reviewCount: rated.length,
    bestRating: 5,
    worstRating: 1,
  }
}

/* ───────── Сайт, ведущий, его «бизнес» ───────── */

export function baseNodes(
  s: S,
  opts: { reviews?: Review[]; services?: Pick<Service, 'title' | 'slug' | 'excerpt'>[] } = {},
): Node[] {
  const reviews = markableReviews(s, opts.reviews ?? [])
  const image = imgUrl(s.schema?.portrait) || imgUrl(s.ogImage)
  const links = sameAs(s)
  return [
    {
      '@type': 'WebSite',
      '@id': ids.website,
      url: `${siteUrl}/`,
      name: name(s),
      inLanguage: 'ru-RU',
      publisher: { '@id': ids.person },
    },
    {
      '@type': 'ProfessionalService',
      '@id': ids.business,
      name: [name(s), s.schema?.jobTitle?.toLowerCase()].filter(Boolean).join(' — '),
      url: `${siteUrl}/`,
      description: s.schema?.description || s.defaultDescription,
      image,
      telephone: s.phone,
      email: s.email,
      priceRange: s.schema?.priceRange,
      address: address(s),
      areaServed: areaServed(s),
      foundingDate: s.schema?.foundingYear ? String(s.schema.foundingYear) : undefined,
      founder: { '@id': ids.person },
      employee: { '@id': ids.person },
      sameAs: links,
      paymentAccepted: s.payments,
      hasOfferCatalog: opts.services?.length
        ? {
            '@type': 'OfferCatalog',
            name: 'Услуги',
            itemListElement: opts.services.map((x) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: x.title, description: x.excerpt, url: `${siteUrl}/${x.slug}` },
            })),
          }
        : undefined,
      aggregateRating: aggregateRating(reviews),
      review: reviews.length ? reviewNodes(reviews) : undefined,
    },
    {
      '@type': 'Person',
      '@id': ids.person,
      name: name(s),
      jobTitle: s.schema?.jobTitle,
      description: s.schema?.description,
      image: imgUrl(s.schema?.portrait),
      url: `${siteUrl}/`,
      telephone: s.phone,
      email: s.email,
      address: address(s),
      worksFor: { '@id': ids.business },
      sameAs: links,
    },
  ]
}

/* ───────── Услуга и цены ───────── */

export function serviceNode(s: S, service: Service, packages: Package[], reviews: Review[]): Node {
  const url = `${siteUrl}/${service.slug}`
  const priced = packages.filter((p) => typeof p.priceFrom === 'number' && p.priceFrom > 0)
  const offer = (p: Package) => ({
    '@type': 'Offer',
    name: p.title,
    price: p.priceFrom,
    priceCurrency: 'RUB',
    priceSpecification: { '@type': 'PriceSpecification', minPrice: p.priceFrom, priceCurrency: 'RUB' },
    description: p.priceNote,
    url,
  })
  const marked = markableReviews(s, reviews)
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.title,
    serviceType: service.listName || service.title,
    description: service.excerpt,
    url,
    image: imgUrl(service.cover) || imgUrl(service.hoverImage),
    provider: { '@id': ids.business },
    areaServed: areaServed(s),
    // Только реальные цены из «Пакетов». Нет цен — нет предложений в разметке.
    offers:
      priced.length === 1
        ? offer(priced[0])
        : priced.length > 1
          ? {
              '@type': 'AggregateOffer',
              priceCurrency: 'RUB',
              lowPrice: Math.min(...priced.map((p) => p.priceFrom as number)),
              offerCount: priced.length,
              offers: priced.map(offer),
            }
          : undefined,
    aggregateRating: aggregateRating(marked),
    review: marked.length ? reviewNodes(marked) : undefined,
  }
}

/* ───────── Вопросы и ответы ───────── */

export function faqNode(items: { question: string; answer: string }[], path: string): Node | null {
  if (!items.length) return null
  return {
    '@type': 'FAQPage',
    '@id': `${siteUrl}${path}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

/* ───────── Видео из блоков «Шоурил» и «Видео» ───────── */

type VideoMeta = { name?: string | null; description?: string | null; uploadDate?: string | null; durationSec?: number | null }

/**
 * VideoObject — только если у видео есть название, дата публикации и обложка:
 * без них Яндекс и Google разметку не принимают. Фоновое видео первого экрана не размечаем.
 */
export function videoNodes(blocks: AnyBlock[] | null | undefined): Node[] {
  const out: Node[] = []
  for (const b of blocks ?? []) {
    if (b.hidden || (b.blockType !== 'showreel' && b.blockType !== 'video')) continue
    const vm = (b as { videoMeta?: VideoMeta }).videoMeta
    const thumb = imgUrl(b.poster)
    if (!vm?.name || !vm.uploadDate || !thumb) continue
    let embedUrl: string | undefined
    let contentUrl: string | undefined
    if (b.blockType === 'video') embedUrl = toEmbed(b.url, false) ?? undefined
    else if (b.videoSource === 'upload') contentUrl = abs(asMedia(b.video)?.url)
    else if (b.embedUrl) embedUrl = toEmbed(b.embedUrl, false) ?? undefined
    if (!embedUrl && !contentUrl) continue
    out.push({
      '@type': 'VideoObject',
      name: vm.name,
      description: vm.description || vm.name,
      thumbnailUrl: [thumb],
      uploadDate: vm.uploadDate.slice(0, 10),
      duration: vm.durationSec ? `PT${Math.round(vm.durationSec)}S` : undefined,
      embedUrl,
      contentUrl,
      creator: { '@id': ids.person },
    })
  }
  return out
}

/* ───────── События афиши ───────── */

const statusUrl: Record<string, string> = {
  scheduled: 'https://schema.org/EventScheduled',
  rescheduled: 'https://schema.org/EventRescheduled',
  postponed: 'https://schema.org/EventPostponed',
  cancelled: 'https://schema.org/EventCancelled',
}

export function eventNode(s: S, e: Event): Node {
  const url = `${siteUrl}/afisha/${e.slug}`
  const future = new Date(e.startsAt) > new Date()
  return {
    '@type': 'Event',
    '@id': `${url}#event`,
    name: e.title,
    description: e.excerpt,
    url,
    startDate: e.startsAt,
    endDate: e.endsAt,
    eventStatus: statusUrl[e.eventStatus ?? 'scheduled'],
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location:
      e.venue || e.address
        ? { '@type': 'Place', name: e.venue || e.address, address: address(s, e.address) }
        : undefined,
    image: imgUrl(e.cover) ? [imgUrl(e.cover)] : undefined,
    organizer: { '@id': ids.person },
    performer: { '@id': ids.person },
    // Цена — только если указана числом в админке
    offers:
      typeof e.priceAmount === 'number'
        ? {
            '@type': 'Offer',
            price: e.priceAmount,
            priceCurrency: 'RUB',
            url: e.registrationUrl || url,
            availability: future ? 'https://schema.org/InStock' : undefined,
          }
        : undefined,
  }
}

/* ───────── Статья блога ───────── */

export function postNode(post: Post): Node {
  const url = `${siteUrl}/blog/${post.slug}`
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: imgUrl(post.cover) ? [imgUrl(post.cover)] : undefined,
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    author: { '@id': ids.person },
    publisher: { '@id': ids.person },
    mainEntityOfPage: url,
    inLanguage: 'ru-RU',
  }
}

/* ───────── Хлебные крошки ───────── */

export function breadcrumbNode(trail: { name: string; path: string }[]): Node | null {
  if (trail.length < 2) return null
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${siteUrl}${t.path === '/' ? '/' : t.path}`,
    })),
  }
}

/** Единый граф страницы: сайт + ведущий + узлы страницы */
export const graph = (nodes: (Node | null | undefined)[]) =>
  clean({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) })
