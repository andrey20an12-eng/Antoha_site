'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    ym?: (id: number, method: string, ...args: unknown[]) => void
    __ymId?: number
  }
}

/** Цель Яндекс Метрики. Безопасно вызывать, даже если счётчик не подключён. */
export function goal(name: string, params?: Record<string, unknown>) {
  try {
    if (window.ym && window.__ymId) window.ym(window.__ymId, 'reachGoal', name, params)
  } catch {
    /* счётчик заблокирован — не мешаем сайту */
  }
}

/** Подключаем Метрику после загрузки страницы, чтобы не тормозить первый экран */
export function Metrika({ id }: { id?: string | null }) {
  useEffect(() => {
    const num = Number(id)
    if (!num || window.__ymId) return // счётчик уже подключён (повторный рендер)
    window.__ymId = num
    const load = () => {
      const w = window as unknown as Record<string, unknown> & { ym: { a?: unknown[]; l?: number } }
      w.ym =
        w.ym ||
        Object.assign(
          function (...args: unknown[]) {
            ;((w.ym as { a?: unknown[] }).a = (w.ym as { a?: unknown[] }).a || []).push(args)
          },
          { l: Date.now() },
        )
      const s = document.createElement('script')
      s.async = true
      s.src = 'https://mc.yandex.ru/metrika/tag.js'
      document.head.appendChild(s)
      window.ym?.(num, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true })
    }
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback
    if (document.readyState === 'complete') idle ? idle(load) : setTimeout(load, 1500)
    else window.addEventListener('load', () => (idle ? idle(load) : setTimeout(load, 1500)), { once: true })
  }, [id])

  // Переходы внутри сайта без перезагрузки — отдельные просмотры страниц
  const path = usePathname()
  const search = useSearchParams()
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const url = `${location.origin}${path}${search.size ? `?${search}` : ''}`
    try {
      if (window.ym && window.__ymId) window.ym(window.__ymId, 'hit', url, { referer: document.referrer })
    } catch {
      /* счётчик заблокирован */
    }
  }, [path, search])

  // Цели по кликам на мессенджеры и телефон
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest('a')
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (href.startsWith('tel:')) goal('phone_click')
      else if (href.includes('t.me/')) goal('telegram_click')
      else if (/vk\.(com|me)/.test(href)) goal('vk_click')
      else if (/max\.ru|wa\.me|whatsapp/.test(href)) goal('max_click')
      else if (href.startsWith('mailto:')) goal('email_click')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
