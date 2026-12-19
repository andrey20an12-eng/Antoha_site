'use client'

import { useState } from 'react'

import { toEmbed } from '@/lib/video'

/** Плеер грузится только по клику — до этого на странице одна картинка */
export function VideoEmbed({ url, poster, title }: { url: string; poster?: string | null; title?: string | null }) {
  const [open, setOpen] = useState(false)
  const src = toEmbed(url)
  if (!src) return null
  if (open) {
    return (
      <iframe
        className="video-frame"
        src={src}
        title={title || 'Видео'}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    )
  }
  return (
    <button type="button" className="video-facade" onClick={() => setOpen(true)} aria-label={`Смотреть: ${title || 'видео'}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {poster && <img src={poster} alt="" loading="lazy" />}
      <span>Смотреть видео</span>
    </button>
  )
}
