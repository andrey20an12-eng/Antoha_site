import type { Metadata } from 'next'

import { JsonLd } from '@/components/JsonLd'
import { ListRow } from '@/components/ListRow'
import { PageHead } from '@/components/PageHead'
import { getPosts, getSettings } from '@/lib/cms'
import { dateLong } from '@/lib/dates'
import { baseNodes, breadcrumbNode, graph } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const b = (await getSettings()).blog
  return buildMetadata({
    path: '/blog',
    meta: { title: b?.metaTitle, description: b?.metaDescription },
    title: b?.title || 'Блог',
    description: b?.intro,
  })
}

export default async function BlogPage() {
  const [s, posts] = await Promise.all([getSettings(), getPosts()])
  const b = s.blog ?? {}
  const ld = graph([
    ...baseNodes(s),
    breadcrumbNode([
      { name: 'Главная', path: '/' },
      { name: b.title || 'Блог', path: '/blog' },
    ]),
  ])
  return (
    <>
      <JsonLd data={ld} />
      <PageHead label={b.label} title={b.title || 'Блог'} intro={b.intro} />
      <section className="pad section">
        {posts.length ? (
          <ul className="list">
            {posts.map((p) => (
              <ListRow
                key={p.id}
                href={`/blog/${p.slug}`}
                meta={dateLong(p.publishedAt || p.createdAt)}
                title={p.title}
                aside={null}
              />
            ))}
          </ul>
        ) : (
          b.emptyText && <p className="t-lead">{b.emptyText}</p>
        )}
      </section>
    </>
  )
}
