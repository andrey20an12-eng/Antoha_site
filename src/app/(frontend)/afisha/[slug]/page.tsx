import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { LeadForm } from '@/components/LeadForm'
import { MediaImg, mediaUrl } from '@/components/MediaImg'
import { getEvent, getUpcomingEvents, siteUrl } from '@/lib/cms'

export const revalidate = 3600
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getUpcomingEvents(50)).filter((e) => e.slug).map((e) => ({ slug: e.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = await getEvent((await params).slug)
  if (!e) return {}
  return {
    title: e.meta?.title || e.title,
    description: e.meta?.description || e.excerpt || undefined,
    alternates: { canonical: `/afisha/${e.slug}` },
  }
}

export default async function EventPage({ params }: Props) {
  const e = await getEvent((await params).slug)
  if (!e) notFound()
  const when = new Date(e.startsAt).toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Yekaterinburg',
  })
  const isPast = new Date(e.startsAt) < new Date()
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: e.title,
          startDate: e.startsAt,
          eventStatus: 'https://schema.org/EventScheduled',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: { '@type': 'Place', name: e.venue || 'Челябинск', address: e.address || 'Челябинск' },
          image: mediaUrl(e.cover) ? [`${siteUrl}${mediaUrl(e.cover)}`] : undefined,
          description: e.excerpt || undefined,
          organizer: { '@type': 'Person', name: 'Антон Лешко', url: siteUrl },
          url: `${siteUrl}/afisha/${e.slug}`,
        }}
      />
      <section className="wrap page-hero">
        <p className="muted">
          {when}
          {e.venue && <>, {e.venue}</>}
        </p>
        <h1>{e.title}</h1>
        {e.excerpt && <p className="lead-text">{e.excerpt}</p>}
        {e.price && <p style={{ marginTop: '1rem' }}>Участие: {e.price}</p>}
        {!isPast && e.registrationUrl && (
          <div className="hero-actions">
            <a className="btn btn-primary" href={e.registrationUrl}>
              Зарегистрироваться
            </a>
          </div>
        )}
      </section>
      {e.cover && (
        <div className="wrap">
          <MediaImg media={e.cover} sizes="(max-width: 1240px) 100vw, 1240px" />
        </div>
      )}
      {e.description && (
        <section className="wrap section">
          <RichText className="prose" data={e.description} />
        </section>
      )}
      {!isPast && !e.registrationUrl && (
        <section id="contact" className="section">
          <div className="wrap contact">
            <h2 className="section-title">Хочу участвовать</h2>
            <LeadForm defaultType="other" compact />
          </div>
        </section>
      )}
    </>
  )
}
