import type { MetadataRoute } from 'next'

import { getPosts, getServices, getUpcomingEvents, siteUrl } from '@/lib/cms'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, events, posts] = await Promise.all([getServices(), getUpcomingEvents(100), getPosts()])
  const now = new Date()
  return [
    { url: `${siteUrl}/`, lastModified: now, priority: 1 },
    ...services.map((s) => ({ url: `${siteUrl}/${s.slug}`, lastModified: new Date(s.updatedAt), priority: 0.9 })),
    { url: `${siteUrl}/afisha`, lastModified: now, priority: 0.6 },
    ...events.map((e) => ({ url: `${siteUrl}/afisha/${e.slug}`, lastModified: new Date(e.updatedAt), priority: 0.5 })),
    { url: `${siteUrl}/blog`, lastModified: now, priority: 0.5 },
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: new Date(p.updatedAt), priority: 0.5 })),
  ]
}
