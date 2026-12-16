'use client'

import { useEffect, useRef } from 'react'

type SC = {
  render: (el: HTMLElement, opts: { sitekey: string; hl?: string }) => number
  destroy: (id: number) => void
}
declare global {
  interface Window {
    smartCaptcha?: SC
    __yscReady?: () => void
  }
}

const SRC = 'https://smartcaptcha.yandexcloud.net/captcha.js?render=onload&onload=__yscReady'
let loading: Promise<SC> | null = null

/** Скрипт капчи грузится один раз и только там, где есть форма с включённой капчей */
const loadCaptcha = () =>
  (loading ??= new Promise<SC>((resolve, reject) => {
    if (window.smartCaptcha) return resolve(window.smartCaptcha)
    window.__yscReady = () => (window.smartCaptcha ? resolve(window.smartCaptcha) : reject(new Error('captcha')))
    const s = document.createElement('script')
    s.src = SRC
    s.async = true
    s.onerror = () => {
      loading = null
      reject(new Error('captcha'))
    }
    document.head.appendChild(s)
  }))

/**
 * Яндекс SmartCaptcha («Я не робот»). Виджет сам кладёт в форму скрытое поле smart-token,
 * сервер проверяет его ключом сервера. Ключ клиента — из «Настройки → Подключения → Антиспам».
 */
export function SmartCaptcha({ sitekey, error }: { sitekey: string; error?: string | null }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let id: number | undefined
    let alive = true
    loadCaptcha()
      .then((sc) => {
        if (alive && ref.current) id = sc.render(ref.current, { sitekey, hl: 'ru' })
      })
      .catch(() => {
        /* капча не загрузилась (например, блокировщик рекламы) — под формой есть ссылка на Telegram */
      })
    return () => {
      alive = false
      if (id !== undefined) window.smartCaptcha?.destroy(id)
    }
  }, [sitekey])
  return (
    <div className="captcha">
      <div ref={ref} style={{ minHeight: 100 }} />
      {error && (
        <span className="field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
