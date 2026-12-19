/**
 * Ссылки на видео VK Видео / Rutube / YouTube.
 * Модуль общий для сервера и браузера: плееры берут адрес с автозапуском, разметка VideoObject — без него.
 */
export function toEmbed(url: string, autoplay = true): string | null {
  const ap = autoplay ? '1' : '0'
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^www\.|^m\./, '')
    if (host === 'youtu.be') return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?autoplay=${ap}`
    if (host.endsWith('youtube.com')) {
      const id = u.searchParams.get('v') || u.pathname.split('/').pop()
      return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=${ap}` : null
    }
    if (host === 'rutube.ru') {
      const id = u.pathname.match(/\/video\/([a-f0-9]+)/)?.[1]
      return id ? `https://rutube.ru/play/embed/${id}?autoplay=${ap}` : null
    }
    if (host === 'vk.com' || host === 'vkvideo.ru') {
      if (u.pathname.includes('video_ext.php')) return url
      const m = (u.pathname + u.search).match(/video(-?\d+)_(\d+)/)
      return m ? `https://vkvideo.ru/video_ext.php?oid=${m[1]}&id=${m[2]}&hd=2&autoplay=${ap}` : null
    }
  } catch {
    return null
  }
  return null
}
