import type { TextField } from 'payload'

import { decrypt, encrypt, isMasked, mask } from '../lib/secret'

/**
 * Поле для ключа (только на верхнем уровне глобала). В базе — зашифровано, в админке — маска «•••••• 4f2a».
 * Не трогали маску — ключ остаётся прежним; стёрли поле — ключ удаляется.
 * Расшифрованное значение получает только серверный код с context.revealSecrets.
 */
export const secretField = (name: string, label: string, description: string): TextField => ({
  name,
  label,
  type: 'text',
  admin: { description, autoComplete: 'off' } as TextField['admin'],
  hooks: {
    beforeChange: [
      async ({ value, global, req }) => {
        if (isMasked(value)) {
          // В форму уходила маска: берём прежнее зашифрованное значение прямо из базы
          if (!global) return null
          const raw = (await req.payload.db.findGlobal({ slug: global.slug, req })) as Record<string, unknown> | null
          return (raw?.[name] as string | undefined) ?? null
        }
        if (typeof value !== 'string' || !value.trim()) return null
        return encrypt(value.trim())
      },
    ],
    afterRead: [
      ({ value, context }) => {
        if (typeof value !== 'string' || !value) return value
        const plain = decrypt(value)
        return context?.revealSecrets ? plain : mask(plain)
      },
    ],
  },
})
