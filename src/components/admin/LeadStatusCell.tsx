'use client'

import type { DefaultCellComponentProps } from 'payload'
import { useState } from 'react'

const OPTIONS = [
  { value: 'new', label: 'Новая', bg: '#E8EAFF', fg: '#2F3CFF' },
  { value: 'in_progress', label: 'В работе', bg: '#FFF4D6', fg: '#7A5B00' },
  { value: 'contract', label: 'Договор', bg: '#E3F5E8', fg: '#1E6B35' },
  { value: 'rejected', label: 'Отказ', bg: 'var(--theme-elevation-100)', fg: 'var(--theme-elevation-600)' },
]

/** Статус заявки прямо в списке: выбрали — сохранилось, открывать заявку не нужно */
export function LeadStatusCell({ cellData, rowData }: DefaultCellComponentProps) {
  const [value, setValue] = useState<string>((cellData as string) || 'new')
  const [state, setState] = useState<'idle' | 'saving' | 'error'>('idle')
  const opt = OPTIONS.find((o) => o.value === value) ?? OPTIONS[0]

  const change = async (next: string) => {
    const prev = value
    setValue(next)
    setState('saving')
    try {
      const res = await fetch(`/api/leads/${rowData?.id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: next }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setState('idle')
    } catch {
      setValue(prev)
      setState('error')
    }
  }

  return (
    <span onClick={(e) => e.stopPropagation()} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <select
        aria-label={`Статус заявки${rowData?.name ? ` от ${rowData.name}` : ''}`}
        value={value}
        disabled={state === 'saving'}
        onChange={(e) => change(e.target.value)}
        style={{
          padding: '4px 8px',
          borderRadius: 999,
          border: '1px solid transparent',
          background: opt.bg,
          color: opt.fg,
          font: 'inherit',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {state === 'error' && <span style={{ color: '#B42318', fontSize: 12 }}>не сохранилось</span>}
    </span>
  )
}
