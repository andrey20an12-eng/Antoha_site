import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { LeadForm } from '@/components/LeadForm'
import { MediaImg, mediaUrl } from '@/components/MediaImg'
import { Button } from '@/components/ui/Button'
import { Mono } from '@/components/ui/Mono'
import { getCaptchaKey, getEvent, getSettings, getUpcomingEvents, siteUrl } from '@/lib/cms'
import { dateTime } from '@/lib/dates'

export const revalidate = 3600
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getUpcomingEvents(50)).filter((e) => e.slug).map((e) => ({ slug: e.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = await getEvent((await params).slug)
  if (!e) return {}
  const img = mediaUrl(e.meta?.image) || mediaUrl(e.cover)
  return {
    title: e.meta?.title || e.title,
    description: e.meta?.description || e.excerpt || undefined,
    alternates: { canonical: `/afisha/${e.slug}` },
    openGraph: img ? { images: [img] } : undefined,
  }
}

export default async function EventPage({ params }: Props) {
  const [e, s, captchaKey] = await Promise.all([getEvent((await params).slug), getSettings(), getCaptchaKey()])
  if (!e) notFound()
  const a = s.afisha ?? {}
  const isPast = new Date(e.startsAt) < new Date()
  const name = s.siteName || 'Антон Лешко'
  return (
    <article>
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
          organizer: { '@type': 'Person', name, url: siteUrl },
          url: `${siteUrl}/afisha/${e.slug}`,
        }}
      />
      <header className="page-head pad">
        <Mono tone={isPast ? 'muted' : 'accent'} dot={isPast ? undefined : 'live'}>
          {[dateTime(e.startsAt), e.venue, e.price].filter(Boolean).join(' · ')}
        </Mono>
        <h1 className="t-display rise">{e.title}</h1>
        {e.excerpt && <p className="t-lead rise rise--2">{e.excerpt}</p>}
        {!isPast && e.registrationUrl && (
          <div>
            <Button
              link={{ href: e.registrationUrl, label: a.registerText || '', external: true }}
              variant="accent"
              size="lg"
              icon="diag"
            />
          </div>
        )}
        {e.address && <Mono>{e.address}</Mono>}
      </header>
      {mediaUrl(e.cover) && (
        <div className="pad section">
          <div className="frame frame--16x9">
            <MediaImg media={e.cover} fill priority sizes="100vw" />
          </div>
        </div>
      )}
      {e.description && (
        <section className="pad section">
          <RichText className="prose" data={e.description} />
        </section>
      )}
      {!isPast && !e.registrationUrl && (
        <section id="date" className="pad section">
          <div className="haze">
            {a.formTitle && <h2 className="t-display" style={{ marginBottom: 40 }}>{a.formTitle}</h2>}
            <div style={{ maxWidth: 720 }}>
              <LeadForm
                config={{ ...s.form, eventTypeShow: false, messageShow: true }}
                defaultType="other"
                captchaKey={captchaKey}
              />
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
