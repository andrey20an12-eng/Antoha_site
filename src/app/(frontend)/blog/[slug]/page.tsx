import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { MediaImg, mediaUrl } from '@/components/MediaImg'
import { Mono } from '@/components/ui/Mono'
import { dateLong } from '@/lib/dates'
import { getPost, getPosts, getSettings } from '@/lib/cms'
import { baseNodes, breadcrumbNode, graph, postNode } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { caps } from '@/lib/caps'

export const revalidate = 3600
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPosts()).filter((p) => p.slug).map((p) => ({ slug: p.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPost((await params).slug)
  if (!p) return {}
  return buildMetadata({
    path: `/blog/${p.slug}`,
    meta: p.meta,
    title: p.title,
    description: p.excerpt,
    image: p.cover,
    type: 'article',
    publishedTime: p.publishedAt,
  })
}

export default async function PostPage({ params }: Props) {
  const [post, settings] = await Promise.all([getPost((await params).slug), getSettings()])
  if (!post) notFound()
  return (
    <article>
      <JsonLd
        data={graph([
          ...baseNodes(settings),
          postNode(post),
          breadcrumbNode([
            { name: 'Главная', path: '/' },
            { name: settings.blog?.title || 'Блог', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ])}
      />
      <header className="page-head pad">
        <Mono>{dateLong(post.publishedAt || post.createdAt)}</Mono>
        <h1 className="t-display rise" style={{ fontSize: 'clamp(40px, 6vw, 96px)' }}>
          {caps(post.title)}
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
