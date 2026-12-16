import type { Metadata } from 'next'

import { faqItems, RenderBlocks } from '@/components/blocks'
import { JsonLd } from '@/components/JsonLd'
import { PageHead } from '@/components/PageHead'
import { getHome, getReviews, getServices, getSettings, isDraft } from '@/lib/cms'
import { defaults } from '@/lib/defaults'
import { baseNodes, faqNode, graph, videoNodes } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHome()
  return buildMetadata({ path: '/', meta: home.meta })
}

/** Главная: блоки из «Главная страница» в админке */
export default async function HomePage() {
  const [home, settings, draft, reviews, services] = await Promise.all([
    getHome(),
    getSettings(),
    isDraft(),
    getReviews(undefined, 50),
    getServices(),
  ])
  const words = (home.codeWords?.length ? home.codeWords : defaults.codeWords).map((w) => w.word.toUpperCase())

  // Сайт, ведущий (с отзывами и рейтингом — только проверенными), услуги, вопросы и видео главной
  const jsonLd = graph([
    ...baseNodes(settings, { reviews, services }),
    faqNode(faqItems(home.layout), '/'),
    ...videoNodes(home.layout),
  ])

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
