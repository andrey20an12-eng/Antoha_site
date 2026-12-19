import type { CollectionConfig, FieldHook } from 'payload'

import { isSimple } from '../lib/simple-mode'

import { isAdmin, loggedIn } from '../access'
import { GROUP_SETTINGS } from '../groups'

/** Служебные адреса: с них редирект делать нельзя, иначе сломается админка или сайт */
const blocked = /^\/(admin|api|_next|next|og)(\/|$)|^\/(robots\.txt|sitemap\.xml|indexnow-key\.txt)$/

/**
 * Приводит адрес к виду «/путь»: убирает домен, параметры, якорь и слэш в конце.
 * Кириллицу хранит как есть, чтобы её можно было прочитать в админке.
 */
export const normalizePath = (v: unknown): string | undefined => {
  if (typeof v !== 'string' || !v.trim()) return undefined
  let p = v.trim()
  try {
    if (/^https?:\/\//i.test(p)) p = new URL(p).pathname
  } catch {
    /* оставляем как есть, ниже проверит валидация */
  }
  p = p.split(/[?#]/)[0]
  try {
    p = decodeURIComponent(p)
  } catch {
    /* адрес с битой кодировкой оставляем как есть */
  }
  if (!p.startsWith('/')) p = `/${p}`
  return p.length > 1 ? p.replace(/\/+$/, '') : p
}

const normalize: FieldHook = ({ value }) => normalizePath(value)

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: { singular: 'Редирект', plural: 'Редиректы' },
  admin: {
    useAsTitle: 'from',
    defaultColumns: ['from', 'toType', 'code', 'active', 'note'],
    group: GROUP_SETTINGS,
    // Техническое: в «Простом режиме» раздела нет в меню (автоматические 301 при смене адреса работают всегда)
    hidden: ({ user }) => isSimple(user),
    description:
      'Переадресация со старых адресов на новые: Яндекс переносит позиции, посетители не видят «404». Когда меняете адрес опубликованной страницы, редирект создаётся сам.',
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: isAdmin },
  hooks: {
    // Карта редиректов кэшируется в памяти сервера — после правки сбрасываем
    afterChange: [() => void bumpRedirects()],
    afterDelete: [() => void bumpRedirects()],
  },
  defaultSort: 'from',
  fields: [
    {
      name: 'from',
      label: 'Старый адрес',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        placeholder: '/svadba-old',
        description: 'Путь на этом сайте, например «/uslugi/svadba». Можно вставить ссылку целиком — домен уберётся сам.',
      },
      hooks: { beforeValidate: [normalize] },
      validate: (v: unknown) =>
        (typeof v === 'string' && v.startsWith('/') && v !== '/' && !blocked.test(v)) ||
        'Нужен путь вида /stary-adres. Главную и служебные адреса (/admin, /api…) переадресовать нельзя.',
    },
    {
      name: 'toType',
      label: 'Куда вести',
      type: 'radio',
      defaultValue: 'doc',
      options: [
        { label: 'Страница сайта', value: 'doc' },
        { label: 'Адрес вручную', value: 'path' },
      ],
      admin: { layout: 'horizontal' },
    },
    {
      name: 'toDoc',
      label: 'Страница',
      type: 'relationship',
      relationTo: ['services', 'pages', 'events', 'posts'],
      admin: {
        condition: (_, s) => s?.toType !== 'path',
        description: 'Если потом поменяете адрес этой страницы, редирект поведёт на новый сам.',
      },
      validate: (v: unknown, { siblingData }: { siblingData: Record<string, unknown> }) =>
        siblingData?.toType === 'path' || Boolean(v) || 'Выберите страницу',
    },
    {
      name: 'toPath',
      label: 'Новый адрес',
      type: 'text',
      admin: {
        condition: (_, s) => s?.toType === 'path',
        placeholder: '/svadba или https://…',
        description: 'Путь на этом сайте (/svadba, /afisha, /) или полная ссылка на другой сайт.',
      },
      validate: (v: unknown, { siblingData }: { siblingData: Record<string, unknown> }) => {
        if (siblingData?.toType !== 'path') return true
        if (typeof v !== 'string' || !/^(\/|https?:\/\/)/.test(v)) return 'Адрес должен начинаться с / или https://'
        return normalizePath(v) !== siblingData?.from || 'Новый адрес совпадает со старым'
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'code',
          label: 'Тип',
          type: 'select',
          defaultValue: '301',
          required: true,
          options: [
            { label: '301 — навсегда (обычно нужен этот)', value: '301' },
            { label: '302 — временно', value: '302' },
          ],
          admin: { width: '60%' },
        },
        {
          name: 'active',
          label: 'Включён',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '40%' },
        },
      ],
    },
    { name: 'note', label: 'Заметка', type: 'text', admin: { description: 'Для себя: откуда этот адрес.' } },
  ],
}

/** Сообщает серверу, что карту редиректов пора перечитать (см. src/proxy.ts) */
export function bumpRedirects() {
  const g = globalThis as { __redirectsVersion?: number }
  g.__redirectsVersion = (g.__redirectsVersion ?? 0) + 1
}
