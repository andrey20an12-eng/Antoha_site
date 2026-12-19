import type {
  CollectionAfterChangeHook,
  CollectionBeforeChangeHook,
  CollectionSlug,
  GlobalAfterChangeHook,
  Payload,
} from 'payload'

import { previewPath } from '../lib/preview'

const siteUrl = () => (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

/**
 * Сайт на локальном, тестовом адресе или голом IP (показ через scripts/local.sh public, закрыт noindex) —
 * Яндексу ничего не отправляем: IndexNow принимает только домены (на IP отвечает 422)
 */
const isPublicSite = () => {
  try {
    const host = new URL(siteUrl()).hostname
    const ip = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith('[')
    return !ip && host !== 'localhost' && !host.endsWith('.localhost') && !host.endsWith('.test')
  } catch {
    return false
  }
}

/**
 * IndexNow: после публикации сообщаем Яндексу адреса новых и изменённых страниц.
 * Ключ лежит в «Настройки сайта → Аналитика», файл с ключом отдаёт /indexnow-key.txt.
 * Ошибки не мешают сохранению: только строка в журнале.
 */
export async function indexNow(payload: Payload, paths: string[]) {
  if (!paths.length || !isPublicSite()) return
  try {
    const s = await payload.findGlobal({ slug: 'settings', depth: 0 })
    if (!s.indexNow || !s.indexNowKey || s.allowIndexing === false) return
    const base = siteUrl()
    const res = await fetch('https://yandex.com/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(base).host,
        key: s.indexNowKey,
        keyLocation: `${base}/indexnow-key.txt`,
        urlList: [...new Set(paths)].map((p) => `${base}${p}`),
      }),
      signal: AbortSignal.timeout(8000),
    })
    payload.logger.info(`[indexnow] ${res.status}: ${paths.join(', ')}`)
  } catch (e) {
    payload.logger.warn(`[indexnow] не отправлено: ${(e as Error).message}`)
  }
}

type Moved = { from: string; to: string }
type WithSlug = { id?: number | string; slug?: string | null; _status?: 'draft' | 'published' | null }

/**
 * Смена адреса опубликованной страницы: запоминаем старый адрес до сохранения.
 * Сравниваем с опубликованной версией, а не с последним черновиком: адрес могли поменять в автосохранении.
 */
const rememberOldSlug: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req, collection }) => {
  if (operation !== 'update' || data?._status === 'draft' || !originalDoc?.id) return data
  try {
    const live = (await req.payload.findByID({
      collection: collection.slug as CollectionSlug,
      id: originalDoc.id,
      depth: 0,
      draft: false,
      overrideAccess: true,
      req,
    })) as WithSlug
    const newSlug = data?.slug ?? originalDoc.slug
    if (live?._status === 'published' && live.slug && newSlug && live.slug !== newSlug) {
      req.context.slugMoved = {
        from: previewPath(collection.slug, live.slug),
        to: previewPath(collection.slug, newSlug),
      } satisfies Moved
    }
  } catch {
    // документа ещё нет в опубликованном виде — переадресация не нужна
  }
  return data
}

/**
 * После публикации:
 * 1) если адрес поменялся — сам создаём редирект 301 со старого адреса (Яндекс не теряет страницу);
 * 2) сообщаем Яндексу новый адрес через IndexNow.
 */
const afterPublish: CollectionAfterChangeHook = async ({ doc, req, collection, context }) => {
  const d = doc as WithSlug
  if (d._status === 'draft' || !d.slug || context?.disableRevalidate) return doc
  const path = previewPath(collection.slug, d.slug)
  const moved = req.context.slugMoved as Moved | undefined
  if (moved) {
    delete req.context.slugMoved
    // Редирект с нового адреса (если был) создал бы петлю
    await req.payload.delete({ collection: 'redirects', where: { from: { equals: moved.to } }, req, overrideAccess: true })
    const exists = await req.payload.find({
      collection: 'redirects',
      where: { from: { equals: moved.from } },
      limit: 1,
      depth: 0,
      req,
      overrideAccess: true,
    })
    const data = {
      from: moved.from,
      toType: 'path' as const,
      toPath: moved.to,
      code: '301' as const,
      active: true,
      note: `Создан автоматически: адрес страницы «${(doc as { title?: string }).title ?? ''}» сменился`,
    }
    if (exists.docs[0]) {
      await req.payload.update({ collection: 'redirects', id: exists.docs[0].id, data, req, overrideAccess: true })
    } else {
      await req.payload.create({ collection: 'redirects', data, req, overrideAccess: true })
    }
  }
  void indexNow(req.payload, moved ? [path, moved.from] : [path])
  return doc
}

/** Для страниц, услуг, событий и статей */
export const seoHooks = {
  beforeChange: [rememberOldSlug],
  afterChange: [afterPublish],
}

/** Главная: после публикации сообщаем Яндексу адрес «/» */
export const pingHomeAfterPublish: GlobalAfterChangeHook = async ({ doc, req, context }) => {
  if ((doc as WithSlug)?._status !== 'draft' && !context?.disableRevalidate) void indexNow(req.payload, ['/'])
  return doc
}
