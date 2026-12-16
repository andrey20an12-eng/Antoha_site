import Link from 'next/link'

import type { Setting } from '@/payload-types'
import { defaults } from '@/lib/defaults'

const tgLink = (u?: string | null) => `https://t.me/${(u || defaults.telegram).replace(/^@/, '')}`
const telLink = (p?: string | null) => (p ? `tel:${p.replace(/[^\d+]/g, '')}` : null)

export function Header({ settings }: { settings: Partial<Setting> }) {
  return (
    <>
      {settings.urgencyEnabled && settings.urgencyText && <div className="urgency">{settings.urgencyText}</div>}
      <header className="header">
        <div className="wrap header-inner">
          <Link href="/" className="logo">
            Антон Лешко
          </Link>
          <nav className="nav" aria-label="Основное меню">
            <Link href="/#formats">Форматы</Link>
            <Link href="/#evening">Как проходит вечер</Link>
            <Link href="/afisha">Афиша</Link>
            <Link href="/blog">Блог</Link>
            <Link href="/#contact">Контакты</Link>
          </nav>
          <span className="header-clock" data-clock aria-hidden="true">
            17:00
          </span>
          <Link href="/#contact" className="btn btn-primary">
            Проверить дату
          </Link>
        </div>
      </header>
    </>
  )
}

export function Footer({ settings }: { settings: Partial<Setting> }) {
  const tel = telLink(settings.phone)
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <strong>Антон Лешко</strong>
          <p>Ведущий мероприятий. {settings.workArea || defaults.workArea}.</p>
        </div>
        <div>
          <strong>Связаться</strong>
          <p>
            <a href={tgLink(settings.telegram)}>Telegram</a>
            {tel && (
              <>
                <br />
                <a href={tel}>{settings.phone}</a>
              </>
            )}
            {settings.email && (
              <>
                <br />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </>
            )}
            <br />
            <a href={`https://t.me/${settings.telegramChannel || defaults.telegramChannel}`}>Канал в Telegram</a>
            {settings.vk && (
              <>
                <br />
                <a href={settings.vk}>VK</a>
              </>
            )}
          </p>
        </div>
        <div>
          <strong>Документы</strong>
          <p>
            {settings.legalName && (
              <>
                {settings.legalName}
                {settings.inn && <>, ИНН {settings.inn}</>}
                {settings.ogrnip && <>, ОГРНИП {settings.ogrnip}</>}
                <br />
              </>
            )}
            Работаю по договору с предоплатой.
            {settings.payments && (
              <>
                <br />
                Оплата: {settings.payments}
              </>
            )}
            <br />
            <Link href="/privacy">Политика конфиденциальности</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

export function StickyBar({ settings }: { settings: Partial<Setting> }) {
  const tel = telLink(settings.phone)
  return (
    <nav className="sticky-bar" aria-label="Быстрая связь">
      <a href={tgLink(settings.telegram)}>Telegram</a>
      {tel && <a href={tel}>Позвонить</a>}
      <Link href="/#contact" className="is-main">
        Заявка
      </Link>
    </nav>
  )
}

export function ContactLinks({ settings }: { settings: Partial<Setting> }) {
  const tel = telLink(settings.phone)
  return (
    <div className="contact-links">
      <a href={tgLink(settings.telegram)}>Написать в Telegram</a>
      {tel && <a href={tel}>{settings.phone}</a>}
      {settings.max && <a href={settings.max}>MAX / WhatsApp</a>}
    </div>
  )
}

export { tgLink }
