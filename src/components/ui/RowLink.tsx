import Link from 'next/link'
import type { ReactNode } from 'react'

import { ArrowDiag } from './Icons'
import { caps } from '@/lib/caps'

type Props = {
  href: string
  num?: string
  word: string
  tag?: string | null
  tagShort?: string | null
  thumb?: ReactNode
  /** для фото за курсором: индекс строки */
  index?: number
}

/** Ряд со стрелкой: номер · ОГРОМНОЕ СЛОВО · подпись · ↗ (список форматов) */
export function RowLink({ href, num, word, tag, tagShort, thumb, index }: Props) {
  return (
    <Link href={href} className="row-link" data-index={index}>
      {num && <span className="mono row-link__num">{num}</span>}
      {/* Миниатюра только если есть фото: пустой серый квадрат выглядит как сломанная картинка */}
      {thumb && (
        <span className="row-link__thumb" aria-hidden="true">
          {thumb}
        </span>
      )}
      <span className="row-link__body">
        <span className="t-format row-link__word">{caps(word)}</span>
        {(tagShort || tag) && <span className="mono row-link__tag only-m">{tagShort || tag}</span>}
      </span>
      {tag && <span className="mono row-link__tag hide-s">{tag}</span>}
      <span className="row-link__arrow">
        <ArrowDiag size={40} />
      </span>
    </Link>
  )
}
