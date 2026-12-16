import Link from 'next/link'
import type { ReactNode } from 'react'

import type { ResolvedLink } from '@/lib/links'

type Props = {
  link: ResolvedLink | null
  className?: string
  children?: ReactNode
  'aria-label'?: string
}

/**
 * Ссылка из админки. Внутренние адреса — через <Link> (с переходом между страницами),
 * внешние — обычным <a> в новой вкладке. Пустая ссылка не рисуется вовсе.
 */
export function CmsLink({ link, className, children, ...aria }: Props) {
  if (!link) return null
  const content = children ?? link.label
  if (link.external) {
    return (
      <a href={link.href} className={className} target="_blank" rel="noopener noreferrer" {...aria}>
        {content}
      </a>
    )
  }
  if (/^(tel:|mailto:|#)/.test(link.href)) {
    return (
      <a href={link.href} className={className} {...aria}>
        {content}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className} {...aria}>
      {content}
    </Link>
  )
}
