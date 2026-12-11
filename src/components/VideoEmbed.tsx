'use client'

import { useState } from 'react'

/** Превращает ссылку VK Видео / Rutube / YouTube в адрес плеера */
export function toEmbed(url: string): string | null {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^www\.|^m\./, '')
    if (host === 'youtu.be') return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?autoplay=1`
    if (host.endsWith('youtube.com')) {
      const id = u.searchParams.get('v') || u.pathname.split('/').pop()
      return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : null
    }
    if (host === 'rutube.ru') {
      const id = u.pathname.match(/\/video\/([a-f0-9]+)/)?.[1]
      return id ? `https://rutube.ru/play/embed/${id}?autoplay=1` : null
    }
    if (host === 'vk.com' || host === 'vkvideo.ru') {
      if (u.pathname.includes('video_ext.php')) return url
      const m = (u.pathname + u.search).match(/video(-?\d+)_(\d+)/)
      return m ? `https://vkvideo.ru/video_ext.php?oid=${m[1]}&id=${m[2]}&hd=2&autoplay=1` : null
    }
  } catch {
    return null
  }
  return null
}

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
