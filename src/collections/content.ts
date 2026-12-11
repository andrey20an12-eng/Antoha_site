import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, loggedIn, publishedOrLoggedIn } from '../access'
import { serviceBlocks } from '../blocks'
import { eventTypeOptions } from '../fields/options'
import { slugField } from '../fields/slug'
import { revalidateHooks } from '../hooks/revalidate'

const contentAccess = { read: publishedOrLoggedIn, create: loggedIn, update: loggedIn, delete: loggedIn }
const plainAccess = { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn }

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Услуга', plural: 'Услуги (посадочные)' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'eventType', 'slug', '_status'],
    group: 'Сайт',
    description: 'Отдельная страница под каждую услугу: свадьба, корпоратив, юбилей…',
  },
  access: contentAccess,
  versions: { drafts: true, maxPerDoc: 30 },
  hooks: revalidateHooks,
  defaultSort: 'order',
  fields: [
    { name: 'title', label: 'Название', type: 'text', required: true },
    slugField(),
    { name: 'eventType', label: 'Тип события', type: 'select', options: eventTypeOptions, required: true },
    {
      name: 'excerpt',
      label: 'Коротко (для карточки на главной)',
      type: 'textarea',
      maxLength: 180,
    },
    { name: 'cover', label: 'Обложка карточки', type: 'upload', relationTo: 'media' },
    {
      name: 'order',
      label: 'Порядок',
      type: 'number',
      defaultValue: 10,
      admin: { position: 'sidebar' },
    },
    {
      name: 'layout',
      label: 'Блоки страницы',
      type: 'blocks',
      blocks: serviceBlocks,
    },
  ],
}

export const Packages: CollectionConfig = {
  slug: 'packages',
  labels: { singular: 'Пакет', plural: 'Пакеты и цены' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'service', 'priceFrom'], group: 'Сайт' },
  access: plainAccess,
  hooks: revalidateHooks,
  defaultSort: 'order',
  fields: [
    { name: 'title', label: 'Название пакета', type: 'text', required: true },
    { name: 'service', label: 'Услуга', type: 'relationship', relationTo: 'services' },
    {
      name: 'priceFrom',
      label: 'Цена «от», ₽',
      type: 'number',
      admin: { description: 'Только реальная цена от Антона. Пусто — на сайте будет «по запросу».' },
    },
    { name: 'priceNote', label: 'Уточнение к цене', type: 'text' },
    {
      name: 'features',
      label: 'Что входит',
      type: 'array',
      fields: [{ name: 'text', label: 'Пункт', type: 'text', required: true }],
    },
    { name: 'highlighted', label: 'Выделить как популярный', type: 'checkbox' },
    { name: 'order', label: 'Порядок', type: 'number', defaultValue: 10, admin: { position: 'sidebar' } },
  ],
}

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Событие', plural: 'Афиша' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'startsAt', 'venue', '_status'],
    group: 'Сайт',
    description: 'Фейковая свадьба, «Городской дозор» и другие свои события. Прошедшие сами уходят в архив.',
  },
  access: contentAccess,
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: revalidateHooks,
  defaultSort: 'startsAt',
  fields: [
    { name: 'title', label: 'Название', type: 'text', required: true },
    slugField(),
    {
      name: 'startsAt',
      label: 'Дата и время начала',
      type: 'date',
      required: true,
      admin: { date: { pickerAppearance: 'dayAndTime', displayFormat: 'd MMMM yyyy, HH:mm' } },
    },
    { name: 'venue', label: 'Площадка', type: 'text' },
    { name: 'address', label: 'Адрес', type: 'text' },
    { name: 'price', label: 'Стоимость участия', type: 'text', admin: { description: 'Например: 2 500 ₽' } },
    {
      name: 'registrationUrl',
      label: 'Ссылка на регистрацию (Timepad и т. п.)',
      type: 'text',
      admin: { description: 'Пусто — на сайте будет форма заявки на участие.' },
    },
    { name: 'excerpt', label: 'Коротко', type: 'textarea', maxLength: 220 },
    { name: 'cover', label: 'Обложка', type: 'upload', relationTo: 'media' },
    { name: 'description', label: 'Описание', type: 'richText' },
  ],
}

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  labels: { singular: 'Отзыв', plural: 'Отзывы' },
  admin: {
    useAsTitle: 'author',
    defaultColumns: ['author', 'eventType', 'source', 'verified', 'published'],
    group: 'Сайт',
    description: 'Только реальные отзывы с подтверждённым источником. Выдуманные не публикуем.',
  },
  access: plainAccess,
  hooks: revalidateHooks,
  defaultSort: '-eventDate',
  fields: [
    { name: 'author', label: 'Имя', type: 'text', required: true },
    { name: 'role', label: 'Кто это (пара, HR компании…)', type: 'text' },
    { name: 'eventType', label: 'Тип события', type: 'select', options: eventTypeOptions },
    { name: 'eventDate', label: 'Дата праздника', type: 'date' },
    { name: 'text', label: 'Текст отзыва', type: 'textarea', required: true },
    { name: 'photo', label: 'Фото', type: 'upload', relationTo: 'media' },
    { name: 'videoUrl', label: 'Видеоотзыв (ссылка)', type: 'text' },
    {
      name: 'source',
      label: 'Где оставлен',
      type: 'select',
      required: true,
      options: [
        { label: 'Яндекс Карты', value: 'yandex' },
        { label: '2ГИС', value: '2gis' },
        { label: 'Горько', value: 'gorko' },
        { label: 'VK', value: 'vk' },
        { label: 'Telegram / переписка', value: 'telegram' },
        { label: 'Лично / видео', value: 'direct' },
      ],
    },
    { name: 'sourceUrl', label: 'Ссылка на оригинал', type: 'text' },
    {
      name: 'verified',
      label: 'Отзыв реальный, есть согласие на публикацию',
      type: 'checkbox',
      admin: { position: 'sidebar' },
    },
    {
      name: 'published',
      label: 'Показывать на сайте',
      type: 'checkbox',
      admin: { position: 'sidebar', description: 'Показывается, только если отмечено и это, и «реальный».' },
    },
  ],
}

export const Clients: CollectionConfig = {
  slug: 'clients',
  labels: { singular: 'Клиент / кейс', plural: 'Клиенты и кейсы' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'publicAllowed'], group: 'Сайт' },
  access: plainAccess,
  hooks: revalidateHooks,
  defaultSort: 'order',
  fields: [
    { name: 'name', label: 'Компания', type: 'text', required: true },
    { name: 'logo', label: 'Логотип', type: 'upload', relationTo: 'media' },
    { name: 'caseTitle', label: 'Кейс: что за событие', type: 'text' },
    { name: 'caseText', label: 'Кейс: что сделали и что получилось', type: 'textarea' },
    { name: 'guests', label: 'Гостей', type: 'number' },
    {
      name: 'publicAllowed',
      label: 'Есть согласие показывать публично',
      type: 'checkbox',
      admin: { position: 'sidebar', description: 'Без галочки компания на сайте не появится.' },
    },
    { name: 'order', label: 'Порядок', type: 'number', defaultValue: 10, admin: { position: 'sidebar' } },
  ],
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Статья', plural: 'Блог' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'publishedAt', '_status'], group: 'Сайт' },
  access: contentAccess,
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: revalidateHooks,
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', label: 'Заголовок', type: 'text', required: true },
    slugField(),
    {
      name: 'publishedAt',
      label: 'Дата публикации',
      type: 'date',
      admin: { position: 'sidebar' },
      defaultValue: () => new Date().toISOString(),
    },
    { name: 'excerpt', label: 'Анонс', type: 'textarea', maxLength: 240 },
    { name: 'cover', label: 'Обложка', type: 'upload', relationTo: 'media' },
    { name: 'content', label: 'Текст', type: 'richText', required: true },
  ],
}

export const CalendarDates: CollectionConfig = {
  slug: 'dates',
  typescript: { interface: 'CalendarDate' },
  labels: { singular: 'Дата', plural: 'Календарь занятости' },
  admin: {
    useAsTitle: 'date',
    defaultColumns: ['date', 'status', 'note'],
    group: 'Заявки',
    description: 'Отмечайте занятые и забронированные даты — работает кнопка «Проверить дату» на сайте.',
  },
  // Публично не читается: посетитель получает только статус через форму на сайте
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  defaultSort: 'date',
  fields: [
    {
      name: 'date',
      label: 'Дата',
      type: 'date',
      required: true,
      unique: true,
      admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } },
    },
    {
      name: 'status',
      label: 'Статус',
      type: 'select',
      required: true,
      defaultValue: 'busy',
      options: [
        { label: 'Занята', value: 'busy' },
        { label: 'Предварительная бронь', value: 'hold' },
        { label: 'Свободна', value: 'free' },
      ],
    },
    { name: 'note', label: 'Заметка (видите только вы)', type: 'text' },
  ],
}

export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'Заявка', plural: 'Заявки' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'eventType', 'date', 'contact', 'status', 'createdAt'],
    group: 'Заявки',
  },
  access: {
    create: () => false, // только через форму на сайте (серверный код)
    read: loggedIn,
    update: loggedIn,
    delete: isAdmin,
  },
  defaultSort: '-createdAt',
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create') return doc
        const { notifyNewLead } = await import('../lib/notify')
        // не блокируем ответ посетителю
        void notifyNewLead(doc, req.payload).catch((e) => req.payload.logger.error(e))
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'status',
      label: 'Статус',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'Новая', value: 'new' },
        { label: 'В работе', value: 'in_progress' },
        { label: 'Договор', value: 'contract' },
        { label: 'Отказ', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'managerNote', label: 'Заметка', type: 'textarea', admin: { position: 'sidebar' } },
    { name: 'name', label: 'Имя', type: 'text', required: true },
    { name: 'contact', label: 'Телефон или Telegram', type: 'text', required: true },
    { name: 'eventType', label: 'Тип события', type: 'select', options: eventTypeOptions },
    { name: 'date', label: 'Дата праздника', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
    { name: 'guests', label: 'Гостей', type: 'number' },
    { name: 'message', label: 'Комментарий', type: 'textarea' },
    {
      type: 'collapsible',
      label: 'Служебное',
      admin: { initCollapsed: true },
      fields: [
        { name: 'page', label: 'Страница', type: 'text' },
        { name: 'utm', label: 'UTM-метки', type: 'text' },
        { name: 'consent', label: 'Согласие на обработку ПДн', type: 'checkbox', required: true },
        { name: 'consentText', label: 'Текст согласия', type: 'textarea' },
        { name: 'consentAt', label: 'Время согласия', type: 'date' },
      ],
    },
  ],
}
