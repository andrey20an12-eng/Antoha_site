import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { faqItems, RenderBlocks, startsWithHero } from '@/components/blocks'
import { JsonLd } from '@/components/JsonLd'
import { mediaUrl } from '@/components/MediaImg'
import { PageHead } from '@/components/PageHead'
import { getHome, getPage, getPages, getService, getServices, getSettings, isDraft, siteUrl } from '@/lib/cms'
import { defaults } from '@/lib/defaults'

export const revalidate = 3600
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

/** Адрес «/{slug}» — это услуга (посадочная) или страница из «Страниц» */
const load = async (slug: string) => {
  const service = await getService(slug)
  if (service) return { kind: 'service' as const, doc: service }
  const page = await getPage(slug)
  return page ? { kind: 'page' as const, doc: page } : null
}

export async function generateStaticParams() {
  const [services, pages] = await Promise.all([getServices(), getPages()])
  return [...services, ...pages].filter((d) => d.slug).map((d) => ({ slug: d.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hit = await load((await params).slug)
  if (!hit) return {}
  const d = hit.doc
  const img = mediaUrl(d.meta?.image) || (hit.kind === 'service' ? mediaUrl(hit.doc.cover) : null)
  return {
    title: d.meta?.title || d.title,
    description: d.meta?.description || (hit.kind === 'service' ? hit.doc.excerpt : undefined) || undefined,
    alternates: { canonical: `/${d.slug}` },
    openGraph: img ? { images: [img] } : undefined,
  }
}

export default async function SlugPage({ params }: Props) {
  const hit = await load((await params).slug)
  if (!hit) notFound()
  const [settings, home, draft] = await Promise.all([getSettings(), getHome(), isDraft()])
  const words = (home.codeWords?.length ? home.codeWords : defaults.codeWords).map((w) => w.word.toUpperCase())
  const blocks = hit.doc.layout ?? []
  const service = hit.kind === 'service' ? hit.doc : null
  const faq = faqItems(blocks)
  const name = settings.siteName || 'Антон Лешко'

  const ld: Record<string, unknown>[] = []
  if (service) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.excerpt || undefined,
      areaServed: settings.workArea || defaults.workArea,
      provider: { '@type': 'Person', name, url: siteUrl },
      url: `${siteUrl}/${service.slug}`,
    })
  }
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
      {ld.length > 0 && <JsonLd data={ld} />}
      {!startsWithHero(blocks) && <PageHead title={hit.doc.title} intro={service?.excerpt} />}
      <RenderBlocks blocks={blocks} ctx={{ settings, words, draft, service }} />
    </>
  )
}
