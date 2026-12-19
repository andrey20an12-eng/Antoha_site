'use client'

import { useRowLabel } from '@payloadcms/ui'

import { blockTitles, type BlockSlug } from '@/blocks/labels'

type Row = Record<string, unknown> & { blockType?: string; hidden?: boolean }

const pick = (d: Row | undefined): string => {
  if (!d) return ''
  for (const key of ['title', 'heading', 'word', 'question', 'label', 'name', 'text', 'caption', 'eyebrow', 'url']) {
    const v = d[key]
    if (typeof v === 'string' && v.trim()) return v.trim()
  }
  const link = (d.link ?? d.button) as Row | undefined
  if (link && typeof link.label === 'string') return link.label
  return ''
}

const short = (s: string, n = 48) => (s.length > n ? `${s.slice(0, n - 1)}…` : s)
const num = (i: number) => String(i + 1).padStart(2, '0')

/** Подпись строки массива: «01 · Заявка» вместо «Строка 01» */
export function RowLabel() {
  const { data, rowNumber } = useRowLabel<Row>()
  const value = pick(data)
  return <span>{value ? `${num(rowNumber ?? 0)} · ${short(value)}` : `${num(rowNumber ?? 0)} · новая строка`}</span>
}

/** Подпись блока: «Первый экран с видео — Чувствую зал · скрыт» */
export function BlockLabel() {
  const { data, rowNumber } = useRowLabel<Row>()
  const title = blockTitles[data?.blockType as BlockSlug] ?? data?.blockType ?? 'Блок'
  const value = pick(data)
  return (
    <span style={{ display: 'inline-flex', gap: 8, alignItems: 'baseline' }}>
      <span style={{ opacity: 0.55, fontVariantNumeric: 'tabular-nums' }}>{num(rowNumber ?? 0)}</span>
      <strong>{title}</strong>
      {value && <span style={{ opacity: 0.7 }}>— {short(value, 40)}</span>}
      {data?.hidden && (
        <span
          style={{
            fontSize: 11,
            padding: '1px 8px',
            borderRadius: 999,
            background: 'var(--theme-elevation-150)',
          }}
        >
          скрыт
        </span>
      )}
    </span>
  )
}
