import type { ReactNode } from 'react'

import { ClientsMarquee, DateCheck, EventStrip, FormatsList, Gallery, HeroVideo, Process, Showreel, Statement } from './home'
import { Content, Cta, Faq, Hero, Packages, Pains, Reviews, Video } from './landing'
import type { AnyBlock, BlockCtx } from './types'

export type { AnyBlock, BlockCtx } from './types'

/** Рисует блок по его типу. Новый блок: добавить в src/blocks, сюда и в стили. */
function BlockView({ b, ctx }: { b: AnyBlock; ctx: BlockCtx }): ReactNode {
  switch (b.blockType) {
    case 'heroVideo':
      return <HeroVideo b={b} ctx={ctx} />
    case 'formatsList':
      return <FormatsList b={b} ctx={ctx} />
    case 'statement':
      return <Statement b={b} ctx={ctx} />
    case 'clientsMarquee':
      return <ClientsMarquee b={b} ctx={ctx} />
    case 'showreel':
      return <Showreel b={b} ctx={ctx} />
    case 'process':
      return <Process b={b} ctx={ctx} />
    case 'dateCheck':
      return <DateCheck b={b} ctx={ctx} />
    case 'eventStrip':
      return <EventStrip b={b} ctx={ctx} />
    case 'gallery':
      return <Gallery b={b} ctx={ctx} />
    case 'hero':
      return <Hero b={b} ctx={ctx} />
    case 'pains':
      return <Pains b={b} ctx={ctx} />
    case 'content':
      return <Content b={b} ctx={ctx} />
    case 'video':
      return <Video b={b} ctx={ctx} />
    case 'reviews':
      return <Reviews b={b} ctx={ctx} />
    case 'packages':
      return <Packages b={b} ctx={ctx} />
    case 'faq':
      return <Faq b={b} ctx={ctx} />
    case 'cta':
      return <Cta b={b} ctx={ctx} />
    default:
      return null
  }
}

/** Блоки страницы по порядку из админки. Скрытые пропускаются; первый видимый получает H1. */
export function RenderBlocks({ blocks, ctx }: { blocks: AnyBlock[] | null | undefined; ctx: Omit<BlockCtx, 'first'> }) {
  const visible = (blocks ?? []).filter((b) => !b.hidden)
  return (
    <>
      {visible.map((b, i) => (
        <BlockView key={b.id ?? i} b={b} ctx={{ ...ctx, first: i === 0 }} />
      ))}
    </>
  )
}

/** Есть ли среди видимых блоков первый экран (тогда шаблону не нужен свой H1) */
export const startsWithHero = (blocks: AnyBlock[] | null | undefined) => {
  const first = (blocks ?? []).find((b) => !b.hidden)
  return first?.blockType === 'heroVideo' || first?.blockType === 'hero'
}

/** Вопросы из всех блоков FAQ — для разметки FAQPage */
export const faqItems = (blocks: AnyBlock[] | null | undefined) =>
  (blocks ?? []).flatMap((b) => (b.blockType === 'faq' && !b.hidden ? (b.items ?? []) : []))
