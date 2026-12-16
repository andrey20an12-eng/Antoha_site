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
import { Media, Users } from './collections/system'
import { Footer, Header, Home, Settings } from './globals'
import { Integrations } from './globals/integrations'
import { previewPath } from './lib/preview'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const env = process.env
const siteUrl = (env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
// Во время `next build` миграции не гоняем: их применяет запущенный сервер при старте
const isBuild = env.NEXT_PHASE === 'phase-production-build'

const plugins: Plugin[] = [
  seoPlugin({
    collections: ['pages', 'services', 'events', 'posts'],
    globals: ['home'],
    uploadsCollection: 'media',
    tabbedUI: true,
    generateTitle: ({ doc }) => `${(doc as { title?: string })?.title ?? 'Антон Лешко'} — ведущий в Челябинске`,
    generateURL: ({ doc, collectionSlug }) => {
      const slug = (doc as { slug?: string })?.slug ?? ''
      return `${siteUrl}${previewPath(collectionSlug, slug)}`
    },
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

export default buildConfig({
  serverURL: siteUrl,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' — админка сайта' },
    avatar: 'default', // без запросов к gravatar.com
    components: {
      graphics: {
        Logo: '@/components/admin/Brand#AdminLogo',
        Icon: '@/components/admin/Brand#AdminIcon',
      },
      beforeDashboard: ['@/components/admin/Dashboard#Dashboard'],
      afterNavLinks: ['@/components/admin/Dashboard#OpenSiteLink'],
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
  i18n: { supportedLanguages: { ru }, fallbackLanguage: 'ru' },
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
  ],
  globals: [Home, Header, Footer, Settings, Integrations],
  // Видео первого экрана и шоурил: до 100 МБ на файл (длинные ролики лучше ссылкой на VK Видео / Rutube)
  upload: { limits: { fileSize: 100 * 1024 * 1024 } },
  // Отложенная публикация (кнопка «Запланировать» у черновика) — задачи выполняет сам сервер раз в минуту
  jobs: {
    autoRun: [{ cron: '* * * * *', queue: 'default', limit: 20 }],
    shouldAutoRun: () => !isBuild,
  },
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: env.DATABASE_URL || '' },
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
