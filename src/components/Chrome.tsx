import Link from 'next/link'

import type { Footer, Header, Setting } from '@/payload-types'
import { contactLink, resolveLink, type CmsLink as CmsLinkData } from '@/lib/links'

import { MenuPopover, NavLinks } from './ChromeClient'
import { Button } from './ui/Button'
import { CmsLink } from './ui/CmsLink'
import { ContactIcon } from './ui/Icons'

type S = Partial<Setting>

const links = (items: { link?: CmsLinkData | null }[] | null | undefined, s: S) =>
  (items ?? []).map((i) => resolveLink(i.link, s)).filter((l) => l !== null)

/** Плашка срочности над шапкой. Только честный текст из настроек. */
export function UrgencyBar({ settings }: { settings: S }) {
  if (!settings.urgencyEnabled || !settings.urgencyText) return null
  return (
    <p className="urgency mono">
      <span className="dot live" aria-hidden="true" />
      {settings.urgencyText}
    </p>
  )
}

/** Шапка: логотип, строка, меню, кнопка «Свободна ли дата?»; на телефоне — кнопка «Меню». */
export function SiteHeader({ header, settings }: { header: Partial<Header>; settings: S }) {
  const nav = links(header.nav, settings)
  const cta = resolveLink(header.cta, settings)
  const logo = header.logoText || settings.siteName || 'Антон Лешко'
  return (
    <header className="header pad">
      <Link href="/" className="header__logo">
        {logo}
      </Link>
      {header.tagline && <span className="mono header__tagline hide-s">{header.tagline}</span>}
      {nav.length > 0 && <NavLinks links={nav} />}
      <Button
        link={cta}
        variant="ink"
        size="sm"
        icon="none"
        pulse={header.ctaPulse ?? true}
        className={`header__cta${nav.length ? '' : ' push-right'}`}
      />
      <button type="button" className="header__menu-btn" popoverTarget="site-menu" aria-haspopup="dialog">
        {header.menuText || 'Меню'}
      </button>
      <MenuPopover logo={logo} closeLabel="Закрыть меню">
        <ul className="menu__list">
          {nav.map((l) => (
            <li key={l.href + l.label}>
              <CmsLink link={l} />
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 32 }}>
          <Button link={cta} variant="accent" size="lg" className="btn--block" />
        </div>
      </MenuPopover>
    </header>
  )
}

/** Подвал: подпись, ссылки связи, реквизиты и политика */
export function SiteFooter({ footer, settings }: { footer: Partial<Footer>; settings: S }) {
  const items = links(footer.links, settings)
  const policy = resolveLink(footer.policy, settings)
  const legal = footer.showLegal !== false && settings.legalName
    ? [settings.legalName, settings.inn && `ИНН ${settings.inn}`, settings.ogrnip && `ОГРНИП ${settings.ogrnip}`]
        .filter(Boolean)
        .join(', ')
    : ''
  return (
    <footer className="footer pad">
      {footer.copyright && <span className="mono mono--muted">{footer.copyright}</span>}
      {items.length > 0 && (
        <nav aria-label="Связь" className="mono footer__links">
          {items.map((l) => (
            <CmsLink key={l.href} link={l} />
          ))}
        </nav>
      )}
      {(legal || policy) && (
        <span className="mono mono--muted footer__legal">
          {legal}
          {legal && policy && ' · '}
          <CmsLink link={policy} />
        </span>
      )}
    </footer>
  )
}

/** Панель связи на телефоне: до трёх круглых кнопок и большая кнопка заявки */
export function ContactBar({ settings }: { settings: S }) {
  const bar = settings.contactBar
  if (bar?.show === false) return null
  const icons = (bar?.icons ?? ['telegram', 'phone'])
    .map((k) => ({ kind: k, link: contactLink(k, settings) }))
    .filter((i) => i.link)
  const main = resolveLink(bar?.main, settings)
  if (!icons.length && !main) return null
  const aria: Record<string, string> = {
    telegram: 'Написать в Telegram',
    channel: 'Telegram-канал',
    phone: 'Позвонить',
    vk: 'Написать во VK',
    max: 'Написать в MAX',
    email: 'Написать на почту',
  }
  return (
    <nav className="contact-bar" aria-label="Быстрая связь">
      {icons.map((i) => (
        <CmsLink key={i.kind} link={i.link} className="contact-bar__icon" aria-label={aria[i.kind] ?? i.kind}>
          <ContactIcon kind={i.kind} />
        </CmsLink>
      ))}
      {main && <CmsLink link={main} className="contact-bar__main" />}
    </nav>
  )
}
