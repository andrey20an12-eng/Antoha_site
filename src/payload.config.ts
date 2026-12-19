import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { ru } from '@payloadcms/translations/languages/ru'
import path from 'path'
import { buildConfig, type Plugin } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import {
  CalendarDates,
  Clients,
  Events,
  Leads,
  Packages,
  Pages,
  Posts,
  Reviews,
  Services,
} from './collections/content'
import { Redirects } from './collections/redirects'
import { Media, Users } from './collections/system'
import { Footer, Header, Home, Settings } from './globals'
import { Integrations } from './globals/integrations'
import { previewPath } from './lib/preview'
import { migrations } from './migrations'
import { simpleAdmin } from './plugins/simple-admin'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const env = process.env
const siteUrl = (env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
// Во время `next build` миграции не гоняем: их применяет запущенный сервер при старте
const isBuild = env.NEXT_PHASE === 'phase-production-build'

/** Ключ шифрования сессий и паролей интеграций: в продакшене — обязателен и не короче 32 символов */
function payloadSecret() {
  const s = env.PAYLOAD_SECRET || ''
  if (env.NODE_ENV === 'production' && !isBuild && s.length < 32) {
    throw new Error('PAYLOAD_SECRET не задан или короче 32 символов. Сгенерируйте: openssl rand -hex 32')
  }
  return s
}

const plugins: Plugin[] = [
  seoPlugin({
    collections: ['pages', 'services', 'events', 'posts'],
    globals: ['home'],
    uploadsCollection: 'media',
    tabbedUI: true,
    // Кнопки «Сгенерировать» во вкладке SEO: заголовок с хвостом из настроек, описание из «Коротко», картинка из обложки
    generateTitle: async ({ doc, req, globalConfig }) => {
      const s = await req.payload.findGlobal({ slug: 'settings', depth: 0, req })
      if (globalConfig) return s.defaultTitle || s.siteName || ''
      const title = (doc as { title?: string })?.title ?? ''
      return [title, s.titleSuffix || s.siteName].filter(Boolean).join(' | ')
    },
    generateDescription: async ({ doc, req }) => {
      const d = doc as { excerpt?: string | null }
      if (d?.excerpt) return d.excerpt
      return (await req.payload.findGlobal({ slug: 'settings', depth: 0, req })).defaultDescription || ''
    },
    generateImage: ({ doc }) => {
      const d = doc as { cover?: unknown; hoverImage?: unknown }
      const id = (m: unknown) => (m && typeof m === 'object' ? (m as { id: number }).id : (m as number | undefined))
      return id(d?.cover) ?? id(d?.hoverImage) ?? ''
    },
    generateURL: ({ doc, collectionSlug }) => {
      const slug = (doc as { slug?: string })?.slug ?? ''
      return `${siteUrl}${previewPath(collectionSlug, slug)}`
    },
    fields: ({ defaultFields }) => [
      {
        type: 'ui',
        name: 'seoHint',
        admin: {
          components: { Field: '@/components/admin/Note#Note' },
          custom: {
            text:
              'Заголовок отсюда идёт в поиск как есть, целиком: около 50–60 символов, главный запрос ближе к началу (например, «Ведущий на свадьбу в Челябинске»). ' +
              'Пусто — сайт возьмёт название страницы и добавит хвост из «Настройки сайта → Сайт и SEO». ' +
              'Описание — 100–160 символов, своими словами, без повторов с другими страницами. Картинка — 1200×630; пусто — обложка или карточка из заголовка. ' +
              'Ошибки и повторы по всему сайту видны на стартовой панели админки в «Проверке SEO».',
          },
        },
      },
      ...defaultFields,
      {
        name: 'noindex',
        label: 'Скрыть страницу от поисковиков',
        type: 'checkbox',
        defaultValue: false,
        admin: {
          description: 'Для служебных страниц вроде «Спасибо за заявку»: в поиск и sitemap.xml не попадёт.',
        },
      },
    ],
  }),
]

// Файлы: по умолчанию на диске сервера (папка ./data/media). Если задан S3 — в объектное хранилище в РФ.
// Плагин подключён всегда (enabled: false без S3), чтобы карта импортов админки не менялась.
plugins.push(
    s3Storage({
      enabled: Boolean(env.S3_BUCKET),
      collections: { media: true },
      bucket: env.S3_BUCKET || 'disabled',
      config: {
        endpoint: env.S3_ENDPOINT,
        region: env.S3_REGION || 'ru-central1',
        forcePathStyle: true,
        credentials: {
          accessKeyId: env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
)
// Последним: «Простой режим» для вкладок SEO, без вкладки «API» (см. src/plugins/simple-admin.ts)
plugins.push(simpleAdmin())

export default buildConfig({
  serverURL: siteUrl,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' — админка сайта' },
    avatar: 'default', // без запросов к gravatar.com
    // Даты в списках и шапке документа — по-русски, 24 часа (вместо «5:32 ПП»)
    dateFormat: 'd MMMM yyyy, HH:mm',
    components: {
      graphics: {
        Logo: '@/components/admin/Brand#AdminLogo',
        Icon: '@/components/admin/Brand#AdminIcon',
      },
      beforeDashboard: ['@/components/admin/Dashboard#Dashboard', '@/components/admin/SeoCheck#SeoCheck'],
      afterNavLinks: ['@/components/admin/Dashboard#OpenSiteLink'],
      actions: ['@/components/admin/SimpleModeToggle#SimpleModeToggle'],
    },
    // Живой предпросмотр: сайт во фрейме рядом с формой, обновляется после автосохранения
    livePreview: {
      url: ({ data, collectionConfig, globalConfig }) =>
        `${siteUrl}/next/preview?path=${encodeURIComponent(
          globalConfig ? '/' : previewPath(collectionConfig?.slug, data?.slug as string | undefined),
        )}`,
      collections: ['pages', 'services', 'events'],
      globals: ['home'],
      breakpoints: [
        { label: 'Телефон', name: 'mobile', width: 390, height: 844 },
        { label: 'Ноутбук', name: 'laptop', width: 1440, height: 900 },
      ],
    },
  },
  i18n: {
    supportedLanguages: { ru },
    fallbackLanguage: 'ru',
    // Стандартные «Создать новый Дата», «Создание нового Услуга» не согласуются по роду — делаем нейтрально
    translations: {
      ru: {
        general: {
          createNewLabel: 'Добавить: {{label}}',
          creatingNewLabel: 'Новая запись: {{label}}',
          untitled: 'Без названия',
        },
      },
    },
  },
  // Порядок = порядок в меню админки внутри групп «Контент», «Заявки и даты», «Настройки»
  collections: [
    Pages,
    Services,
    Packages,
    Events,
    Reviews,
    Clients,
    Posts,
    Media,
    Leads,
    CalendarDates,
    Users,
    Redirects,
  ],
  globals: [Home, Header, Footer, Settings, Integrations],
  // Видео первого экрана и шоурил: до 100 МБ на файл (длинные ролики лучше ссылкой на VK Видео / Rutube)
  // Как в Caddy (request_body 60MB): видео первого экрана — до 8 МБ, шоурил — ссылкой на VK Видео или Rutube
  upload: { limits: { fileSize: 60 * 1024 * 1024 } },
  // Отложенная публикация (кнопка «Запланировать» у черновика) — задачи выполняет сам сервер раз в минуту
  jobs: {
    autoRun: [{ cron: '* * * * *', queue: 'default', limit: 20 }],
    shouldAutoRun: () => !isBuild,
  },
  editor: lexicalEditor(),
  secret: payloadSecret(),
  // GraphQL сайтом не используется — выключен, меньше открытых точек входа
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: env.DATABASE_URL || '' },
    // Схема меняется только миграциями (pnpm migrate:create): без «тихой» синхронизации в dev-режиме
    push: false,
    prodMigrations: isBuild ? undefined : migrations,
  }),
  email: env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: env.SMTP_FROM || 'site@localhost',
        defaultFromName: 'Сайт Антона Лешко',
        transportOptions: {
          host: env.SMTP_HOST,
          port: Number(env.SMTP_PORT || 465),
          secure: Number(env.SMTP_PORT || 465) === 465,
          auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
        },
      })
    : undefined,
  sharp,
  plugins,
  telemetry: false,
})
