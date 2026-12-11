import type { Metadata } from 'next'
import Link from 'next/link'

import { getPastEvents, getUpcomingEvents } from '@/lib/cms'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Афиша: фейковая свадьба, «Городской дозор» и игры в Челябинске',
  description: 'Ближайшие события Антона Лешко в Челябинске: тематические вечера, квесты и игры. Регистрация онлайн.',
  alternates: { canonical: '/afisha' },
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', timeZone: 'Asia/Yekaterinburg' })

export default async function AfishaPage() {
  const [upcoming, past] = await Promise.all([getUpcomingEvents(20), getPastEvents()])
  return (
    <>
      <section className="wrap page-hero">
        <h1>Афиша</h1>
        <p className="lead-text">
          Мои собственные события: фейковые свадьбы, «Городской дозор» и игровые вечера. Приходите участником — заодно
          посмотрите, как я веду.
        </p>
      </section>
      <section className="wrap section" style={{ paddingTop: 0 }}>
        {upcoming.length ? (
          <ul className="events">
            {upcoming.map((e) => (
              <li key={e.id}>
                <Link className="event-row" href={`/afisha/${e.slug}`}>
                  <span className="event-date">{fmt(e.startsAt)}</span>
                  <span>
                    <h3>{e.title}</h3>
                    {e.venue && <p>{e.venue}</p>}
                  </span>
                  {e.price && <span>{e.price}</span>}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="lead-text">
            Ближайшие даты появятся здесь. Чтобы не пропустить, подпишитесь на{' '}
            <a href="https://t.me/leshkoA">канал в Telegram</a>.
          </p>
        )}
        {past.length > 0 && (
          <>
            <h2 className="section-title" style={{ marginTop: '5rem' }}>
              Уже прошли
            </h2>
            <ul className="events">
              {past.map((e) => (
                <li key={e.id}>
                  <Link className="event-row" href={`/afisha/${e.slug}`}>
                    <span className="event-date">{fmt(e.startsAt)}</span>
                    <span>
                      <h3>{e.title}</h3>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  )
}
