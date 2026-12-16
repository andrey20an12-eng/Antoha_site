'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, type ReactNode } from 'react'

import type { ResolvedLink } from '@/lib/links'

import { Close } from './ui/Icons'

/** Пункты меню на компьютере; текущая страница отмечается для экранных дикторов и подчёркиванием */
export function NavLinks({ links }: { links: ResolvedLink[] }) {
  const path = usePathname()
  return (
    <nav className="header__nav hide-s" aria-label="Основное меню">
      {links.map((l) =>
        l.external ? (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label}
          </a>
        ) : (
          <Link key={l.href} href={l.href} aria-current={l.href === path ? 'page' : undefined}>
            {l.label}
          </Link>
        ),
      )}
    </nav>
  )
}

/** Мобильное меню на popover: открывается без скриптов, закрывается по Esc, крестику и при переходе по ссылке */
export function MenuPopover({ logo, closeLabel, children }: { logo: string; closeLabel: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      id="site-menu"
      popover="auto"
      className="menu"
      role="dialog"
      aria-label="Меню"
      ref={ref}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a')) ref.current?.hidePopover()
      }}
    >
      <div className="menu__top">
        <span className="header__logo">{logo}</span>
        <button
          type="button"
          className="round"
          style={{ boxShadow: 'none', border: '1px solid var(--line-strong)' }}
          popoverTarget="site-menu"
          popoverTargetAction="hide"
          aria-label={closeLabel}
        >
          <Close />
        </button>
      </div>
      {children}
    </div>
  )
}
