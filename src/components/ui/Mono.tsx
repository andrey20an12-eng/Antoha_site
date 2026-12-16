import type { ElementType, ReactNode } from 'react'

type Props = {
  as?: ElementType
  tone?: 'muted' | 'ink' | 'accent'
  /** точка акцентом перед текстом; live — пульсирует */
  dot?: boolean | 'live'
  className?: string
  children: ReactNode
}

/** Моно-подпись капсом: номера, статусы, подписи секций */
export function Mono({ as: Tag = 'span', tone = 'muted', dot, className, children }: Props) {
  const cls = ['mono', tone !== 'ink' && `mono--${tone}`, className].filter(Boolean).join(' ')
  return (
    <Tag className={cls} style={dot ? { display: 'inline-flex', alignItems: 'center', gap: 10 } : undefined}>
      {dot && <span className={dot === 'live' ? 'dot live' : 'dot'} aria-hidden="true" />}
      {children}
    </Tag>
  )
}

/** Шапка секции: «(01) Что я веду ……… Наведите — покажу». Пустая — не рисуется. */
export function SectionHead({ label, hint }: { label?: string | null; hint?: string | null }) {
  if (!label && !hint) return null
  return (
    <div className="section-head">
      {label ? <span className="mono">{label}</span> : <span />}
      {hint && <span className="mono hide-s">{hint}</span>}
    </div>
  )
}
