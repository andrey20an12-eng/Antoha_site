import type { Block } from 'payload'

/**
 * Блоки посадочной страницы. Шаблон из ТЗ:
 * боль → решение → как я работаю → видео → отзывы → пакеты → FAQ → CTA.
 * Антон собирает страницу из этих блоков в любом порядке.
 */

const heading = { name: 'heading', label: 'Заголовок', type: 'text' } as const

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Первый экран', plural: 'Первые экраны' },
  fields: [
    { name: 'eyebrow', label: 'Надзаголовок', type: 'text' },
    { name: 'heading', label: 'Заголовок (H1)', type: 'text', required: true },
    { name: 'subheading', label: 'Подзаголовок', type: 'textarea' },
    { name: 'image', label: 'Фото', type: 'upload', relationTo: 'media' },
    { name: 'ctaLabel', label: 'Текст кнопки', type: 'text', defaultValue: 'Проверить свободную дату' },
  ],
}

export const PainsBlock: Block = {
  slug: 'pains',
  labels: { singular: 'Страхи клиента', plural: 'Страхи клиента' },
  fields: [
    { ...heading, defaultValue: 'Чего вы боитесь — и правильно' },
    {
      name: 'items',
      label: 'Пункты',
      type: 'array',
      fields: [
        { name: 'title', label: 'Страх', type: 'text', required: true },
        { name: 'answer', label: 'Как я это снимаю', type: 'textarea' },
      ],
    },
  ],
}

export const ContentBlock: Block = {
  slug: 'content',
  labels: { singular: 'Текст', plural: 'Тексты' },
  fields: [heading, { name: 'body', label: 'Текст', type: 'richText' }],
}

export const ProcessBlock: Block = {
  slug: 'process',
  labels: { singular: 'Как я работаю', plural: 'Как я работаю' },
  fields: [
    { ...heading, defaultValue: 'Как мы работаем' },
    {
      name: 'steps',
      label: 'Шаги (если пусто — берутся с главной)',
      type: 'array',
      fields: [
        { name: 'title', label: 'Шаг', type: 'text', required: true },
        { name: 'text', label: 'Описание', type: 'textarea' },
      ],
    },
  ],
}

export const VideoBlock: Block = {
  slug: 'video',
  labels: { singular: 'Видео', plural: 'Видео' },
  fields: [
    heading,
    {
      name: 'url',
      label: 'Ссылка на видео (VK Видео, Rutube, YouTube)',
      type: 'text',
      required: true,
    },
    { name: 'poster', label: 'Обложка', type: 'upload', relationTo: 'media' },
    { name: 'caption', label: 'Подпись', type: 'text' },
  ],
}

export const ReviewsBlock: Block = {
  slug: 'reviews',
  labels: { singular: 'Отзывы', plural: 'Отзывы' },
  fields: [
    { ...heading, defaultValue: 'Что говорят после праздника' },
    {
      name: 'reviews',
      label: 'Какие отзывы показать',
      type: 'relationship',
      relationTo: 'reviews',
      hasMany: true,
      admin: { description: 'Пусто — покажутся свежие отзывы по типу этой услуги.' },
    },
  ],
}

export const PackagesBlock: Block = {
  slug: 'packages',
  labels: { singular: 'Пакеты и цены', plural: 'Пакеты и цены' },
  fields: [
    { ...heading, defaultValue: 'Пакеты' },
    {
      name: 'packages',
      label: 'Пакеты',
      type: 'relationship',
      relationTo: 'packages',
      hasMany: true,
      admin: { description: 'Пусто — покажутся пакеты, привязанные к этой услуге.' },
    },
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'Вопросы и ответы', plural: 'Вопросы и ответы' },
  fields: [
    { ...heading, defaultValue: 'Частые вопросы' },
    {
      name: 'items',
      label: 'Вопросы',
      type: 'array',
      fields: [
        { name: 'question', label: 'Вопрос', type: 'text', required: true },
        { name: 'answer', label: 'Ответ', type: 'textarea', required: true },
      ],
    },
  ],
}

export const CtaBlock: Block = {
  slug: 'cta',
  labels: { singular: 'Призыв + форма', plural: 'Призывы + форма' },
  fields: [
    { ...heading, defaultValue: 'Проверим, свободна ли ваша дата?' },
    { name: 'text', label: 'Текст', type: 'textarea' },
  ],
}

export const serviceBlocks: Block[] = [
  HeroBlock,
  PainsBlock,
  ContentBlock,
  ProcessBlock,
  VideoBlock,
  ReviewsBlock,
  PackagesBlock,
  FaqBlock,
  CtaBlock,
]
