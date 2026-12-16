import type { Metadata } from 'next'

import { JsonLd } from '@/components/JsonLd'
import { ListRow } from '@/components/ListRow'
import { PageHead } from '@/components/PageHead'
import { Mono } from '@/components/ui/Mono'
import { getPastEvents, getSettings, getUpcomingEvents } from '@/lib/cms'
import { dateTime, dateLong } from '@/lib/dates'
import { baseNodes, breadcrumbNode, graph } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const a = (await getSettings()).afisha
  return buildMetadata({
    path: '/afisha',
    meta: { title: a?.metaTitle, description: a?.metaDescription },
    title: a?.title || 'Афиша',
    description: a?.intro,
  })
}

export default async function AfishaPage() {
  const [s, upcoming, past] = await Promise.all([getSettings(), getUpcomingEvents(20), getPastEvents()])
  const a = s.afisha ?? {}
  const ld = graph([
    ...baseNodes(s),
    breadcrumbNode([
      { name: 'Главная', path: '/' },
      { name: a.title || 'Афиша', path: '/afisha' },
    ]),
  ])
  return (
    <>
      <JsonLd data={ld} />
      <PageHead label={a.label} title={a.title || 'Афиша'} intro={a.intro} />
      <section className="pad section">
        {a.upcomingLabel && <Mono>{a.upcomingLabel}</Mono>}
        {upcoming.length ? (
          <ul className="list">
            {upcoming.map((e) => (
              <ListRow key={e.id} href={`/afisha/${e.slug}`} meta={dateTime(e.startsAt)} title={e.title} aside={[e.venue, e.price].filter(Boolean).join(' · ')} />
            ))}
          </ul>
        ) : (
          a.emptyText && <p className="t-lead" style={{ marginTop: 16 }}>{a.emptyText}</p>
        )}
      </section>
      {past.length > 0 && (
        <section className="pad section">
          {a.pastLabel && <Mono>{a.pastLabel}</Mono>}
          <ul className="list">
            {past.map((e) => (
              <ListRow key={e.id} href={`/afisha/${e.slug}`} meta={dateLong(e.startsAt)} title={e.title} aside={e.venue} muted />
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
