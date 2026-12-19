import Link from 'next/link'

import { CodeText } from '@/components/CodeWords'
import { asMedia, MediaImg } from '@/components/MediaImg'
import { Placeholder } from '@/components/Placeholder'
import { Button } from '@/components/ui/Button'
import { CmsLink } from '@/components/ui/CmsLink'
import { ArrowDiag } from '@/components/ui/Icons'
import { Marquee } from '@/components/ui/Marquee'
import { Mono, SectionHead } from '@/components/ui/Mono'
import { RowLink } from '@/components/ui/RowLink'
import { eventTypeLabel } from '@/fields/options'
import {
  getCaptchaKey,
  getDateStatuses,
  getFeaturedReview,
  getHomeServices,
  getMarqueeClients,
  getStripEvent,
} from '@/lib/cms'
import { dateTime, dayFull, dayKey, dayShort, monthYear, nextWeekdays } from '@/lib/dates'
import { resolveLink } from '@/lib/links'
import type { Client, Event, Media, Review, Service } from '@/payload-types'

import { CursorPhotos, DateCheckClient, HallMeter, HeroMedia, RotatingWord, ShowreelPlayer, type DateItem } from './client'
import type { BlockCtx, BlockOf } from './types'
import { caps } from '@/lib/caps'

const obj = <T,>(v: unknown): T | null => (v && typeof v === 'object' ? (v as T) : null)
const src = (m: unknown) => {
  const x = asMedia(m)
  return x?.url ? { url: x.url, type: x.mimeType } : null
}

/* ───────── Первый экран с видео ───────── */
export function HeroVideo({ b, ctx }: { b: BlockOf<'heroVideo'>; ctx: BlockCtx }) {
  const s = ctx.settings
  const H = ctx.first ? 'h1' : 'h2'
  const words = (b.rotatingWords ?? []).map((w) => w.word).filter(Boolean)
  const posterMedia = asMedia(b.poster)
  return (
    <section id={b.anchor || undefined} className="hero-v pad section">
      <H className="hero-v__title rise">
        {(b.eyebrow || b.eyebrowMobile) && (
          <span className="mono mono--muted hero-v__eyebrow">
            <span className="dot" aria-hidden="true" />
            <span className={b.eyebrowMobile ? 'only-d' : undefined}>
              {b.eyebrow}
              {words.length > 0 && (
                <>
                  {' '}
                  <RotatingWord words={words} />
                </>
              )}
            </span>
            {/* Короткий вариант для телефона — через CSS, чтобы H1 не повторял надзаголовок дважды */}
            {b.eyebrowMobile && <span className="only-m css-text" data-text={b.eyebrowMobile} />}
          </span>
        )}
        <span className="t-hero">{caps(b.title)}</span>
      </H>
      <div className="hero-v__row rise rise--2">
        <div className="hero-v__text">
          {b.subtitle && (
            <p className="t-lead">
              <CodeText text={b.subtitle} words={ctx.words} />
            </p>
          )}
          <div className="hero-v__actions only-d">
            <Button link={resolveLink(b.primary, s)} variant="accent" size="lg" />
            <CmsLink link={resolveLink(b.secondary, s)} className="link-line" />
          </div>
        </div>
        <HeroMedia
          video={src(b.video)}
          videoMobile={src(b.videoMobile)}
          posterUrl={posterMedia?.url}
          poster={posterMedia ? <MediaImg media={posterMedia} fill priority sizes="(max-width: 720px) 100vw, 65vw" /> : null}
          showSound={b.showSound !== false}
          offText={b.soundOffText}
          onText={b.soundOnText}
          empty={
            <>
              <HallMeter />
              <Placeholder draft={ctx.draft} inFrame>
                видео 8–12 секунд, ч/б, светлый ключ
              </Placeholder>
            </>
          }
        />
      </div>
    </section>
  )
}

/* ───────── Список форматов ───────── */
export async function FormatsList({ b, ctx }: { b: BlockOf<'formatsList'>; ctx: BlockCtx }) {
  const services =
    b.source === 'manual'
      ? (b.services ?? []).map((x) => obj<Service>(x)).filter((x): x is Service => Boolean(x?.slug))
      : await getHomeServices()
  if (!services.length) return <Placeholder draft={ctx.draft}>отметьте услуги «Показывать на главной»</Placeholder>
  const photos = services.map((sv) =>
    asMedia(sv.hoverImage) ? <MediaImg key={sv.id} media={sv.hoverImage} fill sizes="280px" /> : null,
  )
  return (
    <section id={b.anchor || undefined} className="pad section" style={{ paddingTop: 40 }}>
      <SectionHead label={b.label} hint={b.hint} />
      <CursorPhotos photos={photos}>
        <div className="rows">
          {services.map((sv, i) => (
            <RowLink
              key={sv.id}
              index={i}
              href={`/${sv.slug}`}
              num={String(i + 1).padStart(2, '0')}
              word={sv.listName || sv.title}
              tag={sv.tag}
              tagShort={sv.tagShort}
              thumb={asMedia(sv.hoverImage) ? <MediaImg media={sv.hoverImage} fill sizes="56px" /> : null}
            />
          ))}
        </div>
      </CursorPhotos>
      {b.more && (
        <p className={`mono mono--muted formats__more${b.moreMobile ? ' only-d' : ''}`}>{b.more}</p>
      )}
      {b.moreMobile && <p className="mono mono--muted formats__more only-m">{b.moreMobile}</p>}
    </section>
  )
}

/* ───────── Фраза крупно ───────── */
export function Statement({ b, ctx }: { b: BlockOf<'statement'>; ctx: BlockCtx }) {
  return (
    <section id={b.anchor || undefined} className="pad statement">
      <p className="t-statement reveal">
        <CodeText text={b.text} words={ctx.words} />
        {b.muted && <span className="t-muted"> {b.muted}</span>}
      </p>
    </section>
  )
}

/* ───────── Бегущая строка клиентов ───────── */
export async function ClientsMarquee({ b, ctx }: { b: BlockOf<'clientsMarquee'>; ctx: BlockCtx }) {
  const clients =
    b.source === 'manual'
      ? (b.clients ?? []).map((x) => obj<Client>(x)).filter((c): c is Client => Boolean(c?.publicAllowed))
      : await getMarqueeClients()
  if (!clients.length) {
    return <Placeholder draft={ctx.draft}>клиенты с отметкой «есть согласие показывать публично»</Placeholder>
  }
  return (
    <section id={b.anchor || undefined} className="section clients">
      <div className="only-d">
        <Marquee items={clients.map((c) => c.name)} label={b.label || undefined} />
      </div>
      <div className="only-m">
        <Marquee items={clients.map((c) => c.shortName || c.name)} label={b.label || undefined} />
      </div>
      {(b.label || b.caption) && (
        <div className="pad clients__foot">
          {b.label && <Mono>{b.label}</Mono>}
          {b.caption && <Mono className={b.captionMobile ? 'only-d' : undefined}>{b.caption}</Mono>}
          {b.captionMobile && <Mono className="only-m">{b.captionMobile}</Mono>}
        </div>
      )}
    </section>
  )
}

/* ───────── Шоурил и главный отзыв ───────── */
const reviewCaption = (r: Review) =>
  [r.author, eventTypeLabel(r.eventType)?.toLowerCase(), r.eventDate ? monthYear(r.eventDate) : null]
    .filter(Boolean)
    .join(', ')

export async function Showreel({ b, ctx }: { b: BlockOf<'showreel'>; ctx: BlockCtx }) {
  const s = ctx.settings
  const review =
    b.reviewMode === 'none'
      ? null
      : b.reviewMode === 'manual'
        ? obj<Review>(b.review)
        : await getFeaturedReview()
  // Непроверенный отзыв не показываем, даже если его выбрали вручную
  const r = review && review.verified && review.published ? review : null
  const hasVideo = b.videoSource === 'upload' ? Boolean(src(b.video)) : Boolean(b.embedUrl)
  const all = resolveLink(b.allReviews, s)
  if (!hasVideo && !r && !ctx.draft) return null
  const quote = r ? r.quote || (r.text.length > 140 ? `${r.text.slice(0, 137).trimEnd()}…` : r.text) : null
  return (
    <section id={b.anchor || undefined} className="pad section">
      {hasVideo ? (
        <ShowreelPlayer
          embedUrl={b.videoSource === 'embed' ? b.embedUrl : null}
          file={b.videoSource === 'upload' ? src(b.video) : null}
          poster={asMedia(b.poster) ? <MediaImg media={b.poster} fill sizes="100vw" /> : null}
          buttonText={b.buttonText}
          title={b.buttonText || 'Видео с праздников'}
        />
      ) : ctx.draft ? (
        <div className="frame showreel__frame">
          <Placeholder draft inFrame>
            шоурил 60 секунд — ссылка на VK Видео или Rutube
          </Placeholder>
        </div>
      ) : null}
      <div className="showreel__foot" style={hasVideo || ctx.draft ? undefined : { marginTop: 0 }}>
        {quote ? (
          <figure className="showreel__quote">
            <blockquote className="t-quote">«{quote}»</blockquote>
            <figcaption className="mono mono--muted">
              {reviewCaption(r!)}
              {all && (
                <span className="only-m">
                  {' · '}
                  <CmsLink link={all} className="link-u">
                    {all.label.toLowerCase()}
                  </CmsLink>
                </span>
              )}
            </figcaption>
          </figure>
        ) : (
          <Placeholder draft={ctx.draft}>главный отзыв — отметьте реальный отзыв «Главный»</Placeholder>
        )}
        <Button link={all} variant="outline" icon="diag" className="only-d" />
      </div>
    </section>
  )
}

/* ───────── Как я работаю ───────── */
export function Process({ b, ctx }: { b: BlockOf<'process'>; ctx: BlockCtx }) {
  const steps = b.steps ?? []
  if (!steps.length) return null
  return (
    <section id={b.anchor || undefined} className="pad section">
      {b.label && <Mono>{b.label}</Mono>}
      {b.heading && <h2 className="t-format reveal" style={{ margin: '20px 0 8px' }}>{caps(b.heading)}</h2>}
      <ol className="steps" style={{ marginTop: 28 }}>
        {steps.map((st, i) => (
          <li key={st.id ?? i} className={`steps__item${b.highlightLast !== false && i === steps.length - 1 ? ' steps__item--accent' : ''}`}>
            <span className="mono steps__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="t-step">{st.title}</span>
            {st.text && (
              <span className={`steps__text${st.textMobile ? ' only-d' : ''}`}>
                <CodeText text={st.text} words={ctx.words} />
              </span>
            )}
            {st.textMobile && <span className="steps__text only-m">{st.textMobile}</span>}
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ───────── Проверка даты + заявка ───────── */
const weekdayName: Record<string, string> = { '5': 'Пятница', '6': 'Суббота', '0': 'Воскресенье' }

export async function DateCheck({ b, ctx }: { b: BlockOf<'dateCheck'>; ctx: BlockCtx }) {
  const s = ctx.settings
  const keys = nextWeekdays(Number(b.weekday ?? 6), b.count ?? 6)
  const from = new Date(`${keys[0]}T00:00:00Z`).getTime() - 864e5
  const to = new Date(`${keys[keys.length - 1]}T00:00:00Z`).getTime() + 2 * 864e5
  const [statuses, captchaKey] = await Promise.all([
    getDateStatuses(new Date(from).toISOString(), new Date(to).toISOString()),
    getCaptchaKey(),
  ])
  const byDay = new Map(statuses.map((d) => [dayKey(d.date), d.status]))
  const dates: DateItem[] = keys.map((k) => ({
    key: k,
    day: dayShort(k),
    full: dayFull(k),
    state: byDay.get(k) ?? 'free',
  }))
  const thankYou = obj<{ slug?: string }>(s.form?.thankYouPage)?.slug
  const alt = resolveLink(b.altLink, s)
  const lines = (b.heading ?? '').split('\n')
  return (
    <section id={b.anchor || undefined} className="pad">
      <div className="haze datecheck">
        {b.label && <Mono>{b.label}</Mono>}
        <h2 className="t-display datecheck__title reveal">
          {lines.map((l, i) => (
            <span key={i}>
              {i > 0 && <br className="only-d" />}
              {i > 0 && <span className="only-m"> </span>}
              {caps(l)}
            </span>
          ))}
        </h2>
        <DateCheckClient
          dates={dates}
          datesLabel={b.datesLabel}
          texts={{
            weekdayLabel: weekdayName[b.weekday ?? '6'] ?? '',
            labels: { free: b.freeLabel || 'свободно', hold: b.holdLabel || 'бронь', busy: b.busyLabel || 'занято' },
            hint: b.hintText,
            free: b.freeText,
            hold: b.holdText,
            busy: b.busyText,
          }}
          showForm={b.showForm !== false}
          formConfig={s.form}
          defaultType={ctx.service?.eventType}
          thankYouHref={thankYou ? `/${thankYou}` : null}
          aside={alt ? <CmsLink link={alt} className="link-line link-line--ink" /> : null}
          captchaKey={captchaKey}
        />
      </div>
    </section>
  )
}

/* ───────── Ближайшее событие ───────── */
export async function EventStrip({ b, ctx }: { b: BlockOf<'eventStrip'>; ctx: BlockCtx }) {
  const manual = b.source === 'manual' ? obj<Event>(b.event) : null
  const ev = manual && manual._status === 'published' && new Date(manual.startsAt) > new Date() ? manual : b.source === 'manual' ? null : await getStripEvent()
  if (!ev) return <Placeholder draft={ctx.draft}>будущее событие в «Афише» с галочкой «Полоской на главной»</Placeholder>
  return (
    <Link href={`/afisha/${ev.slug}`} id={b.anchor || undefined} className="event-strip pad">
      {b.label && (
        <Mono tone="accent" dot="live">
          {b.label}
        </Mono>
      )}
      <span className="event-strip__title">{ev.title}</span>
      <Mono>{[dateTime(ev.startsAt), ev.venue].filter(Boolean).join(' · ')}</Mono>
      {b.ctaText && (
        <span className="event-strip__go">
          {b.ctaText}
          <ArrowDiag size={16} />
        </span>
      )}
    </Link>
  )
}

/* ───────── Галерея ───────── */
export function Gallery({ b }: { b: BlockOf<'gallery'>; ctx: BlockCtx }) {
  const imgs = (b.images ?? []).filter((x) => asMedia(x.image))
  if (!imgs.length) return null
  return (
    <section id={b.anchor || undefined} className="pad section">
      <SectionHead label={b.label} />
      {b.heading && <h2 className="t-format reveal" style={{ marginBottom: 32 }}>{caps(b.heading)}</h2>}
      <div className={`gallery gallery--${b.layout ?? 'grid'}`}>
        {imgs.map((x, i) => {
          const m = asMedia(x.image) as Media
          return (
            <figure key={x.id ?? i} className="gallery__item">
              <div className="frame" style={{ aspectRatio: m.width && m.height ? `${m.width} / ${m.height}` : '4 / 5' }}>
                <MediaImg
                  media={m}
                  fill
                  bw={b.grayscale !== false}
                  sizes={b.layout === 'feature' && i === 0 ? '(max-width: 720px) 100vw, 66vw' : '(max-width: 720px) 100vw, 33vw'}
                />
              </div>
              {(x.caption || m.credit) && (
                <figcaption className="mono mono--muted">{[x.caption, m.credit].filter(Boolean).join(' · ')}</figcaption>
              )}
            </figure>
          )
        })}
      </div>
    </section>
  )
}

