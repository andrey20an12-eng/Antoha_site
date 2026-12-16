import Image from 'next/image'

import type { Media } from '@/payload-types'

export const asMedia = (m: unknown): Media | null =>
  m && typeof m === 'object' && 'url' in (m as Media) ? (m as Media) : null

export const mediaUrl = (m: unknown): string | null => asMedia(m)?.url ?? null

export const isVideo = (m: unknown) => Boolean(asMedia(m)?.mimeType?.startsWith('video/'))

/** Фокусная точка из админки → object-position, чтобы при обрезке лицо оставалось в кадре */
export const focal = (m: Media | null) =>
  m && m.focalX != null && m.focalY != null ? `${m.focalX}% ${m.focalY}%` : undefined

/**
 * Картинка из медиатеки. AVIF/WebP нужного размера делает next/image, ленивая загрузка по умолчанию.
 * fill — заполнить рамку (.frame), bw — сделать ч/б (стиль v4).
 */
export function MediaImg({
  media,
  sizes = '100vw',
  priority = false,
  className,
  fill = false,
  bw = true,
}: {
  media: unknown
  sizes?: string
  priority?: boolean
  className?: string
  fill?: boolean
  bw?: boolean
}) {
  const m = asMedia(media)
  if (!m?.url || isVideo(m)) return null
  const cls = [bw && 'bw', className].filter(Boolean).join(' ') || undefined
  if (fill) {
    return (
      <Image
        src={m.url}
        alt={m.alt || ''}
        fill
        sizes={sizes}
        priority={priority}
        className={cls}
        style={{ objectFit: 'cover', objectPosition: focal(m) }}
      />
    )
  }
  return (
    <Image
      src={m.url}
      alt={m.alt || ''}
      width={m.width || 1600}
      height={m.height || 1200}
      sizes={sizes}
      priority={priority}
      className={cls}
      style={{ objectPosition: focal(m) }}
    />
  )
}
