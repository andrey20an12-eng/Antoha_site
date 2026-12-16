import './globals.css'

import type { Metadata, Viewport } from 'next'
import { Suspense, ViewTransition, type ReactNode } from 'react'

import { ContactBar, SiteFooter, SiteHeader, UrgencyBar } from '@/components/Chrome'
import { CodeWords } from '@/components/CodeWords'
import { LivePreview } from '@/components/LivePreview'
import { Metrika } from '@/components/Metrika'
import { getFooter, getHeader, getHome, getSettings, isDraft, siteUrl } from '@/lib/cms'
import { accentVars } from '@/lib/theme'
import { defaults } from '@/lib/defaults'

import { fontVars } from './fonts'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  const name = settings.siteName || 'Антон Лешко'
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${name} — ведущий на свадьбу и корпоратив в Челябинске`,
      template: `%s | ${settings.titleSuffix || `${name}, ведущий в Челябинске`}`,
    },
    description:
      'Ведущий свадеб, корпоративов и юбилеев в Челябинске и области. Весело без пошлости, строгий тайминг, работа по договору.',
    openGraph: { type: 'website', locale: 'ru_RU', siteName: name },
    verification: settings.yandexVerification ? { yandex: settings.yandexVerification } : undefined,
    alternates: { canonical: '/' },
  }
}

export const viewport: Viewport = { themeColor: '#FFFFFF', width: 'device-width', initialScale: 1 }

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [settings, header, footer, home, draft] = await Promise.all([
    getSettings(),
    getHeader(),
    getFooter(),
    getHome(),
    isDraft(),
  ])
  const words = home.codeWords?.length ? home.codeWords : defaults.codeWords
  const hasBar = settings.contactBar?.show !== false

  return (
    <html lang="ru" className={fontVars} style={accentVars(settings.accent)}>
      <body className={hasBar ? 'has-contact-bar' : undefined}>
        <a href="#main" className="skip-link">
          К содержанию
        </a>
        <UrgencyBar settings={settings} />
        <SiteHeader header={header} settings={settings} />
        <ViewTransition name="page">
          <main id="main">{children}</main>
        </ViewTransition>
        <SiteFooter footer={footer} settings={settings} />
        <ContactBar settings={settings} />
        <CodeWords words={words} />
        {draft ? (
          <LivePreview serverURL={siteUrl} />
        ) : (
          // useSearchParams в счётчике не должен делать страницы динамическими
          <Suspense fallback={null}>
            <Metrika id={settings.metrikaId} />
          </Suspense>
        )}
      </body>
    </html>
  )
}
