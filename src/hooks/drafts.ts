import type { CollectionAfterChangeHook, CollectionSlug } from 'payload'

/**
 * Автосохранение Payload создаёт черновик, как только открыли «Создать». Если форму закрыли,
 * в списке остаётся строка «без названия». При любом сохранении в разделе удаляем такие пустые
 * черновики старше часа: без названия, ни разу не опубликованные.
 */
export const cleanupEmptyDrafts: CollectionAfterChangeHook = async ({ req, collection, context }) => {
  if (context?.disableRevalidate) return
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
  try {
    await req.payload.delete({
      collection: collection.slug as CollectionSlug,
      where: {
        and: [
          { title: { exists: false } },
          { _status: { equals: 'draft' } },
          { updatedAt: { less_than: hourAgo } },
        ],
      },
      overrideAccess: true,
      req,
    })
  } catch (e) {
    req.payload.logger.warn(`[drafts] не удалось убрать пустые черновики: ${(e as Error).message}`)
  }
}
