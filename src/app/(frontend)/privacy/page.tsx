import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'

import { PageHead } from '@/components/PageHead'
import { getSettings } from '@/lib/cms'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getSettings()).privacyPage?.title
  return { title: t || 'Политика обработки персональных данных', alternates: { canonical: '/privacy' } }
}

export default async function PrivacyPage() {
  const s = await getSettings()
  return (
    <>
      <PageHead title={s.privacyPage?.title || 'Политика обработки персональных данных'} />
      <section className="pad section">
        {s.privacyPolicy ? (
          <RichText data={s.privacyPolicy} className="prose" />
        ) : (
          <p className="prose">
            [ЗАПОЛНИТЬ: текст политики по 152-ФЗ — оператор (ИП или самозанятый, ИНН), какие данные собираются, цели,
            сроки хранения, хранение на серверах в РФ, порядок отзыва согласия. Вносится в админке: «Настройки сайта →
            Политика ПДн».]
          </p>
        )}
      </section>
    </>
  )
}
