import type { Metadata } from 'next'
import Link from 'next/link'

import { MediaImg } from '@/components/MediaImg'
import { getPosts } from '@/lib/cms'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Блог ведущего: как подготовить свадьбу и корпоратив',
  description: 'Советы ведущего Антона Лешко: как выбрать ведущего, сценарии корпоративов, конкурсы без пошлости.',
  alternates: { canonical: '/blog' },
}

export default async function BlogPage() {
  const posts = await getPosts()
  return (
    <>
      <section className="wrap page-hero">
        <h1>Блог</h1>
        <p className="lead-text">Как подготовить праздник, чтобы потом вспоминать его с улыбкой, а не с мурашками стыда.</p>
      </section>
      <section className="wrap section" style={{ paddingTop: 0 }}>
        {posts.length ? (
          <div className="cards">
            {posts.map((p) => (
              <Link key={p.id} className="card-link" href={`/blog/${p.slug}`}>
                <MediaImg media={p.cover} sizes="(max-width: 700px) 100vw, 33vw" />
                <h3>{p.title}</h3>
                {p.excerpt && <p className="muted">{p.excerpt}</p>}
              </Link>
            ))}
          </div>
        ) : (
          <p className="lead-text">Первые статьи скоро появятся.</p>
        )}
      </section>
    </>
  )
}
