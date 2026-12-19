import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { faqItems, RenderBlocks, startsWithHero } from '@/components/blocks'
import { JsonLd } from '@/components/JsonLd'
import { PageHead } from '@/components/PageHead'
import {
  getHome,
  getPackagesFor,
  getPage,
  getPages,
  getReviews,
  getService,
  getServices,
  getSettings,
  isDraft,
} from '@/lib/cms'
import { defaults } from '@/lib/defaults'
import { baseNodes, breadcrumbNode, faqNode, graph, serviceNode, videoNodes } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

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
  const service = hit.kind === 'service' ? hit.doc : null
  return buildMetadata({
    path: `/${d.slug}`,
    meta: d.meta,
    title: d.title,
    description: service?.excerpt,
    image: service ? service.cover || service.hoverImage : undefined,
  })
}

export default async function SlugPage({ params }: Props) {
  const hit = await load((await params).slug)
  if (!hit) notFound()
  const [settings, home, draft] = await Promise.all([getSettings(), getHome(), isDraft()])
  const words = (home.codeWords?.length ? home.codeWords : defaults.codeWords).map((w) => w.word.toUpperCase())
  const blocks = hit.doc.layout ?? []
  const service = hit.kind === 'service' ? hit.doc : null
  const faq = faqItems(blocks)

  const [packages, reviews] = service
    ? await Promise.all([getPackagesFor(service.id), getReviews(service.eventType, 50)])
    : [[], []]
  const path = `/${hit.doc.slug}`
  const ld = graph([
    ...baseNodes(settings),
    service ? serviceNode(settings, service, packages, reviews) : null,
    faqNode(faq, path),
    ...videoNodes(blocks),
    breadcrumbNode([
      { name: 'Главная', path: '/' },
      { name: hit.doc.title, path },
    ]),
  ])

  return (
    <>
      <JsonLd data={ld} />
      {!startsWithHero(blocks) && <PageHead title={hit.doc.title} intro={service?.excerpt} />}
      <RenderBlocks blocks={blocks} ctx={{ settings, words, draft, service }} />
    </>
  )
}
