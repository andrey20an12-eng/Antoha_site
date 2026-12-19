import './globals.css'

import type { Metadata, Viewport } from 'next'
import { Suspense, ViewTransition, type ReactNode } from 'react'

import { ContactBar, SiteFooter, SiteHeader, UrgencyBar } from '@/components/Chrome'
import { CodeWords } from '@/components/CodeWords'
import { LivePreview } from '@/components/LivePreview'
import { Metrika } from '@/components/Metrika'
import { getFooter, getHeader, getHome, getSettings, isDraft, siteUrl } from '@/lib/cms'
import { siteSuffix } from '@/lib/seo'
import { accentVars } from '@/lib/theme'
import { defaults } from '@/lib/defaults'

import { fontVars } from './fonts'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  const name = s.siteName || 'Антон Лешко'
  const closed = s.allowIndexing === false
  return {
    metadataBase: new URL(siteUrl),
    applicationName: name,
    title: {
      default: s.defaultTitle || name,
      template: `%s | ${siteSuffix(s)}`,
    },
    description: s.defaultDescription || undefined,
    openGraph: { type: 'website', locale: 'ru_RU', siteName: name },
    robots: closed ? { index: false, follow: false } : undefined,
    verification: {
      yandex: s.yandexVerification || undefined,
      google: s.googleVerification || undefined,
    },
    formatDetection: { telephone: false },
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
    <html
      lang="ru"
      className={fontVars}
      style={accentVars(settings.accent)}
      data-photo={settings.photoStyle === 'bw' ? 'bw' : 'color'}
    >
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
