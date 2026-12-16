import '@fontsource/yeseva-one/cyrillic-400.css'
import '@fontsource/yeseva-one/latin-400.css'
import '@fontsource-variable/onest'
import './globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { Footer, Header, StickyBar } from '@/components/Chrome'
import { CodeWords } from '@/components/CodeWords'
import { LivePreview } from '@/components/LivePreview'
import { Metrika } from '@/components/Metrika'
import { SkyScroll } from '@/components/SkyScroll'
import { getHome, getSettings, isDraft, siteUrl } from '@/lib/cms'
import { defaults } from '@/lib/defaults'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: 'Антон Лешко — ведущий на свадьбу и корпоратив в Челябинске',
      template: '%s | Антон Лешко, ведущий в Челябинске',
    },
    description:
      'Ведущий свадеб, корпоративов и юбилеев в Челябинске и области. Весело без пошлости, строгий тайминг, работа по договору.',
    openGraph: { type: 'website', locale: 'ru_RU', siteName: 'Антон Лешко' },
    verification: settings.yandexVerification ? { yandex: settings.yandexVerification } : undefined,
    alternates: { canonical: '/' },
  }
}

export const viewport: Viewport = { themeColor: '#f3d9b1', width: 'device-width', initialScale: 1 }

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [settings, home, draft] = await Promise.all([getSettings(), getHome(), isDraft()])
  const words = home.codeWords?.length ? home.codeWords : defaults.codeWords

  return (
    <html lang="ru">
      <body>
        <SkyScroll />
        <Header settings={settings} />
        <main id="main">{children}</main>
        <Footer settings={settings} />
        <StickyBar settings={settings} />
        <CodeWords words={words} />
        {draft ? <LivePreview serverURL={siteUrl} /> : <Metrika id={settings.metrikaId} />}
      </body>
    </html>
  )
}
