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

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc, collection, context }) => {
  if (!context?.disableRevalidate) await revalidateAll(collection.slug)
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc, collection, context }) => {
  if (!context?.disableRevalidate) await revalidateAll(collection.slug)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, global, context }) => {
  if (!context?.disableRevalidate) await revalidateAll(global.slug)
  return doc
}

export const revalidateHooks = {
  afterChange: [revalidateAfterChange],
  afterDelete: [revalidateAfterDelete],
}
