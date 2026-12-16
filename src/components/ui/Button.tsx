import type { ReactNode } from 'react'

import type { ResolvedLink } from '@/lib/links'

import { CmsLink } from './CmsLink'
import { ArrowDiag, ArrowRight } from './Icons'

export type ButtonVariant = 'accent' | 'ink' | 'outline' | 'white'
export type ButtonSize = 'sm' | 'md' | 'lg'

export const btnClass = (variant: ButtonVariant = 'accent', size: ButtonSize = 'md', extra = '') =>
  ['btn', `btn--${variant}`, size !== 'md' && `btn--${size}`, extra].filter(Boolean).join(' ')

type Props = {
  link: ResolvedLink | null
  variant?: ButtonVariant
  size?: ButtonSize
  /** arrow — «→» для действий на странице, diag — «↗» для перехода, none — без иконки */
  icon?: 'arrow' | 'diag' | 'none'
  /** пульсирующая точка слева (кнопка «Свободна ли дата?» в шапке) */
  pulse?: boolean
  className?: string
  children?: ReactNode
}

/** Кнопка-пилюля v4. Подпись и адрес — из админки. */
export function Button({ link, variant, size, icon = 'arrow', pulse, className, children }: Props) {
  if (!link) return null
  return (
    <CmsLink link={link} className={btnClass(variant, size, className)}>
      {pulse && <span className="dot live" aria-hidden="true" />}
      {children ?? link.label}
      {icon === 'arrow' && <ArrowRight size={size === 'sm' ? 16 : 18} />}
      {icon === 'diag' && <ArrowDiag size={16} />}
    </CmsLink>
  )
}
