import Image from 'next/image'

import type { Media } from '@/payload-types'

/**
 * Payload строит адрес файла от SITE_URL: https://сайт/api/media/file/фото.jpg. На странице нужен путь
 * /api/media/file/…: next/image пропускает только его (images.localPatterns), а полный адрес отклоняет
 * («"url" parameter is not allowed») — фото не показывались. Путь работает при любом адресе сайта
 * (127.0.0.1, IP, домен); где нужен полный адрес (карточки соцсетей, JSON-LD), его достраивают metadataBase и abs().
 */
const localFileUrl = (u: string | null | undefined) =>
  typeof u === 'string' ? u.replace(/^https?:\/\/[^/]+(?=\/api\/media\/file\/)/, '') : u

export const asMedia = (m: unknown): Media | null => {
  if (!m || typeof m !== 'object' || !('url' in (m as Media))) return null
  const media = m as Media
  return { ...media, url: localFileUrl(media.url) }
}

export const mediaUrl = (m: unknown): string | null => asMedia(m)?.url ?? null

export const isVideo = (m: unknown) => Boolean(asMedia(m)?.mimeType?.startsWith('video/'))

/** Фокусная точка из админки → object-position, чтобы при обрезке лицо оставалось в кадре */
export const focal = (m: Media | null) =>
  m && m.focalX != null && m.focalY != null ? `${m.focalX}% ${m.focalY}%` : undefined

/**
 * Картинка из медиатеки. AVIF/WebP нужного размера делает next/image, ленивая загрузка по умолчанию.
 * fill — заполнить рамку (.frame).
 * tone — цвет: 'inherit' — как в «Настройки сайта → Оформление → Фото и видео» (атрибут data-photo у <html>),
 * 'bw' — всегда ч/б, 'color' — всегда в цвете.
 */
export type PhotoTone = 'inherit' | 'bw' | 'color'
const toneClass: Record<PhotoTone, string | undefined> = { inherit: 'bw', bw: 'bw-always', color: undefined }

export function MediaImg({
  media,
  sizes = '100vw',
  priority = false,
  className,
  fill = false,
  tone = 'inherit',
}: {
  media: unknown
  sizes?: string
  priority?: boolean
  className?: string
  fill?: boolean
  tone?: PhotoTone | null
}) {
  const m = asMedia(media)
  if (!m?.url || isVideo(m)) return null
  const cls = [toneClass[tone ?? 'inherit'] ?? toneClass.inherit, className].filter(Boolean).join(' ') || undefined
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
