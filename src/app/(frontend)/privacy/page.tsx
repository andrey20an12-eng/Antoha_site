import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'

import { PageHead } from '@/components/PageHead'
import { Placeholder } from '@/components/Placeholder'
import { getSettings, isDraft } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  // Пока текста политики нет, страницу не индексируем
  return buildMetadata({
    path: '/privacy',
    title: s.privacyPage?.title || 'Политика обработки персональных данных',
    noindex: !s.privacyPolicy,
  })
}

export default async function PrivacyPage() {
  const [s, draft] = await Promise.all([getSettings(), isDraft()])
  return (
    <>
      <PageHead title={s.privacyPage?.title || 'Политика обработки персональных данных'} />
      <section className="pad section">
        {s.privacyPolicy ? (
          <RichText data={s.privacyPolicy} className="prose" />
        ) : (
          // Подсказка — только в предпросмотре из админки, посетители её не видят
          <p className="prose">
            <Placeholder draft={draft}>
              текст политики по 152-ФЗ — оператор (ИП или самозанятый, ИНН), какие данные собираются, цели, сроки
              хранения, хранение на серверах в РФ, порядок отзыва согласия. «Настройки сайта → Политика ПДн»
            </Placeholder>
          </p>
        )}
      </section>
    </>
  )
}
