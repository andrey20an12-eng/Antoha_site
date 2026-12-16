import type { ServerProps } from 'payload'

import { eventTypeLabel } from '@/fields/options'

const TZ = 'Asia/Yekaterinburg' // Челябинск

const dayKey = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: TZ })
const dayLabel = (d: Date) => d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', timeZone: TZ })

/** Ближайшие n суббот по челябинскому времени */
const nextSaturdays = (n: number) => {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: TZ }))
  const add = (6 - now.getDay() + 7) % 7 || 7
  return Array.from({ length: n }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + add + i * 7, 12))
}

const statusView = {
  busy: { text: 'занята', bg: 'var(--theme-elevation-150)', fg: 'var(--theme-elevation-500)', strike: true },
  hold: { text: 'бронь', bg: '#FFF4D6', fg: '#7A5B00', strike: false },
  free: { text: 'свободна', bg: '#E8EAFF', fg: '#2F3CFF', strike: false },
} as const

const card: React.CSSProperties = {
  border: '1px solid var(--theme-elevation-150)',
  borderRadius: 8,
  padding: '20px 22px',
  background: 'var(--theme-elevation-0)',
  minWidth: 0,
}
const mono: React.CSSProperties = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 11,
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  color: 'var(--theme-elevation-500)',
}

/** Стартовая панель: что важно Антону, когда он открывает админку */
export async function Dashboard({ payload }: ServerProps) {
  const sats = nextSaturdays(8)
  const [leads, newCount, dates] = await Promise.all([
    payload.find({
      collection: 'leads',
      where: { status: { equals: 'new' } },
      sort: '-createdAt',
      limit: 5,
      depth: 0,
    }),
    payload.count({ collection: 'leads', where: { status: { equals: 'new' } } }),
    payload.find({
      collection: 'dates',
      where: {
        and: [
          { date: { greater_than_equal: new Date(sats[0].getTime() - 864e5).toISOString() } },
          { date: { less_than_equal: new Date(sats[sats.length - 1].getTime() + 864e5).toISOString() } },
        ],
      },
      limit: 50,
      depth: 0,
    }),
  ])
  const byDay = new Map(dates.docs.map((d) => [dayKey(new Date(d.date)), d]))
  const admin = payload.config.routes.admin

  return (
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', marginBottom: 32 }}>
      <section style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
          <span style={mono}>Новые заявки</span>
          <a href={`${admin}/collections/leads`} style={{ fontSize: 13 }}>
            Все заявки →
          </a>
        </div>
        <p style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-.04em', margin: '8px 0 12px', lineHeight: 1 }}>
          {newCount.totalDocs}
        </p>
        {leads.docs.length ? (
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {leads.docs.map((l) => (
              <li key={l.id} style={{ borderTop: '1px solid var(--theme-elevation-100)', padding: '8px 0' }}>
                <a href={`${admin}/collections/leads/${l.id}`} style={{ display: 'flex', gap: 10, textDecoration: 'none' }}>
                  <strong>{l.name}</strong>
                  <span style={{ color: 'var(--theme-elevation-500)' }}>
                    {[eventTypeLabel(l.eventType), l.date ? dayLabel(new Date(l.date)) : null].filter(Boolean).join(' · ')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: 'var(--theme-elevation-500)', margin: 0 }}>Новых заявок нет.</p>
        )}
      </section>

      <section style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
          <span style={mono}>Ближайшие субботы</span>
          <a href={`${admin}/collections/dates/create`} style={{ fontSize: 13 }}>
            Отметить дату →
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6, marginTop: 14 }}>
          {sats.map((d) => {
            const rec = byDay.get(dayKey(d))
            const v = statusView[rec?.status ?? 'free']
            const href = rec ? `${admin}/collections/dates/${rec.id}` : `${admin}/collections/dates/create`
            return (
              <a
                key={d.toISOString()}
                href={href}
                title={rec?.note ?? undefined}
                style={{ borderRadius: 8, padding: '8px 10px', background: v.bg, color: v.fg, textDecoration: 'none' }}
              >
                <span style={{ display: 'block', fontWeight: 600, textDecoration: v.strike ? 'line-through' : 'none' }}>
                  {dayLabel(d)}
                </span>
                <span style={{ ...mono, color: 'inherit', fontSize: 10 }}>{v.text}</span>
              </a>
            )
          })}
        </div>
        <p style={{ color: 'var(--theme-elevation-500)', margin: '12px 0 0', fontSize: 13 }}>
          Неотмеченная суббота на сайте показывается свободной.
        </p>
      </section>

      <section style={card}>
        <span style={mono}>Быстрые действия</span>
        <ul style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: 8 }}>
          <li>
            <a href="/" target="_blank" rel="noreferrer">
              Открыть сайт ↗
            </a>
          </li>
          <li>
            <a href={`${admin}/globals/home`}>Изменить главную</a>
          </li>
          <li>
            <a href={`${admin}/collections/reviews/create`}>Добавить отзыв</a>
          </li>
          <li>
            <a href={`${admin}/collections/events/create`}>Добавить событие в афишу</a>
          </li>
          <li>
            <a href={`${admin}/globals/settings`}>Телефон, Telegram, цвет акцента</a>
          </li>
        </ul>
      </section>
    </div>
  )
}

/** Ссылка «Открыть сайт» внизу бокового меню */
export function OpenSiteLink() {
  return (
    <a href="/" target="_blank" rel="noreferrer" style={{ display: 'block', margin: '16px 0 0', fontSize: 13 }}>
      Открыть сайт ↗
    </a>
  )
}
