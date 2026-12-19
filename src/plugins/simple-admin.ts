import type { Config, Field, Plugin } from 'payload'

import { fullModeOnly } from '../lib/simple-mode'

/** Вкладка SEO (её добавляет @payloadcms/plugin-seo) — в «Простом режиме» скрыта */
const hideSeoTabs = (fields: Field[] = []): Field[] =>
  fields.map((f) => {
    if (f.type === 'tabs') {
      return {
        ...f,
        tabs: f.tabs.map((t) =>
          ('name' in t && t.name === 'meta') || t.label === 'SEO'
            ? { ...t, admin: { ...t.admin, condition: fullModeOnly } }
            : { ...t, fields: hideSeoTabs(t.fields) },
        ),
      }
    }
    return f
  })

/**
 * Удобство админки для ведущего: после остальных плагинов прячет в «Простом режиме» вкладки SEO
 * и убирает вкладку «API» у документов (ссылка на JSON — для разработчика, а не для редактора).
 */
export const simpleAdmin = (): Plugin => (config: Config): Config => ({
  ...config,
  collections: (config.collections ?? []).map((c) => ({
    ...c,
    admin: { ...c.admin, hideAPIURL: true },
    fields: hideSeoTabs(c.fields),
  })),
  globals: (config.globals ?? []).map((g) => ({
    ...g,
    admin: { ...g.admin, hideAPIURL: true },
    fields: hideSeoTabs(g.fields),
  })),
})
