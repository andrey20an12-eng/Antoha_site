import Link from 'next/link'

import { ContactLinks, tgLink } from '@/components/Chrome'
import { CodeText } from '@/components/CodeWords'
import { EveningTimeline } from '@/components/EveningTimeline'
import { JsonLd } from '@/components/JsonLd'
import { LeadForm } from '@/components/LeadForm'
import { asMedia, MediaImg } from '@/components/MediaImg'
import { getClients, getHome, getReviews, getServices, getSettings, getUpcomingEvents, siteUrl } from '@/lib/cms'
import { defaults } from '@/lib/defaults'
import { eventTypeLabel } from '@/fields/options'

export const revalidate = 3600

/** Форматы из ТЗ — показываются, пока посадочные услуги не созданы в админке */
const fallbackFormats = [
  { title: 'Свадьба', excerpt: 'Любимый формат. Трогательно там, где надо, и смешно там, где хочется.' },
  { title: 'Корпоратив', excerpt: 'Без кринжа перед коллегами и с таймингом, который не сорвётся.' },
  { title: 'Юбилей и день рождения', excerpt: 'Праздник про человека, а не про конкурсы ради конкурсов.' },
  { title: 'Выпускной', excerpt: 'Для тех, кому уже не нравятся детские сценарии.' },
  { title: 'Гендер-пати', excerpt: 'Интрига до последней секунды и момент, который снимут все.' },
  { title: 'Игры', excerpt: 'Мафия, «Бункер», «Что? Где? Когда?», данетки и квиз — от 6 игроков.' },
]

const fmtEventDate = (iso: string) =>
  new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', timeZone: 'Asia/Yekaterinburg' })

export default async function HomePage() {
  const [home, settings, services, clients, reviews, events] = await Promise.all([
    getHome(),
    getSettings(),
    getServices(),
    getClients(),
    getReviews(undefined, 6),
    getUpcomingEvents(3),
  ])

  const words = (home.codeWords?.length ? home.codeWords : defaults.codeWords).map((w) => w.word.toUpperCase())
  const timeline = home.timeline?.length
    ? home.timeline.map((m) => ({ time: m.time, title: m.title, guests: m.guests ?? '', host: m.host ?? '' }))
    : defaults.timeline
  const steps = home.process?.length ? home.process : defaults.process
  const video = asMedia(home.heroVideo)
  const poster = asMedia(home.heroPoster)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Антон Лешко — ведущий мероприятий',
      url: siteUrl,
      telephone: settings.phone || undefined,
      email: settings.email || undefined,
      areaServed: ['Челябинск', 'Челябинская область'],
      founder: { '@type': 'Person', name: 'Антон Лешко', jobTitle: 'Ведущий мероприятий' },
      sameAs: [tgLink(settings.telegramChannel), settings.vk].filter(Boolean),
    },
  ]

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="wrap hero" aria-labelledby="hero-title">
        <div>
          <p className="hero-name">{home.heroEyebrow || 'Антон Лешко'}</p>
          <h1 id="hero-title">{home.heroTitle || defaults.heroTitle}</h1>
          <p className="lead-text">{home.heroSubtitle || defaults.heroSubtitle}</p>
          <div className="hero-actions">
            <Link href="#contact" className="btn btn-primary">
              Проверить свободную дату
            </Link>
            <a href={tgLink(settings.telegram)} className="btn">
              Написать в Telegram
            </a>
          </div>
        </div>
        <div className="arch">
          {video?.url ? (
            <video autoPlay muted loop playsInline preload="metadata" poster={poster?.url ?? undefined} aria-hidden="true">
              <source src={video.url} type={video.mimeType ?? 'video/mp4'} />
            </video>
          ) : poster ? (
            <MediaImg media={poster} priority sizes="(max-width: 820px) 80vw, 40vw" />
          ) : (
            <p className="arch-note">Здесь будет короткое видео с праздника — загружается в админке.</p>
          )}
        </div>
      </section>

      <section id="evening" className="section" aria-labelledby="evening-title">
        <div className="wrap">
          <h2 id="evening-title" className="section-title">
            Как проходит вечер со мной
          </h2>
          <p className="lead-text" style={{ marginBottom: '3rem' }}>
            Сценарий расписан по минутам, но в нём всегда есть место импровизации. Хороший вечер — это когда гости не
            замечают ни одной накладки.
          </p>
          <EveningTimeline moments={timeline} words={words} />
        </div>
      </section>

      <section id="formats" className="section" aria-labelledby="formats-title">
        <div className="wrap">
          <h2 id="formats-title" className="section-title">
            Что я веду
          </h2>
          <ul className="programme">
            {(services.length ? services : fallbackFormats).map((s) => {
              const content = (
                <>
                  <h3>{s.title}</h3>
                  <p>{s.excerpt}</p>
                </>
              )
              return (
                <li key={s.title}>
                  {'slug' in s && s.slug ? (
                    <Link className="programme-row" href={`/${s.slug}`}>
                      {content}
                    </Link>
                  ) : (
                    <div className="programme-row">{content}</div>
                  )}
                </li>
              )
            })}
          </ul>
          <p className="muted" style={{ marginTop: '1.5rem' }}>
            Под ключ: диджей, украшение шарами, фотозона, фото- и видеосъёмка. Есть подарочные сертификаты.
          </p>
        </div>
      </section>

      {clients.length > 0 && (
        <section className="section" aria-labelledby="clients-title">
          <div className="wrap">
            <h2 id="clients-title" className="section-title">
              Мне доверяли праздники
            </h2>
            <div className="logos">
              {clients.map((c) =>
                asMedia(c.logo) ? (
                  <MediaImg key={c.id} media={c.logo} sizes="160px" />
                ) : (
                  <span key={c.id} className="logo-name">
                    {c.name}
                  </span>
                ),
              )}
            </div>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="section" aria-labelledby="reviews-title">
          <div className="wrap">
            <h2 id="reviews-title" className="section-title">
              Что говорят после праздника
            </h2>
            <div className="quotes">
              {reviews.map((r) => (
                <figure className="quote" key={r.id}>
                  <blockquote>{r.text}</blockquote>
                  <figcaption>
                    {r.author}
                    {r.eventType && <>, {eventTypeLabel(r.eventType).toLowerCase()}</>}
                    {r.sourceUrl && (
                      <>
                        {' '}
                        (<a href={r.sourceUrl}>оригинал</a>)
                      </>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="process-title">
        <div className="wrap">
          <h2 id="process-title" className="section-title">
            От заявки до праздника
          </h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                {s.text && (
                  <p>
                    <CodeText text={s.text} words={words} />
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {events.length > 0 && (
        <section className="section" aria-labelledby="afisha-title">
          <div className="wrap">
            <h2 id="afisha-title" className="section-title">
              Скоро: мои события
            </h2>
            <ul className="events">
              {events.map((e) => (
                <li key={e.id}>
                  <Link className="event-row" href={`/afisha/${e.slug}`}>
                    <span className="event-date">{fmtEventDate(e.startsAt)}</span>
                    <span>
                      <h3>{e.title}</h3>
                      {e.venue && <p>{e.venue}</p>}
                    </span>
                    {e.price && <span>{e.price}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="contact" className="section" aria-labelledby="contact-title">
        <div className="wrap contact">
          <div>
            <h2 id="contact-title" className="section-title">
              Проверим, свободна ли ваша дата?
            </h2>
            <p className="lead-text">
              Выберите дату — сразу покажу, свободна ли она. Оставьте контакт, и я отвечу в течение дня.
            </p>
            <ContactLinks settings={settings} />
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  )
}
