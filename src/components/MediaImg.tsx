import Image from 'next/image'

import type { Media } from '@/payload-types'

export const asMedia = (m: unknown): Media | null =>
  m && typeof m === 'object' && 'url' in (m as Media) ? (m as Media) : null

export const mediaUrl = (m: unknown): string | null => asMedia(m)?.url ?? null

/** Картинка из медиатеки: AVIF/WebP нужного размера, ленивая загрузка */
export function MediaImg({
  media,
  sizes = '100vw',
  priority = false,
  className,
}: {
  media: unknown
  sizes?: string
  priority?: boolean
  className?: string
}) {
  const m = asMedia(media)
  if (!m?.url) return null
  if (m.mimeType?.startsWith('video/')) return null
  return (
    <Image
      src={m.url}
      alt={m.alt || ''}
      width={m.width || 1600}
      height={m.height || 1200}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  )
}
