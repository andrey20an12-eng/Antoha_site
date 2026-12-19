import { RichText } from '@payloadcms/richtext-lexical/react'

import { CodeText } from '@/components/CodeWords'
import { LeadForm } from '@/components/LeadForm'
import { asMedia, MediaImg } from '@/components/MediaImg'
import { Placeholder } from '@/components/Placeholder'
import { Button } from '@/components/ui/Button'
import { Mono, SectionHead } from '@/components/ui/Mono'
import { VideoEmbed } from '@/components/VideoEmbed'
import { eventTypeLabel } from '@/fields/options'
import { getCaptchaKey, getPackagesFor, getReviews } from '@/lib/cms'
import { monthYear } from '@/lib/dates'
import { resolveLink } from '@/lib/links'
import type { Package, Review } from '@/payload-types'

import type { BlockCtx, BlockOf } from './types'
import { caps } from '@/lib/caps'

// Те же подписи, что в админке у поля «Где оставлен»
const sourceLabel: Record<string, string> = {
  yandex: 'Яндекс Карты',
  '2gis': '2ГИС',
  gorko: 'Горько',
  vk: 'VK',
  telegram: 'Telegram',
  direct: 'видео',
}

const obj = <T,>(v: unknown): T | null => (v && typeof v === 'object' ? (v as T) : null)

/* ───────── Первый экран с фото (посадочные) ───────── */
export function Hero({ b, ctx }: { b: BlockOf<'hero'>; ctx: BlockCtx }) {
  const H = ctx.first ? 'h1' : 'h2'
  const hasImage = Boolean(asMedia(b.image))
  return (
    // Нет фото — нет пустой рамки: текст на всю ширину (подсказка про фото — только в предпросмотре)
    <section id={b.anchor || undefined} className={`hero-p pad section${hasImage || ctx.draft ? '' : ' hero-p--solo'}`}>
      <div className="hero-p__text rise">
        {b.eyebrow && (
          <Mono dot className="hero-p__eyebrow">
            {b.eyebrow}
          </Mono>
        )}
        <H className="t-display">{caps(b.heading)}</H>
        {b.subheading && (
          <p className="t-lead">
            <CodeText text={b.subheading} words={ctx.words} />
          </p>
        )}
        <Button link={resolveLink(b.primary, ctx.settings)} variant="accent" size="lg" />
      </div>
      {(hasImage || ctx.draft) && (
        <div className="frame frame--4x5 hero-p__media rise rise--2">
          {hasImage ? (
            <MediaImg media={b.image} fill priority sizes="(max-width: 720px) 100vw, 40vw" />
          ) : (
            <Placeholder draft={ctx.draft} inFrame>
              ч/б фото с этого формата, вертикальное
            </Placeholder>
          )}
        </div>
      )}
    </section>
  )
}

/* ───────── Страхи клиента ───────── */
export function Pains({ b, ctx }: { b: BlockOf<'pains'>; ctx: BlockCtx }) {
  const items = b.items ?? []
  if (!items.length) return null
  return (
    <section id={b.anchor || undefined} className="pad section">
      <SectionHead label={b.label} />
      {b.heading && <h2 className="t-format reveal section__title">{caps(b.heading)}</h2>}
      <ol className="pains">
        {items.map((it, i) => (
          <li key={it.id ?? i} className="pains__item">
            <span className="mono mono--muted">{String(i + 1).padStart(2, '0')}</span>
            <span className="pains__fear">{it.title}</span>
            {it.answer && (
              <span className="pains__answer">
                <CodeText text={it.answer} words={ctx.words} />
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ───────── Текст ───────── */
export function Content({ b }: { b: BlockOf<'content'>; ctx: BlockCtx }) {
  if (!b.body && !b.heading) return null
  return (
    <section id={b.anchor || undefined} className="pad section content">
      <SectionHead label={b.label} />
      <div className="content__grid">
        {b.heading && <h2 className="t-format reveal">{caps(b.heading)}</h2>}
        {b.body && <RichText data={b.body} className="prose" />}
      </div>
    </section>
  )
}

/* ───────── Видео по ссылке ───────── */
export function Video({ b }: { b: BlockOf<'video'>; ctx: BlockCtx }) {
  return (
    <section id={b.anchor || undefined} className="pad section">
      <SectionHead label={b.label} />
      {b.heading && <h2 className="t-format reveal section__title">{caps(b.heading)}</h2>}
      <VideoEmbed url={b.url} poster={asMedia(b.poster)?.url} title={b.caption || b.heading} />
      {b.caption && <p className="mono mono--muted" style={{ marginTop: 14 }}>{b.caption}</p>}
    </section>
  )
}

/* ───────── Отзывы ───────── */
export async function Reviews({ b, ctx }: { b: BlockOf<'reviews'>; ctx: BlockCtx }) {
  const picked = (b.reviews ?? []).map((x) => obj<Review>(x)).filter((r): r is Review => Boolean(r))
  const list = (picked.length ? picked : await getReviews(ctx.service?.eventType ?? undefined, 6)).filter(
    (r) => r.verified && r.published,
  )
  if (!list.length) return <Placeholder draft={ctx.draft}>реальные отзывы с отметками «реальный» и «показывать»</Placeholder>
  return (
    <section id={b.anchor || undefined} className="pad section">
      <SectionHead label={b.label} />
      {b.heading && <h2 className="t-format reveal section__title">{caps(b.heading)}</h2>}
      <div className="reviews">
        {list.map((r) => (
          <figure key={r.id} className="reviews__item">
            <blockquote>{r.text}</blockquote>
            <figcaption className="mono mono--muted">
              {[r.author, r.role || eventTypeLabel(r.eventType)?.toLowerCase(), r.eventDate ? monthYear(r.eventDate) : null]
                .filter(Boolean)
                .join(' · ')}
              {r.sourceUrl && (
                <>
                  {' · '}
                  <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-u">
                    {sourceLabel[r.source] ?? r.source}
                  </a>
                </>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
      <div style={{ marginTop: 32 }}>
        <Button link={resolveLink(b.allReviews, ctx.settings)} variant="outline" icon="diag" />
      </div>
    </section>
  )
}

/* ───────── Пакеты и цены ───────── */
export async function Packages({ b, ctx }: { b: BlockOf<'packages'>; ctx: BlockCtx }) {
  const picked = (b.packages ?? []).map((x) => obj<Package>(x)).filter((p): p is Package => Boolean(p))
  const list = picked.length ? picked : ctx.service ? await getPackagesFor(ctx.service.id) : []
  if (!list.length) return <Placeholder draft={ctx.draft}>пакеты и цены «от» — только реальные</Placeholder>
  return (
    <section id={b.anchor || undefined} className="pad section">
      <SectionHead label={b.label} />
      {b.heading && <h2 className="t-format reveal section__title">{caps(b.heading)}</h2>}
      <div className="packages">
        {list.map((p) => (
          <article key={p.id} className={`packages__item${p.highlighted ? ' is-hl' : ''}`}>
            <h3 className="t-step">{p.title}</h3>
            {p.priceFrom ? (
              <p className="packages__price">от {p.priceFrom.toLocaleString('ru-RU')} ₽</p>
            ) : null}
            {p.priceNote && <p className="mono mono--muted">{p.priceNote}</p>}
            {p.features?.length ? (
              <ul className="packages__list">
                {p.features.map((f, i) => (
                  <li key={f.id ?? i}>{f.text}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
      {b.note && <p className="mono mono--muted" style={{ marginTop: 20 }}>{b.note}</p>}
    </section>
  )
}

/* ───────── Вопросы и ответы ───────── */
export function Faq({ b, ctx }: { b: BlockOf<'faq'>; ctx: BlockCtx }) {
  const items = b.items ?? []
  if (!items.length) return null
  return (
    <section id={b.anchor || undefined} className="pad section">
      <SectionHead label={b.label} />
      {b.heading && <h2 className="t-format reveal section__title">{caps(b.heading)}</h2>}
      <div className="faq">
        {items.map((it, i) => (
          <details key={it.id ?? i} className="faq__item">
            <summary>
              <span>{it.question}</span>
              <span className="faq__plus" aria-hidden="true" />
            </summary>
            <p>
              <CodeText text={it.answer} words={ctx.words} />
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ───────── Призыв к действию ───────── */
export async function Cta({ b, ctx }: { b: BlockOf<'cta'>; ctx: BlockCtx }) {
  const s = ctx.settings
  const captchaKey = b.showForm ? await getCaptchaKey() : null
  const thankYou = obj<{ slug?: string }>(s.form?.thankYouPage)?.slug
  return (
    <section id={b.anchor || undefined} className="pad section">
      <div className={`cta${b.showForm ? ' cta--form' : ''}`}>
        <div className="stack" style={{ gap: 24 }}>
          <h2 className="t-display reveal">{caps(b.heading)}</h2>
          {b.text && (
            <p className="t-lead">
              <CodeText text={b.text} words={ctx.words} />
            </p>
          )}
          <div>
            <Button link={resolveLink(b.button, s)} variant={b.showForm ? 'outline' : 'accent'} size="lg" />
          </div>
        </div>
        {b.showForm && (
          <LeadForm
            config={s.form}
            defaultType={ctx.service?.eventType}
            thankYouHref={thankYou ? `/${thankYou}` : null}
            captchaKey={captchaKey}
          />
        )}
      </div>
    </section>
  )
}
