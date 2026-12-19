import type { CollectionConfig, ImageSize } from 'payload'

import { anyone, isAdmin, isAdminField, loggedIn } from '../access'
import { GROUP_CONTENT, GROUP_SETTINGS } from '../groups'
import { revalidateHooks } from '../hooks/revalidate'

type WithRole = { role?: string; id?: number | string } | null | undefined
const roleOf = (u: unknown) => (u as WithRole)?.role

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Пользователь', plural: 'Пользователи' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'role'],
    group: GROUP_SETTINGS,
    // Редактор не управляет учётками: раздел ему не виден
    hidden: ({ user }) => roleOf(user) !== 'admin',
  },
  auth: {
    // 5 неверных паролей — вход блокируется на 15 минут (подбор пароля)
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    // Сессия живёт 8 часов, cookie недоступна скриптам страницы и не уходит на чужие сайты
    tokenExpiration: 8 * 60 * 60,
    cookies: {
      sameSite: 'Lax',
      secure: (process.env.SITE_URL || '').startsWith('https://'),
    },
  },
  access: {
    // Администратор видит всех, редактор — только себя
    read: ({ req }) => (roleOf(req.user) === 'admin' ? true : req.user ? { id: { equals: req.user.id } } : false),
    create: isAdmin,
    update: ({ req, id }) => roleOf(req.user) === 'admin' || (Boolean(req.user) && req.user?.id === id),
    delete: isAdmin,
  },
  hooks: {
    // Самая первая учётка всегда администратор, иначе в админке некому будет управлять доступом
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        return totalDocs === 0 ? { ...data, role: 'admin' } : data
      },
    ],
  },
  fields: [
    { name: 'name', label: 'Имя', type: 'text' },
    {
      name: 'role',
      label: 'Роль',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Администратор — всё, включая пользователей и аналитику', value: 'admin' },
        { label: 'Редактор — тексты, фото, даты и заявки', value: 'editor' },
      ],
      access: { update: isAdminField },
      saveToJWT: true,
      admin: { description: 'Антону — «Редактор». Технические настройки меняет администратор.' },
    },
    {
      name: 'simpleMode',
      label: 'Простой режим',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description:
          'Включён — в админке видно только нужное для текстов, фото, дат и заявок. Технические поля (якоря, SEO, аналитика) скрыты, но продолжают работать. ' +
          'Переключается и кнопкой «Простой режим» в шапке админки.',
      },
    },
  ],
}

/** Ширины под дизайн: 480 (миниатюры, телефон), 960 (карточки), 1920 (на весь экран). WebP + AVIF. */
const sizes: ImageSize[] = [
  ['thumb', 480],
  ['card', 960],
  ['wide', 1920],
].flatMap(([name, width]) => [
  { name: name as string, width: width as number, withoutEnlargement: true, formatOptions: { format: 'webp', options: { quality: 80 } } },
  {
    name: `${name}Avif`,
    width: width as number,
    withoutEnlargement: true,
    formatOptions: { format: 'avif', options: { quality: 60, effort: 4 } },
  },
])

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Файл', plural: 'Медиатека' },
  admin: {
    group: GROUP_CONTENT,
    defaultColumns: ['filename', 'alt', 'mimeType', 'filesize'],
    description: 'Фото (jpg, png, webp) и короткие видео (mp4, webm). Лучше светлые кадры: дневной свет, светлый фон. Цвет или ч/б — «Настройки сайта → Оформление».',
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: revalidateHooks,
  upload: {
    staticDir: process.env.MEDIA_DIR || 'media',
    // Без SVG: в SVG можно спрятать скрипт. Логотипы клиентов — PNG или WebP
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4', 'video/webm', 'application/pdf'],
    focalPoint: true,
    crop: true,
    imageSizes: sizes,
    adminThumbnail: 'thumb',
  },
  fields: [
    {
      name: 'alt',
      label: 'Описание (alt)',
      type: 'text',
      required: true,
      maxLength: 160,
      admin: {
        description:
          'Что на фото или видео, своими словами. Пример: «Антон с микрофоном у свадебного стола». Нужно для Яндекса и незрячих посетителей.',
      },
    },
    {
      name: 'poster',
      label: 'Постер видео',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: {
        condition: (d) => typeof d?.mimeType === 'string' && d.mimeType.startsWith('video/'),
        description: 'Кадр, который виден до загрузки видео.',
      },
    },
    {
      name: 'credit',
      label: 'Автор фото или видео',
      type: 'text',
      admin: { description: 'Например: «Фото — Евгения Foxy». Покажется мелкой подписью, если блок это умеет.' },
    },
  ],
}
