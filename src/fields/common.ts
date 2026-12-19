import type { Field, GroupField, TextField, TextareaField } from 'payload'
import { fullModeOnly } from '../lib/simple-mode'

/**
 * Общие поля админки. Подписи и подсказки — для человека без технического опыта:
 * в каждой подсказке пример и разумный лимит длины под дизайн v4.
 */

export const ROW_LABEL = '@/components/admin/RowLabel#RowLabel'
export const BLOCK_LABEL = '@/components/admin/RowLabel#BlockLabel'

type TextOpts = {
  label: string
  max?: number
  required?: boolean
  example?: string
  hint?: string
  width?: string
  placeholder?: string
}

const describe = ({ hint, example, max }: TextOpts) =>
  [hint, example ? `Пример: «${example}».` : '', max ? `До ${max} символов.` : ''].filter(Boolean).join(' ')

export const text = (name: string, o: TextOpts): TextField => ({
  name,
  label: o.label,
  type: 'text',
  required: o.required,
  maxLength: o.max,
  admin: {
    description: describe(o) || undefined,
    placeholder: o.placeholder ?? o.example,
    width: o.width,
  },
})

export const textarea = (name: string, o: TextOpts & { rows?: number }): TextareaField => ({
  name,
  label: o.label,
  type: 'textarea',
  required: o.required,
  maxLength: o.max,
  admin: {
    description: describe(o) || undefined,
    placeholder: o.placeholder ?? o.example,
    rows: o.rows ?? 2,
    width: o.width,
  },
})

/** Моно-подпись секции вида «(01) Что я веду» */
export const sectionLabel = (example: string): TextField =>
  text('label', {
    label: 'Подпись секции (мелким моноширинным)',
    max: 40,
    example,
    hint: 'Пусто — подписи не будет.',
  })

const anchorPattern = /^[a-z0-9-]+$/

/** У каждого блока: «Скрыть» и «Якорь». Стоят первой строкой, чтобы до них не нужно было листать. */
export const blockSettings: Field = {
  type: 'row',
  fields: [
    {
      name: 'hidden',
      label: 'Скрыть блок на сайте',
      type: 'checkbox',
      defaultValue: false,
      admin: { width: '40%', description: 'Блок остаётся в админке, но посетители его не видят.' },
    },
    {
      name: 'anchor',
      label: 'Якорь',
      type: 'text',
      maxLength: 32,
      admin: {
        width: '60%',
        description: 'Необязательно. Латиницей, без #, например «date». Тогда на блок можно сослаться из меню или кнопки.',
        // Техническое поле: в «Простом режиме» скрыто, значение сохраняется
        condition: fullModeOnly,
      },
      validate: (v: unknown) =>
        !v || (typeof v === 'string' && anchorPattern.test(v)) || 'Только строчные латинские буквы, цифры и дефис',
    },
  ],
}

export const contactKinds = [
  { label: 'Telegram (личный)', value: 'telegram' },
  { label: 'Telegram-канал', value: 'channel' },
  { label: 'Телефон (звонок)', value: 'phone' },
  { label: 'VK', value: 'vk' },
  { label: 'MAX / WhatsApp', value: 'max' },
  { label: 'E-mail', value: 'email' },
]

export const siteRoutes = [
  { label: 'Главная', value: '/' },
  { label: 'Афиша', value: '/afisha' },
  { label: 'Блог', value: '/blog' },
  { label: 'Политика конфиденциальности', value: '/privacy' },
]

type LinkOpts = {
  name?: string
  label?: string
  /** Показывать поле «Подпись» */
  withLabel?: boolean
  labelMax?: number
  labelExample?: string
  description?: string
}

/**
 * Ссылка, которую понимает человек без технического опыта:
 * «К разделу этой страницы», «На страницу сайта», «Главная, афиша, блог», «Написать или позвонить» (адрес из настроек) или «На другой сайт».
 */
export const link = ({
  name = 'link',
  label = 'Ссылка',
  withLabel = true,
  labelMax = 40,
  labelExample,
  description,
}: LinkOpts = {}): GroupField => ({
  name,
  label,
  type: 'group',
  admin: { hideGutter: true, description },
  fields: [
    ...(withLabel
      ? [text('label', { label: 'Подпись', max: labelMax, example: labelExample, hint: 'Текст ссылки или кнопки.' })]
      : []),
    {
      name: 'type',
      label: 'Куда ведёт',
      type: 'radio',
      defaultValue: 'anchor',
      options: [
        { label: 'К разделу этой страницы', value: 'anchor' },
        { label: 'На страницу сайта', value: 'doc' },
        { label: 'Главная, афиша, блог', value: 'route' },
        { label: 'Написать или позвонить', value: 'contact' },
        { label: 'На другой сайт', value: 'url' },
      ],
      admin: { layout: 'horizontal' },
    },
    {
      name: 'anchor',
      label: 'Раздел',
      type: 'text',
      admin: {
        condition: (_, s) => s?.type === 'anchor',
        placeholder: 'date',
        description:
          'Короткое имя раздела: date — форма заявки и свободные даты, formats — список форматов, video — шоурил. ' +
          'Раздел другой страницы: /korporativ#date.',
      },
    },
    {
      name: 'doc',
      label: 'Страница',
      type: 'relationship',
      relationTo: ['pages', 'services', 'events', 'posts'],
      admin: { condition: (_, s) => s?.type === 'doc' },
    },
    {
      name: 'route',
      label: 'Раздел',
      type: 'select',
      options: siteRoutes,
      admin: { condition: (_, s) => s?.type === 'route' },
    },
    {
      name: 'contact',
      label: 'Канал связи',
      type: 'select',
      options: contactKinds,
      admin: {
        condition: (_, s) => s?.type === 'contact',
        description: 'Адрес берётся из «Настройки сайта → Контакты»: поменяли там — поменялось везде.',
      },
    },
    {
      name: 'url',
      label: 'Адрес',
      type: 'text',
      admin: { condition: (_, s) => s?.type === 'url', placeholder: 'https://yandex.ru/maps/…' },
      // Пустой адрес допустим: ссылка просто не покажется (удобно для заготовок «[ЗАПОЛНИТЬ]»)
      validate: (v: unknown) =>
        !v || (typeof v === 'string' && /^(https?:\/\/|mailto:|tel:|\/)/.test(v)) ||
        'Адрес должен начинаться с https://, / , tel: или mailto:',
    },
    {
      name: 'newTab',
      label: 'Открывать в новой вкладке',
      type: 'checkbox',
      admin: { condition: (_, s) => s?.type === 'url' },
    },
  ],
})

/** Картинка или видео из медиатеки с фильтром по типу */
export const imageField = (name: string, label: string, description?: string, required = false): Field => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
  required,
  filterOptions: { mimeType: { contains: 'image' } },
  admin: { description },
})

export const videoField = (name: string, label: string, description?: string): Field => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
  filterOptions: { mimeType: { contains: 'video' } },
  admin: { description },
})

/** Источник: автоматически или выбрать вручную */
export const sourceField = (autoLabel: string, manualLabel = 'Выбрать вручную'): Field => ({
  name: 'source',
  label: 'Что показывать',
  type: 'radio',
  defaultValue: 'auto',
  options: [
    { label: autoLabel, value: 'auto' },
    { label: manualLabel, value: 'manual' },
  ],
  admin: { layout: 'horizontal' },
})

export const isManual = (_: unknown, s: Record<string, unknown>) => s?.source === 'manual'

/**
 * Данные видео для поисковиков (разметка VideoObject). Без названия, даты и обложки разметки не будет:
 * Яндекс и Google такие видео не принимают.
 */
export const videoMetaField: Field = {
  name: 'videoMeta',
  label: 'Для поисковиков',
  type: 'group',
  admin: {
    description:
      'Чтобы видео показывалось в Яндекс Видео и Google: название, о чём оно и когда опубликовано. Обложку берём из поля «Обложка».',
  },
  fields: [
    text('name', { label: 'Название видео', max: 100, example: 'Шоурил ведущего Антона Лешко' }),
    textarea('description', { label: 'О чём видео', max: 300, example: 'Фрагменты свадеб и корпоративов за сезон.' }),
    {
      type: 'row',
      fields: [
        {
          name: 'uploadDate',
          label: 'Дата публикации',
          type: 'date',
          admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } },
        },
        {
          name: 'durationSec',
          label: 'Длительность, секунд',
          type: 'number',
          min: 1,
          admin: { width: '50%', placeholder: '60' },
        },
      ],
    },
  ],
}
