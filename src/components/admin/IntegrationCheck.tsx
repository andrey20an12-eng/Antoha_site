'use client'

import { Button, useDocumentInfo } from '@payloadcms/ui'
import { useState } from 'react'

type Res = {
  ok?: boolean
  message?: string
  chats?: { id: string; name: string; type: string }[]
  results?: { chatId: string; ok: boolean; error?: string }[]
}

/** Кнопка «Проверить» под настройками подключения. Проверяет СОХРАНЁННЫЕ значения. */
export function IntegrationCheck(props: { field?: { admin?: { custom?: { kind?: 'telegram' | 'email' } } } }) {
  const kind = props.field?.admin?.custom?.kind ?? 'telegram'
  const { isDirty } = useDocumentInfo() as unknown as { isDirty?: boolean }
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<Res | null>(null)

  const run = async () => {
    setBusy(true)
    setRes(null)
    try {
      const r = await fetch(`/api/globals/integrations/check/${kind}`, { method: 'POST', credentials: 'include' })
      setRes((await r.json()) as Res)
    } catch (e) {
      setRes({ ok: false, message: (e as Error).message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{ margin: '8px 0 24px', padding: 16, border: '1px solid var(--theme-elevation-150)', borderRadius: 8 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <Button buttonStyle="secondary" size="small" margin={false} onClick={run} disabled={busy}>
          {busy ? 'Проверяю…' : kind === 'telegram' ? 'Найти чаты / отправить тест' : 'Отправить тестовое письмо'}
        </Button>
        <span style={{ color: 'var(--theme-elevation-500)', fontSize: 13 }}>
          {isDirty ? 'Сначала сохраните изменения — проверяются сохранённые данные.' : 'Проверяются сохранённые данные.'}
        </span>
      </div>
      {res && (
        <div style={{ marginTop: 12, fontSize: 14 }}>
          <p style={{ margin: 0, color: res.ok ? 'var(--theme-success-600, #1a7f37)' : 'var(--theme-elevation-800)' }}>
            {res.ok ? '✓ ' : ''}
            {res.message}
          </p>
          {res.chats && res.chats.length > 0 && (
            <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
              {res.chats.map((c) => (
                <li key={c.id}>
                  <code>{c.id}</code> — {c.name || 'без имени'} ({c.type === 'private' ? 'личный' : 'группа'})
                </li>
              ))}
            </ul>
          )}
          {res.results?.some((r) => !r.ok) && (
            <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
              {res.results
                .filter((r) => !r.ok)
                .map((r) => (
                  <li key={r.chatId}>
                    <code>{r.chatId}</code>: {r.error}
                  </li>
                ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
