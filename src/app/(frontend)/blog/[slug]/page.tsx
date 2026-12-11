import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { MediaImg } from '@/components/MediaImg'
import { getPost, getPosts, siteUrl } from '@/lib/cms'

export const revalidate = 3600
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPosts()).filter((p) => p.slug).map((p) => ({ slug: p.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPost((await params).slug)
  if (!p) return {}
  return {
    title: p.meta?.title || p.title,
    description: p.meta?.description || p.excerpt || undefined,
    alternates: { canonical: `/blog/${p.slug}` },
  }
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  return (
    <article>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          datePublished: post.publishedAt || post.createdAt,
          dateModified: post.updatedAt,
          author: { '@type': 'Person', name: 'Антон Лешко', url: siteUrl },
          mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        }}
      />
      <header className="wrap page-hero">
        <h1>{post.title}</h1>
        {post.excerpt && <p className="lead-text">{post.excerpt}</p>}
      </header>
      {post.cover && (
        <div className="wrap">
          <MediaImg media={post.cover} priority sizes="(max-width: 1240px) 100vw, 1240px" />
        </div>
      )}
      <div className="wrap section">
        <RichText className="prose" data={post.content} />
      </div>
    </article>
  )
}
