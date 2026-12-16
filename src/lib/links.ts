import type { Setting } from '@/payload-types'

/** Значение поля «Ссылка» из админки (src/fields/common.ts → link) */
export type CmsLink = {
  label?: string | null
  type?: 'anchor' | 'doc' | 'route' | 'contact' | 'url' | null
  anchor?: string | null
  doc?: { relationTo: string; value: unknown } | null
  route?: string | null
  contact?: string | null
  url?: string | null
  newTab?: boolean | null
}

export type ResolvedLink = { href: string; label: string; external: boolean }

const prefix: Record<string, string> = { pages: '/', services: '/', events: '/afisha/', posts: '/blog/' }

const clean = (s?: string | null) => (s ?? '').trim().replace(/^@/, '')

/** Адрес и подпись канала связи из настроек. Пустой контакт → null (кнопка не показывается). */
export const contactLink = (kind: string | null | undefined, s: Partial<Setting>): ResolvedLink | null => {
  switch (kind) {
    case 'telegram':
      return s.telegram ? { href: `https://t.me/${clean(s.telegram)}`, label: 'Telegram', external: true } : null
    case 'channel':
      return s.telegramChannel
        ? { href: `https://t.me/${clean(s.telegramChannel)}`, label: `Канал @${clean(s.telegramChannel)}`, external: true }
        : null
    case 'phone':
      return s.phone ? { href: `tel:${s.phone.replace(/[^\d+]/g, '')}`, label: s.phone, external: false } : null
    case 'vk':
      return s.vk ? { href: s.vk, label: 'VK', external: true } : null
    case 'max':
      return s.max ? { href: s.max, label: 'MAX', external: true } : null
    case 'email':
      return s.email ? { href: `mailto:${s.email}`, label: s.email, external: false } : null
    default:
      return null
  }
}

/** Превращает ссылку из админки в href. Неполная ссылка → null, и кнопка просто не рисуется. */
export const resolveLink = (l: CmsLink | null | undefined, s: Partial<Setting>): ResolvedLink | null => {
  if (!l?.type) return null
  const label = l.label?.trim() ?? ''
  switch (l.type) {
    case 'anchor':
      if (!l.anchor) return null
      return { href: l.anchor.includes('#') ? l.anchor : `#${l.anchor}`, label, external: false }
    case 'route':
      return l.route ? { href: l.route, label, external: false } : null
    case 'doc': {
      const v = l.doc?.value as { slug?: string | null } | number | undefined
      const slug = typeof v === 'object' ? v?.slug : undefined
      if (!l.doc || !slug) return null
      return { href: `${prefix[l.doc.relationTo] ?? '/'}${slug}`, label, external: false }
    }
    case 'contact': {
      const c = contactLink(l.contact, s)
      return c ? { ...c, label: label || c.label } : null
    }
    case 'url':
      return l.url ? { href: l.url, label, external: Boolean(l.newTab) || /^https?:/.test(l.url) } : null
    default:
      return null
  }
}
