import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isAdminField, loggedIn } from '../access'
import { revalidateHooks } from '../hooks/revalidate'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Пользователь', plural: 'Пользователи' },
  admin: { useAsTitle: 'email', group: 'Настройки' },
  auth: { maxLoginAttempts: 7, lockTime: 15 * 60 * 1000 },
  access: {
    read: loggedIn,
    create: isAdmin,
    update: ({ req, id }) => (req.user as { role?: string } | null)?.role === 'admin' || req.user?.id === id,
    delete: isAdmin,
  },
  fields: [
    { name: 'name', label: 'Имя', type: 'text' },
    {
      name: 'role',
      label: 'Роль',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      options: [
        { label: 'Администратор', value: 'admin' },
        { label: 'Редактор (без пользователей и удаления заявок)', value: 'editor' },
      ],
      access: { update: isAdminField },
      saveToJWT: true,
    },
  ],
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Файл', plural: 'Медиатека' },
  admin: { group: 'Сайт' },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: revalidateHooks,
  upload: {
    staticDir: process.env.MEDIA_DIR || 'media',
    mimeTypes: ['image/*', 'video/mp4', 'video/webm', 'application/pdf'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 480 },
      { name: 'card', width: 960 },
      { name: 'wide', width: 1920 },
    ],
    formatOptions: { format: 'webp', options: { quality: 82 } },
    adminThumbnail: 'thumb',
  },
  fields: [
    {
      name: 'alt',
      label: 'Описание картинки (alt)',
      type: 'text',
      required: true,
      admin: { description: 'Что на фото, своими словами. Нужно для Яндекса и незрячих посетителей.' },
    },
  ],
}
