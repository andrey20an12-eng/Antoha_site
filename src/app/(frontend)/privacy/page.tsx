import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'

import { getSettings } from '@/lib/cms'

export const revalidate = 3600
export const metadata: Metadata = {
  title: 'Политика обработки персональных данных',
  alternates: { canonical: '/privacy' },
}

export default async function PrivacyPage() {
  const s = await getSettings()
  return (
    <section className="wrap page-hero">
      <h1 style={{ fontSize: 'var(--step-4)', maxWidth: '22ch' }}>Политика обработки персональных данных</h1>
      <div className="prose" style={{ marginTop: '2rem' }}>
        {s.privacyPolicy ? (
          <RichText data={s.privacyPolicy} />
        ) : (
          <p>
            [ЗАПОЛНИТЬ: текст политики по 152-ФЗ — оператор (ИП или самозанятый, ИНН), какие данные собираются (имя,
            контакт, сведения о мероприятии), цели, сроки хранения, хранение на серверах в РФ, порядок отзыва согласия.
            Вносится в админке: «Контакты и реквизиты» → «Политика ПДн».]
          </p>
        )}
      </div>
    </section>
  )
}
