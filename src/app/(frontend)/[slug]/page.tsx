import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Blocks } from '@/components/Blocks'
import { JsonLd } from '@/components/JsonLd'
import { LeadForm } from '@/components/LeadForm'
import { mediaUrl } from '@/components/MediaImg'
import { getService, getServices, siteUrl } from '@/lib/cms'

export const revalidate = 3600
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getServices()).filter((s) => s.slug).map((s) => ({ slug: s.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getService((await params).slug)
  if (!s) return {}
  const img = mediaUrl(s.meta?.image) || mediaUrl(s.cover)
  return {
    title: s.meta?.title || s.title,
    description: s.meta?.description || s.excerpt || undefined,
    alternates: { canonical: `/${s.slug}` },
    openGraph: img ? { images: [img] } : undefined,
  }
}

export default async function ServicePage({ params }: Props) {
  const service = await getService((await params).slug)
  if (!service) notFound()
  const blocks = service.layout ?? []
  const hasHero = blocks[0]?.blockType === 'hero'
  const hasCta = blocks.some((b) => b.blockType === 'cta')
  const faq = blocks.flatMap((b) => (b.blockType === 'faq' ? (b.items ?? []) : []))

  const ld: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.excerpt || undefined,
      areaServed: ['Челябинск', 'Челябинская область'],
      provider: { '@type': 'Person', name: 'Антон Лешко', url: siteUrl },
      url: `${siteUrl}/${service.slug}`,
    },
  ]
  if (faq.length) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    })
  }

  return (
    <>
      <JsonLd data={ld} />
      {!hasHero && (
        <section className="wrap page-hero">
          <h1>{service.title}</h1>
          {service.excerpt && <p className="lead-text">{service.excerpt}</p>}
        </section>
      )}
      <Blocks blocks={blocks} service={service} />
      {!hasCta && (
        <section id="contact" className="section">
          <div className="wrap contact">
            <h2 className="section-title">Проверим, свободна ли ваша дата?</h2>
            <LeadForm defaultType={service.eventType} />
          </div>
        </section>
      )}
    </>
  )
}
