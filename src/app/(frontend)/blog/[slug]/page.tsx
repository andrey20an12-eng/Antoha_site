import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { MediaImg, mediaUrl } from '@/components/MediaImg'
import { Mono } from '@/components/ui/Mono'
import { dateLong } from '@/lib/dates'
import { getPost, getPosts, getSettings, siteUrl } from '@/lib/cms'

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
  const [post, settings] = await Promise.all([getPost((await params).slug), getSettings()])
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
          author: { '@type': 'Person', name: settings.siteName || 'Антон Лешко', url: siteUrl },
          mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        }}
      />
      <header className="page-head pad">
        <Mono>{dateLong(post.publishedAt || post.createdAt)}</Mono>
        <h1 className="t-display rise" style={{ fontSize: 'clamp(40px, 6vw, 96px)' }}>
          {post.title}
        </h1>
        {post.excerpt && <p className="t-lead rise rise--2">{post.excerpt}</p>}
      </header>
      {mediaUrl(post.cover) && (
        <div className="pad section">
          <div className="frame frame--16x9">
            <MediaImg media={post.cover} fill priority sizes="100vw" />
          </div>
        </div>
      )}
      <div className="pad section">
        <RichText className="prose" data={post.content} />
      </div>
    </article>
  )
}
