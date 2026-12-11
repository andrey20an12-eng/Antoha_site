'use client'

import { useEffect } from 'react'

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
    if (!num) return
    const load = () => {
      window.__ymId = num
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

  // Цели по кликам на мессенджеры и телефон
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest('a')
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (href.startsWith('tel:')) goal('phone_click')
      else if (href.includes('t.me/')) goal('telegram_click')
      else if (href.includes('vk.com')) goal('vk_click')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
