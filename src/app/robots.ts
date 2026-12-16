import type { MetadataRoute } from 'next'

import { getSettings, siteUrl } from '@/lib/cms'

export const revalidate = 3600

/** Служебные адреса: админка, API, предпросмотр, сброс кэша, карточки соцсетей не нужны в поиске как страницы */
const disallow = ['/admin', '/api/', '/next/', '/revalidate']

/**
 * Метки рекламы и рассылок, которые Яндекс должен считать одной страницей (директива Clean-param).
 * Без неё каждый адрес с ?utm_… и ?yclid=… может попасть в индекс дублем.
 */
const cleanParams = [
  'utm_source&utm_medium&utm_campaign&utm_content&utm_term',
  'yclid&ysclid&gclid&fbclid&from&_openstat&etext',
]

/** robots.txt собирается из настроек: «Аналитика → Разрешить поисковикам индексировать сайт» */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const s = await getSettings()
  if (s.allowIndexing === false) {
    return { rules: [{ userAgent: '*', disallow: '/' }] }
  }
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      { userAgent: 'Yandex', allow: '/', disallow, other: { 'Clean-param': cleanParams } },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
