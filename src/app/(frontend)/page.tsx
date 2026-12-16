import type { Metadata } from 'next'

import { RenderBlocks } from '@/components/blocks'
import { JsonLd } from '@/components/JsonLd'
import { mediaUrl } from '@/components/MediaImg'
import { PageHead } from '@/components/PageHead'
import { getHome, getSettings, isDraft, siteUrl } from '@/lib/cms'
import { defaults } from '@/lib/defaults'
import { contactLink } from '@/lib/links'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHome()
  const img = mediaUrl(home.meta?.image)
  return {
    title: home.meta?.title ? { absolute: home.meta.title } : undefined,
    description: home.meta?.description || undefined,
    alternates: { canonical: '/' },
    openGraph: img ? { images: [img] } : undefined,
  }
}

/** Главная: блоки из «Главная страница» в админке */
export default async function HomePage() {
  const [home, settings, draft] = await Promise.all([getHome(), getSettings(), isDraft()])
  const words = (home.codeWords?.length ? home.codeWords : defaults.codeWords).map((w) => w.word.toUpperCase())
  const name = settings.siteName || 'Антон Лешко'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${name} — ведущий мероприятий`,
    url: siteUrl,
    telephone: settings.phone || undefined,
    email: settings.email || undefined,
    areaServed: settings.workArea || defaults.workArea,
    founder: { '@type': 'Person', name, jobTitle: 'Ведущий мероприятий' },
    sameAs: [contactLink('channel', settings)?.href, settings.vk].filter(Boolean),
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      {home.layout?.length ? (
        <RenderBlocks blocks={home.layout} ctx={{ settings, words, draft }} />
      ) : (
        // База пустая (первый запуск): заголовок по умолчанию, чтобы страница не была белой
        <PageHead title={defaults.heroTitle} intro={defaults.heroSubtitle} />
      )}
    </>
  )
}
