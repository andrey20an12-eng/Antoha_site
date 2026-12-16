import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/**
 * Сайт отдаётся статикой (ISR). Когда Антон жмёт «Сохранить» в админке,
 * сбрасываем кэш всех страниц — сайт сразу показывает новое.
 * Страниц немного, поэтому сбрасываем целиком: надёжнее точечных правил.
 */
const revalidateAll = async (reason: string) => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
  } catch {
    // вне Next (скрипты, миграции) кэша нет — ничего не делаем
    console.info(`[revalidate] skipped: ${reason}`)
  }
}

type WithStatus = { _status?: 'draft' | 'published' | null } | null | undefined

/**
 * Автосохранение черновика не меняет опубликованную версию — кэш не трогаем.
 * Сбрасываем при публикации и при снятии с публикации.
 */
const affectsSite = (doc: WithStatus, previousDoc: WithStatus) =>
  doc?._status !== 'draft' || previousDoc?._status === 'published'

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc, previousDoc, collection, context }) => {
  if (!context?.disableRevalidate && affectsSite(doc, previousDoc)) await revalidateAll(collection.slug)
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc, collection, context }) => {
  if (!context?.disableRevalidate) await revalidateAll(collection.slug)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, previousDoc, global, context }) => {
  if (!context?.disableRevalidate && affectsSite(doc, previousDoc)) await revalidateAll(global.slug)
  return doc
}

export const revalidateHooks = {
  afterChange: [revalidateAfterChange],
  afterDelete: [revalidateAfterDelete],
}
