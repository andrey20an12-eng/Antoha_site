'use client'

import { useAuth } from '@payloadcms/ui'
import { useState } from 'react'

import { isSimple } from '@/lib/simple-mode'

/**
 * Переключатель «Простой режим» в шапке админки. Сохраняется в профиле пользователя,
 * после переключения страница перезагружается — поля и вкладки пересчитываются.
 */
export function SimpleModeToggle() {
  const { user } = useAuth()
  const [busy, setBusy] = useState(false)
  if (!user) return null
  const simple = isSimple(user)

  const toggle = async () => {
    setBusy(true)
    try {
      const res = await fetch(`/api/users/${user.id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ simpleMode: !simple }),
      })
      if (!res.ok) throw new Error(String(res.status))
      window.location.reload()
    } catch {
      setBusy(false)
      alert('Не получилось переключить режим. Обновите страницу и попробуйте ещё раз.')
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      aria-pressed={simple}
      title={
        simple
          ? 'Сейчас скрыты технические поля: якоря, SEO, аналитика. Нажмите, чтобы показать всё.'
          : 'Сейчас видны все поля. Нажмите, чтобы оставить только нужное для текстов, фото, дат и заявок.'
      }
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 12px',
        borderRadius: 999,
        border: '1px solid var(--theme-elevation-200)',
        background: simple ? 'var(--theme-elevation-50)' : 'var(--theme-elevation-0)',
        color: 'var(--theme-text)',
        font: 'inherit',
        fontSize: 13,
        cursor: busy ? 'wait' : 'pointer',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        aria-hidden
        style={{
          width: 28,
          height: 16,
          borderRadius: 999,
          background: simple ? '#2F3CFF' : 'var(--theme-elevation-300)',
          position: 'relative',
          transition: 'background .15s',
          flex: 'none',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 2,
            left: simple ? 14 : 2,
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: '#fff',
            transition: 'left .15s',
          }}
        />
      </span>
      Простой режим
    </button>
  )
}
