import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, loggedIn, publicClientsOrLoggedIn, publishedOrLoggedIn, verifiedReviewsOrLoggedIn } from '../access'
import { allBlocks } from '../blocks'
import { imageField, text } from '../fields/common'
import { eventTypeOptions } from '../fields/options'
import { slugField } from '../fields/slug'
import { GROUP_CONTENT, GROUP_LEADS } from '../groups'
import { revalidateHooks } from '../hooks/revalidate'
import { cleanupEmptyDrafts } from '../hooks/drafts'
import { seoHooks } from '../hooks/seo'

/** Время событий — всегда по Челябинску, кто бы ни открыл админку (иначе из Амстердама 18:00 видно как 14:00) */
const CHELYABINSK = { label: 'Челябинск (UTC+5)', value: 'Asia/Yekaterinburg' }
const chelyabinskTime = { defaultTimezone: CHELYABINSK.value, supportedTimezones: [CHELYABINSK], required: true }

/** Для всего, у чего есть свой адрес: сброс кэша + редирект при смене адреса + IndexNow */
const pageHooks = {
  beforeChange: seoHooks.beforeChange,
  afterChange: [...revalidateHooks.afterChange, ...seoHooks.afterChange, cleanupEmptyDrafts],
  afterDelete: revalidateHooks.afterDelete,
}

const contentAccess = { read: publishedOrLoggedIn, create: loggedIn, update: loggedIn, delete: loggedIn }
const plainAccess = { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn }

/** Черновики, автосохранение и отложенная публикация для всего, что Антон правит как «страницу» */
const draftVersions = (maxPerDoc = 30) => ({
  drafts: { autosave: { interval: 1500 }, schedulePublish: true },
  maxPerDoc,
})

const orderField = (label = 'Порядок') => ({
  name: 'order',
  label,
  type: 'number' as const,
  defaultValue: 10,
  admin: { position: 'sidebar' as const, description: 'Меньше — выше. Шаг 10 оставляет место для новых.' },
})

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Страница', plural: 'Страницы' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    group: GROUP_CONTENT,
    description: 'О себе, Цены, Подарочный сертификат, Партнёрам, Контакты, Игры, Под ключ, «Спасибо за заявку»…',
  },
  access: contentAccess,
  versions: draftVersions(),
  hooks: pageHooks,
  fields: [
    text('title', {
      label: 'Название страницы',
      max: 60,
      required: true,
      example: 'Подарочный сертификат',
      hint: 'Для списка в админке и хлебных крошек. Заголовок на сайте задаётся в первом блоке.',
    }),
    slugField(),
    {
      name: 'layout',
      label: 'Блоки страницы',
      type: 'blocks',
      labels: { singular: 'блок', plural: 'блоки' },
      blocks: allBlocks,
      admin: { initCollapsed: true },
    },
  ],
}


export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Услуга', plural: 'Услуги (посадочные)' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'listName', 'showOnHome', 'homeOrder', '_status'],
    group: GROUP_CONTENT,
    description: 'Посадочная под каждую услугу: свадьба, корпоратив, юбилей… Отсюда же — строки списка форматов на главной.',
  },
  access: contentAccess,
  versions: draftVersions(),
  hooks: pageHooks,
  defaultSort: 'order',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'В списке форматов',
          description: 'Как услуга выглядит строкой в блоке «Список форматов».',
          fields: [
            text('title', {
              label: 'Название услуги',
              max: 60,
              required: true,
              example: 'Ведущий на свадьбу',
              hint: 'Для админки и для Яндекса (title по умолчанию).',
            }),
            {
              type: 'row',
              fields: [
                text('listName', {
                  label: 'Слово в списке форматов',
                  max: 14,
                  example: 'Свадьбы',
                  hint: 'Огромными буквами капсом. Пусто — название услуги.',
                  width: '50%',
                }),
                {
                  name: 'eventType',
                  label: 'Тип события',
                  type: 'select',
                  options: eventTypeOptions,
                  required: true,
                  admin: { width: '50%', description: 'Связывает услугу с заявками, отзывами и пакетами.' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                text('tag', { label: 'Подпись справа', max: 32, example: 'Любимый формат', width: '50%' }),
                text('tagShort', {
                  label: 'Подпись на телефоне',
                  max: 22,
                  example: 'Без кринжа',
                  hint: 'Пусто — основная.',
                  width: '50%',
                }),
              ],
            },
            imageField(
              'hoverImage',
              'Фото за курсором',
              'Всплывает при наведении на строку (на телефоне — миниатюра). Ч/б, вертикальное 4:5.',
            ),
            {
              name: 'excerpt',
              label: 'Коротко (для карточек и описания в поиске)',
              type: 'textarea',
              maxLength: 180,
            },
            imageField('cover', 'Обложка карточки'),
          ],
        },
        {
          label: 'Страница услуги',
          fields: [
            {
              name: 'layout',
              label: 'Блоки страницы',
              type: 'blocks',
              labels: { singular: 'блок', plural: 'блоки' },
              blocks: allBlocks,
              admin: { initCollapsed: true },
            },
          ],
        },
      ],
    },
    slugField(),
    {
      name: 'showOnHome',
      label: 'Показывать на главной',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Строка в списке форматов на главной.' },
    },
    {
      name: 'homeOrder',
      label: 'Порядок на главной',
      type: 'number',
      defaultValue: 10,
      admin: {
        position: 'sidebar',
        condition: (d) => Boolean(d?.showOnHome),
        description: 'Меньше — выше: 10, 20, 30…',
      },
    },
    orderField('Порядок в меню и списках'),
  ],
}

export const Packages: CollectionConfig = {
  slug: 'packages',
  labels: { singular: 'Пакет', plural: 'Пакеты и цены' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'service', 'priceFrom'], group: GROUP_CONTENT },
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
    group: GROUP_CONTENT,
    description: 'Фейковая свадьба, «Городской дозор» и другие свои события. Прошедшие сами уходят в архив.',
  },
  access: contentAccess,
  versions: draftVersions(20),
  hooks: pageHooks,
  defaultSort: 'startsAt',
  fields: [
    { name: 'title', label: 'Название', type: 'text', required: true },
    slugField(),
    {
      name: 'startsAt',
      label: 'Дата и время начала',
      type: 'date',
      timezone: chelyabinskTime,
      required: true,
      admin: { date: { pickerAppearance: 'dayAndTime', displayFormat: 'd MMMM yyyy, HH:mm', timeFormat: 'HH:mm', timeIntervals: 15 } },
    },
    {
      name: 'endsAt',
      label: 'Окончание',
      type: 'date',
      timezone: chelyabinskTime,
      admin: {
        date: { pickerAppearance: 'dayAndTime', displayFormat: 'd MMMM yyyy, HH:mm', timeFormat: 'HH:mm', timeIntervals: 15 },
        description: 'Необязательно. Нужно Яндексу и Google для карточки события.',
      },
    },
    {
      name: 'eventStatus',
      label: 'Статус',
      type: 'select',
      defaultValue: 'scheduled',
      options: [
        { label: 'По плану', value: 'scheduled' },
        { label: 'Перенесено', value: 'rescheduled' },
        { label: 'Отложено (новой даты пока нет)', value: 'postponed' },
        { label: 'Отменено', value: 'cancelled' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'venue', label: 'Площадка', type: 'text' },
    { name: 'address', label: 'Адрес', type: 'text' },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          label: 'Стоимость участия',
          type: 'text',
          admin: { width: '50%', description: 'Как написать на сайте. Например: 2 500 ₽' },
        },
        {
          name: 'priceAmount',
          label: 'Цена числом, ₽',
          type: 'number',
          min: 0,
          admin: {
            width: '50%',
            description: 'Для поисковиков: 2500. Бесплатно — 0. Пусто — цена в разметку не попадёт.',
          },
        },
      ],
    },
    {
      name: 'registrationUrl',
      label: 'Ссылка на регистрацию (Timepad и т. п.)',
      type: 'text',
      admin: { description: 'Пусто — на сайте будет форма заявки на участие.' },
    },
    { name: 'excerpt', label: 'Коротко', type: 'textarea', maxLength: 220 },
    imageField('cover', 'Обложка'),
    { name: 'description', label: 'Описание', type: 'richText' },
    {
      name: 'showOnHome',
      label: 'Полоской на главной',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Ближайшее из отмеченных показывается полоской «Ближайшее событие».',
      },
    },
  ],
}

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  labels: { singular: 'Отзыв', plural: 'Отзывы' },
  admin: {
    useAsTitle: 'author',
    defaultColumns: ['author', 'eventType', 'source', 'verified', 'published'],
    group: GROUP_CONTENT,
    description: 'Только реальные отзывы с подтверждённым источником. Выдуманные не публикуем.',
  },
  access: { ...plainAccess, read: verifiedReviewsOrLoggedIn },
  hooks: {
    ...revalidateHooks,
    // Непроверенный отзыв не может быть ни опубликованным, ни главным
    beforeChange: [
      ({ data }) => (data.verified ? data : { ...data, published: false, featured: false }),
    ],
  },
  defaultSort: '-eventDate',
  fields: [
    { name: 'author', label: 'Имя', type: 'text', required: true },
    { name: 'role', label: 'Кто это (пара, HR компании…)', type: 'text' },
    { name: 'eventType', label: 'Тип события', type: 'select', options: eventTypeOptions },
    { name: 'eventDate', label: 'Дата праздника', type: 'date' },
    { name: 'text', label: 'Текст отзыва', type: 'textarea', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'rating',
          label: 'Оценка',
          type: 'number',
          min: 1,
          max: 5,
          admin: {
            width: '50%',
            step: 1,
            description: 'Сколько звёзд поставил автор там, где оставил отзыв (1–5). Не ставил — оставьте пустым.',
          },
        },
        {
          name: 'reviewDate',
          label: 'Когда оставлен отзыв',
          type: 'date',
          admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } },
        },
      ],
    },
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
    {
      name: 'featured',
      label: 'Главный отзыв',
      type: 'checkbox',
      admin: {
        position: 'sidebar',
        condition: (d) => Boolean(d?.verified),
        description: 'Одна фраза под шоурилом на главной. Если отмечено несколько — берётся самый свежий.',
      },
    },
    text('quote', {
      label: 'Короткая цитата для шоурила',
      max: 140,
      hint: 'Самая сильная фраза из этого отзыва, дословно. Пусто — начало текста отзыва.',
    }),
  ],
}

export const Clients: CollectionConfig = {
  slug: 'clients',
  labels: { singular: 'Клиент / кейс', plural: 'Клиенты и кейсы' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'publicAllowed', 'showInMarquee', 'order'], group: GROUP_CONTENT },
  access: { ...plainAccess, read: publicClientsOrLoggedIn },
  hooks: revalidateHooks,
  defaultSort: 'order',
  fields: [
    { name: 'name', label: 'Компания', type: 'text', required: true },
    text('shortName', {
      label: 'Короткое имя (телефон)',
      max: 16,
      example: '«Терра»',
      hint: 'Для бегущей строки на телефоне. Пусто — полное.',
    }),
    imageField('logo', 'Логотип'),
    { name: 'caseTitle', label: 'Кейс: что за событие', type: 'text' },
    { name: 'caseText', label: 'Кейс: что сделали и что получилось', type: 'textarea' },
    { name: 'guests', label: 'Гостей', type: 'number' },
    {
      name: 'publicAllowed',
      label: 'Есть согласие показывать публично',
      type: 'checkbox',
      admin: { position: 'sidebar', description: 'Без галочки компания на сайте не появится.' },
    },
    {
      name: 'showInMarquee',
      label: 'В бегущей строке',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Работает только вместе с согласием выше.' },
    },
    { name: 'order', label: 'Порядок', type: 'number', defaultValue: 10, admin: { position: 'sidebar' } },
  ],
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Статья', plural: 'Блог' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'publishedAt', '_status'], group: GROUP_CONTENT },
  access: contentAccess,
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: pageHooks,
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
    useAsTitle: 'title',
    defaultColumns: ['date', 'status', 'note'],
    group: GROUP_LEADS,
    description:
      'Нажмите на день в календаре и выберите «Занята» или «Бронь» — субботы на сайте обновятся сразу. Неотмеченный день считается свободным.',
    components: { beforeListTable: ['@/components/admin/DatesCalendar#DatesCalendar'] },
  },
  // Публично не читается: посетитель получает только статус через форму на сайте
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: revalidateHooks,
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
    {
      // Название записи в админке: «суббота, 26 декабря 2026 — занята» (вместо «[Без названия]»)
      name: 'title',
      type: 'text',
      admin: { hidden: true },
      hooks: {
        beforeChange: [
          ({ siblingData }) => {
            if (!siblingData?.date) return undefined
            const day = new Date(siblingData.date).toLocaleDateString('ru-RU', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              timeZone: 'Asia/Yekaterinburg',
            })
            const st = { busy: 'занята', hold: 'бронь', free: 'свободна' }[siblingData.status as string] ?? ''
            return st ? `${day} — ${st}` : day
          },
        ],
      },
    },
  ],
}

export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'Заявка', plural: 'Заявки' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'status', 'contact', 'eventType', 'date', 'createdAt'],
    group: GROUP_LEADS,
    description: 'Заявки с сайта, новые сверху. Статус меняйте прямо в списке; нажмите на имя, чтобы открыть заявку и оставить заметку.',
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
      async ({ doc, operation, req, context }) => {
        if (operation !== 'create' || context?.skipNotify) return doc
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
      admin: {
        position: 'sidebar',
        description: 'Меняется и прямо в списке заявок.',
        components: { Cell: '@/components/admin/LeadStatusCell#LeadStatusCell' },
      },
    },
    { name: 'managerNote', label: 'Заметка', type: 'textarea', admin: { position: 'sidebar' } },
    {
      name: 'delivery',
      label: 'Уведомление',
      type: 'text',
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Дошла ли заявка в Telegram и на почту. Настройка: «Настройки → Подключения».',
      },
    },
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
        { name: 'utm', label: 'Источник (UTM, yclid, сайт)', type: 'text' },
        { name: 'consent', label: 'Согласие на обработку ПДн', type: 'checkbox', required: true },
        { name: 'consentText', label: 'Текст согласия', type: 'textarea' },
        { name: 'consentAt', label: 'Время согласия', type: 'date' },
      ],
    },
  ],
}
