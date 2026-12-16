import { RichText } from '@payloadcms/richtext-lexical/react'

import { getPackagesFor, getReviews } from '@/lib/cms'
import { defaults } from '@/lib/defaults'
import type { Package, Review, Service } from '@/payload-types'

import { LeadForm } from './LeadForm'
import { MediaImg, mediaUrl } from './MediaImg'
import { VideoEmbed } from './VideoEmbed'

type Block = NonNullable<Service['layout']>[number]

const priceFmt = (n?: number | null) => (n ? `от ${n.toLocaleString('ru-RU')} ₽` : 'Стоимость по запросу')

export async function Blocks({ blocks, service }: { blocks: Block[]; service: Service }) {
  return (
    <>
      {blocks.filter((b) => !b.hidden).map((b, i) => (
        <BlockView key={b.id ?? i} block={b} service={service} first={i === 0} />
      ))}
    </>
  )
}

async function BlockView({ block: b, service, first }: { block: Block; service: Service; first: boolean }) {
  switch (b.blockType) {
    case 'hero': {
      const H = first ? 'h1' : 'h2'
      return (
        <section className="wrap hero">
          <div>
            {b.eyebrow && <p className="muted">{b.eyebrow}</p>}
            <H style={{ fontSize: 'var(--step-5)', lineHeight: 0.98, marginBottom: '1.5rem' }}>{b.heading}</H>
            {b.subheading && <p className="lead-text">{b.subheading}</p>}
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                {b.primary?.label || 'Проверить свободную дату'}
              </a>
            </div>
          </div>
          <div className="arch">{b.image && <MediaImg media={b.image} priority sizes="(max-width: 820px) 80vw, 40vw" />}</div>
        </section>
      )
    }
    case 'pains':
      return (
        <section className="section wrap">
          {b.heading && <h2 className="section-title">{b.heading}</h2>}
          <div className="pains">
            {b.items?.map((it) => (
              <div key={it.id}>
                <h3>{it.title}</h3>
                {it.answer && <p>{it.answer}</p>}
              </div>
            ))}
          </div>
        </section>
      )
    case 'content':
      return (
        <section className="section wrap">
          {b.heading && <h2 className="section-title">{b.heading}</h2>}
          {b.body && <RichText className="prose" data={b.body} />}
        </section>
      )
    case 'process': {
      const steps = b.steps?.length ? b.steps : defaults.process
      return (
        <section className="section wrap">
          {b.heading && <h2 className="section-title">{b.heading}</h2>}
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                {s.text && <p>{s.text}</p>}
              </li>
            ))}
          </ol>
        </section>
      )
    }
    case 'video':
      return (
        <section className="section wrap">
          {b.heading && <h2 className="section-title">{b.heading}</h2>}
          <VideoEmbed url={b.url} poster={mediaUrl(b.poster)} title={b.caption || b.heading} />
          {b.caption && (
            <p className="muted" style={{ marginTop: '0.75rem' }}>
              {b.caption}
            </p>
          )}
        </section>
      )
    case 'reviews': {
      const picked = (b.reviews ?? []).filter(
        (r): r is Review => typeof r === 'object' && Boolean(r.verified && r.published),
      )
      const list = picked.length ? picked : await getReviews(service.eventType, 6)
      if (!list.length) return null // реальных отзывов пока нет — блок не показываем
      return (
        <section className="section wrap">
          {b.heading && <h2 className="section-title">{b.heading}</h2>}
          <div className="quotes">
            {list.map((r) => (
              <figure className="quote" key={r.id}>
                <blockquote>{r.text}</blockquote>
                <figcaption>{r.author}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )
    }
    case 'packages': {
      const picked = (b.packages ?? []).filter((p): p is Package => typeof p === 'object')
      const list = picked.length ? picked : await getPackagesFor(service.id)
      if (!list.length) return null
      return (
        <section className="section wrap">
          {b.heading && <h2 className="section-title">{b.heading}</h2>}
          <div className="packages">
            {list.map((p) => (
              <div key={p.id} className={`package${p.highlighted ? ' is-highlighted' : ''}`}>
                <h3>{p.title}</h3>
                <div className="package-price">{priceFmt(p.priceFrom)}</div>
                {p.priceNote && <p className="muted">{p.priceNote}</p>}
                {p.features?.length ? (
                  <ul>
                    {p.features.map((f) => (
                      <li key={f.id}>{f.text}</li>
                    ))}
                  </ul>
                ) : null}
                <a className="btn" href="#contact">
                  Обсудить пакет
                </a>
              </div>
            ))}
          </div>
        </section>
      )
    }
    case 'faq':
      return (
        <section className="section wrap faq">
          {b.heading && <h2 className="section-title">{b.heading}</h2>}
          {b.items?.map((it) => (
            <details key={it.id}>
              <summary>{it.question}</summary>
              <p>{it.answer}</p>
            </details>
          ))}
        </section>
      )
    case 'cta':
      return (
        <section id="contact" className="section">
          <div className="wrap contact">
            <div>
              {b.heading && <h2 className="section-title">{b.heading}</h2>}
              {b.text && <p className="lead-text">{b.text}</p>}
            </div>
            <LeadForm defaultType={service.eventType} />
          </div>
        </section>
      )
    default:
      return null
  }
}
