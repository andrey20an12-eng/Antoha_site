import { randomBytes } from 'crypto'
import type { Field, GlobalConfig } from 'payload'
import { fullModeOnly } from '../lib/simple-mode'

import { anyone, isAdminField, loggedIn, publishedOrLoggedIn } from '../access'
import { allBlocks } from '../blocks'
import { contactKinds, imageField, link, ROW_LABEL, text, textarea } from '../fields/common'
import { eventTypeOptions } from '../fields/options'
import { GROUP_CONTENT, GROUP_SETTINGS } from '../groups'
import { revalidateGlobal } from '../hooks/revalidate'
import { pingHomeAfterPublish } from '../hooks/seo'
import { CONSENT_TEXT } from '../lib/consent'


/** Из вставленного целиком метатега оставляет только код: <meta name="yandex-verification" content="abc" /> → abc */
const metaCode = (v: unknown) =>
  typeof v === 'string' ? (v.match(/content=["']([^"']+)["']/)?.[1] ?? v).trim() || undefined : v

/** Технические поля видит каждый, а меняет только администратор */
const adminOnly = (f: Field): Field => ({ ...f, access: { update: isAdminField } }) as Field

export const accentOptions = [
  { label: 'Ультрамарин #2F3CFF (основной)', value: '#2F3CFF' },
  { label: 'Красно-оранжевый #E8411C', value: '#E8411C' },
  { label: 'Чёрный #0A0A0A (без цвета)', value: '#0A0A0A' },
]

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Шапка',
  admin: { group: GROUP_SETTINGS, description: 'Верх каждой страницы: логотип, меню и кнопка.' },
  access: { read: anyone, update: loggedIn },
  versions: { max: 20 },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'row',
      fields: [
        text('logoText', { label: 'Логотип (текстом)', max: 24, required: true, example: 'Антон Лешко', width: '50%' }),
        text('tagline', {
          label: 'Строка рядом с логотипом',
          max: 40,
          example: 'Ведущий · Челябинск · с 2019',
          hint: 'Только на компьютере.',
          width: '50%',
        }),
      ],
    },
    {
      name: 'nav',
      label: 'Пункты меню',
      type: 'array',
      labels: { singular: 'пункт меню', plural: 'Пункты меню' },
      maxRows: 6,
      admin: {
        components: { RowLabel: ROW_LABEL },
        initCollapsed: true,
        description: 'Порядок здесь = порядок в меню. Больше 4–5 пунктов на компьютере не помещается красиво.',
      },
      fields: [link({ labelMax: 20, labelExample: 'Форматы' })],
    },
    link({
      name: 'cta',
      label: 'Кнопка в шапке',
      labelMax: 24,
      labelExample: 'Свободна ли дата?',
    }),
    {
      type: 'row',
      fields: [
        {
          name: 'ctaPulse',
          label: 'Пульсирующая точка на кнопке',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '50%' },
        },
        text('menuText', { label: 'Кнопка меню на телефоне', max: 12, example: 'Меню', width: '50%' }),
      ],
    },
  ],
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Подвал',
  admin: { group: GROUP_SETTINGS, description: 'Низ каждой страницы.' },
  access: { read: anyone, update: loggedIn },
  versions: { max: 20 },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    text('copyright', {
      label: 'Подпись слева',
      max: 60,
      example: '© Антон Лешко · Челябинск и область',
      hint: 'Год подставлять не нужно.',
    }),
    {
      name: 'links',
      label: 'Ссылки связи',
      type: 'array',
      labels: { singular: 'ссылку', plural: 'Ссылки связи' },
      maxRows: 8,
      admin: {
        components: { RowLabel: ROW_LABEL },
        initCollapsed: true,
        description: 'Для «Написать или позвонить» без подписи покажется сам контакт, например номер телефона.',
      },
      fields: [link({ labelMax: 24, labelExample: 'Канал @leshkoA' })],
    },
    {
      name: 'showLegal',
      label: 'Показывать реквизиты (из «Настройки сайта → Реквизиты»)',
      type: 'checkbox',
      defaultValue: true,
    },
    link({ name: 'policy', label: 'Ссылка на политику', labelMax: 24, labelExample: 'Политика' }),
  ],
}

const formField = (name: string, label: string, example: string, canHide = true): Field => ({
  type: 'row',
  fields: [
    text(`${name}Label`, { label, max: 28, example, width: canHide ? '70%' : '100%' }),
    ...(canHide
      ? [
          {
            name: `${name}Show`,
            label: 'Показывать',
            type: 'checkbox',
            defaultValue: true,
            admin: { width: '30%' },
          } as Field,
        ]
      : []),
  ],
})

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Настройки сайта',
  admin: { group: GROUP_SETTINGS },
  access: { read: anyone, update: loggedIn },
  versions: { max: 20 },
  hooks: {
    // Ключ IndexNow создаётся сам при первом включении
    beforeChange: [
      ({ data }) => (data?.indexNow && !data.indexNowKey ? { ...data, indexNowKey: randomBytes(16).toString('hex') } : data),
    ],
    afterChange: [revalidateGlobal],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Контакты',
          description: 'Используются везде: в шапке, подвале, кнопках и панели связи на телефоне.',
          fields: [
            { name: 'phone', label: 'Телефон', type: 'text', admin: { placeholder: '+7 900 000-00-00' } },
            { name: 'telegram', label: 'Telegram для связи (без @)', type: 'text', defaultValue: 'antoniosvoboda' },
            { name: 'telegramChannel', label: 'Telegram-канал (без @)', type: 'text', defaultValue: 'leshkoA' },
            { name: 'vk', label: 'Ссылка на VK', type: 'text', admin: { placeholder: 'https://vk.com/…' } },
            { name: 'max', label: 'Ссылка на MAX или WhatsApp', type: 'text' },
            { name: 'email', label: 'E-mail', type: 'email' },
            {
              name: 'workArea',
              label: 'Зона работы',
              type: 'text',
              defaultValue: 'Челябинск и Челябинская область, выезды за город',
            },
          ],
        },
        {
          label: 'Оформление',
          fields: [
            {
              name: 'accent',
              label: 'Цвет акцента',
              type: 'radio',
              defaultValue: '#2F3CFF',
              options: accentOptions,
              admin: {
                description:
                  'Только для действий: «свободно», play, выбранная дата и кнопка заявки. Остальное — чёрное на белом.',
              },
            },
            {
              name: 'photoStyle',
              label: 'Фото и видео на сайте',
              type: 'radio',
              defaultValue: 'color',
              options: [
                { label: 'Цветные — как загружены', value: 'color' },
                { label: 'Чёрно-белые — сайт сам убирает цвет', value: 'bw' },
              ],
              admin: {
                layout: 'horizontal',
                description:
                  'Для всех фото и видео сразу. Файлы в медиатеке не меняются: переключить можно в любой момент. У галереи можно выбрать своё.',
              },
            },
          ],
        },
        {
          label: 'Форма заявки',
          description: 'Одинаковая во всех блоках с формой.',
          fields: [
            {
              name: 'form',
              type: 'group',
              label: false,
              fields: [
                formField('name', 'Поле «Имя»', 'Имя', false),
                formField('contact', 'Поле «Контакт»', 'Телефон или Telegram', false),
                formField('eventType', 'Поле «Тип события»', 'Что празднуем'),
                formField('date', 'Поле «Дата»', 'Дата'),
                formField('guests', 'Поле «Гостей»', 'Сколько гостей'),
                formField('message', 'Поле «Комментарий»', 'Комментарий'),
                {
                  name: 'eventTypes',
                  label: 'Варианты «Что празднуем»',
                  type: 'array',
                  labels: { singular: 'вариант', plural: 'Варианты «Что празднуем»' },
                  admin: {
                    components: { RowLabel: ROW_LABEL },
                    initCollapsed: true,
                    description: 'Порядок и подписи в списке. Пусто — стандартный список.',
                  },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        text('label', { label: 'Подпись', max: 32, required: true, width: '60%' }),
                        {
                          name: 'value',
                          label: 'Тип в заявках',
                          type: 'select',
                          options: eventTypeOptions,
                          required: true,
                          admin: { width: '40%' },
                        },
                      ],
                    },
                  ],
                },
                {
                  ...textarea('consentText', {
                    label: 'Текст согласия на обработку ПДн',
                    max: 400,
                    rows: 3,
                    hint: 'Сохраняется в каждой заявке вместе со временем (152-ФЗ). Менять только вместе с политикой.',
                  }),
                  defaultValue: CONSENT_TEXT,
                },
                text('consentLinkText', { label: 'Ссылка на политику в согласии', max: 40, example: 'политике конфиденциальности' }),
                {
                  type: 'row',
                  fields: [
                    text('submitText', { label: 'Кнопка', max: 24, example: 'Отправить заявку', width: '50%' }),
                    text('sendingText', { label: 'Кнопка во время отправки', max: 24, example: 'Отправляю…', width: '50%' }),
                  ],
                },
                text('successTitle', { label: 'Заголовок после отправки', max: 40, example: 'Заявка у меня' }),
                textarea('successText', {
                  label: 'Текст после отправки',
                  max: 200,
                  example: 'Отвечу в течение дня. Если срочно — напишите в Telegram.',
                }),
                textarea('errorText', {
                  label: 'Текст при ошибке',
                  max: 200,
                  example: 'Не получилось отправить. Напишите мне в Telegram — так даже быстрее.',
                }),
                {
                  name: 'thankYouPage',
                  label: 'Страница «Спасибо» после отправки',
                  type: 'relationship',
                  relationTo: 'pages',
                  admin: { description: 'Пусто — сообщение покажется прямо на месте формы.' },
                },
              ],
            },
          ],
        },
        {
          label: 'Панель связи (телефон)',
          description: 'Закреплена внизу экрана на телефоне.',
          fields: [
            {
              name: 'contactBar',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'show',
                  label: 'Показывать панель',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'icons',
                  label: 'Круглые кнопки слева',
                  type: 'select',
                  hasMany: true,
                  options: contactKinds,
                  defaultValue: ['telegram', 'phone'],
                  admin: { description: 'Не больше трёх. Кнопка без заполненного контакта скрывается сама.' },
                  validate: (v: unknown) => !Array.isArray(v) || v.length <= 3 || 'Не больше трёх кнопок',
                },
                link({ name: 'main', label: 'Большая кнопка', labelMax: 22, labelExample: 'Свободна ли дата?' }),
              ],
            },
          ],
        },
        {
          label: 'Реквизиты',
          description: 'Для доверия Яндекса и HR-отделов. Без реквизитов строка в подвале не показывается.',
          fields: [
            { name: 'legalName', label: 'ИП / самозанятый (как в документах)', type: 'text' },
            { name: 'inn', label: 'ИНН', type: 'text' },
            { name: 'ogrnip', label: 'ОГРНИП', type: 'text' },
            { name: 'payments', label: 'Способы оплаты', type: 'text', admin: { placeholder: 'Безналичный расчёт, карта, СБП' } },
          ],
        },
        {
          label: 'Срочность',
          fields: [
            { name: 'urgencyEnabled', label: 'Показывать плашку', type: 'checkbox' },
            text('urgencyText', {
              label: 'Текст плашки',
              max: 80,
              hint: 'Только честно.',
              example: 'На декабрь осталось 3 свободные пятницы',
            }),
          ],
        },
        {
          label: 'Тексты разделов',
          description: 'Тексты страниц, которые собираются автоматически: афиша, блог, политика.',
          fields: [
            {
              name: 'afisha',
              label: 'Афиша (/afisha)',
              type: 'group',
              fields: [
                text('label', { label: 'Подпись секции', max: 40, example: '(05) Афиша' }),
                text('title', { label: 'Главный заголовок страницы', max: 30, example: 'Афиша' }),
                textarea('intro', {
                  label: 'Вступление',
                  max: 200,
                  example: 'Свои вечера: фейковая свадьба, «Городской дозор», игры. Приходите участником — заодно посмотрите, как я веду.',
                }),
                text('upcomingLabel', { label: 'Подпись «Скоро»', max: 30, example: 'Скоро' }),
                text('emptyText', { label: 'Если событий нет', max: 120, example: 'Новых событий пока нет — анонсы первыми в Telegram-канале.' }),
                text('pastLabel', { label: 'Подпись архива', max: 30, example: 'Уже прошли' }),
                text('registerText', { label: 'Кнопка записи', max: 24, example: 'Записаться' }),
                text('formTitle', { label: 'Заголовок формы записи', max: 40, example: 'Записаться на событие' }),
                text('metaTitle', {
                  label: 'Заголовок для поиска',
                  max: 70,
                  example: 'Афиша: фейковая свадьба и квесты в Челябинске',
                  hint: 'Идёт в поиск целиком. Пусто — заголовок раздела + хвост из «Сайт и SEO».',
                }),
                textarea('metaDescription', {
                  label: 'Описание для поиска',
                  max: 160,
                  example: 'Свои вечера ведущего Антона Лешко в Челябинске: фейковая свадьба, «Городской дозор», игры.',
                  hint: 'Пусто — вступление.',
                }),
              ],
            },
            {
              name: 'blog',
              label: 'Блог (/blog)',
              type: 'group',
              fields: [
                text('label', { label: 'Подпись секции', max: 40, example: '(06) Блог' }),
                text('title', { label: 'Главный заголовок страницы', max: 30, example: 'Блог' }),
                textarea('intro', { label: 'Вступление', max: 200 }),
                text('emptyText', { label: 'Если статей нет', max: 120, example: 'Статьи скоро появятся.' }),
                text('metaTitle', {
                  label: 'Заголовок для поиска',
                  max: 70,
                  example: 'Блог ведущего: сценарии, конкурсы, советы',
                  hint: 'Идёт в поиск целиком. Пусто — заголовок раздела + хвост из «Сайт и SEO».',
                }),
                textarea('metaDescription', {
                  label: 'Описание для поиска',
                  max: 160,
                  example: 'Как выбрать ведущего, собрать сценарий и обойтись без пошлых конкурсов.',
                  hint: 'Пусто — вступление.',
                }),
              ],
            },
            {
              name: 'privacyPage',
              label: 'Политика (/privacy)',
              type: 'group',
              fields: [text('title', { label: 'Главный заголовок страницы', max: 60, example: 'Политика обработки персональных данных' })],
            },
          ],
        },
        {
          label: 'Страница 404',
          fields: [
            {
              name: 'notFound',
              type: 'group',
              label: false,
              fields: [
                text('title', { label: 'Заголовок', max: 30, example: 'Такой страницы нет' }),
                textarea('text', { label: 'Текст', max: 160, example: 'Зато есть свободные субботы.' }),
                link({ name: 'button', label: 'Кнопка', labelMax: 24, labelExample: 'На главную' }),
              ],
            },
          ],
        },
        {
          label: 'Сайт и SEO',
          admin: { condition: fullModeOnly },
          description:
            'Как сайт выглядит в Яндексе, Google и в ссылках в мессенджерах. Заголовок и описание конкретной страницы — во вкладке SEO у самой страницы.',
          fields: [
            {
              type: 'collapsible',
              label: 'Заголовки и описание по умолчанию',
              fields: [
                text('siteName', { label: 'Название сайта', max: 40, example: 'Антон Лешко' }),
                text('titleSuffix', {
                  label: 'Хвост заголовка вкладки',
                  max: 50,
                  example: 'Антон Лешко, ведущий в Челябинске',
                  hint: 'Добавляется после названия страницы через «|», если у страницы не задан свой SEO-заголовок.',
                }),
                text('defaultTitle', {
                  label: 'Заголовок, если у страницы нет своего',
                  max: 70,
                  example: 'Антон Лешко — ведущий на свадьбу и корпоратив в Челябинске',
                  hint: 'Запасной вариант для главной и служебных страниц.',
                }),
                textarea('defaultDescription', {
                  label: 'Описание, если у страницы нет своего',
                  max: 160,
                  example: 'Ведущий свадеб, корпоративов и юбилеев в Челябинске и области. Весело без пошлости, работа по договору.',
                  hint: 'Яндекс показывает под заголовком в поиске около 160 символов.',
                }),
              ],
            },
            {
              type: 'collapsible',
              label: 'Картинка для соцсетей',
              admin: { description: 'То, что видно, когда ссылку на сайт присылают в Telegram, VK или WhatsApp.' },
              fields: [
                imageField('ogImage', 'Картинка по умолчанию', '1200×630, когда у страницы нет своей. Лучше всего — Антон + имя.'),
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'ogAuto',
                      label: 'Если картинки нет — собрать из заголовка',
                      type: 'checkbox',
                      defaultValue: true,
                      admin: {
                        width: '50%',
                        description: 'Белая карточка в стиле сайта: имя, крупный заголовок страницы и строка ниже.',
                      },
                    },
                    text('ogTagline', {
                      label: 'Строка внизу карточки',
                      max: 60,
                      example: 'Ведущий мероприятий · Челябинск · с 2019',
                      width: '50%',
                    }),
                  ],
                },
              ],
            },
            {
              type: 'collapsible',
              label: 'Разметка для поисковиков (Schema.org)',
              admin: {
                initCollapsed: true,
                description:
                  'Из этих данных Яндекс и Google понимают, кто вы, где работаете и что предлагаете. Только правда: пустое поле в разметку не попадает.',
              },
              fields: [
                {
                  name: 'schema',
                  type: 'group',
                  label: false,
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        text('jobTitle', { label: 'Кто вы', max: 60, example: 'Ведущий мероприятий', width: '50%' }),
                        {
                          name: 'foundingYear',
                          label: 'Ведёте с года',
                          type: 'number',
                          min: 1990,
                          max: 2100,
                          admin: { width: '50%', placeholder: '2019' },
                        },
                      ],
                    },
                    textarea('description', {
                      label: 'Коротко о себе',
                      max: 300,
                      example: 'Ведущий свадеб, корпоративов, юбилеев и выпускных в Челябинске и области.',
                    }),
                    imageField('portrait', 'Портрет', 'Фото Антона для карточки в поиске. Пусто — в разметке без фото.'),
                    {
                      type: 'row',
                      fields: [
                        text('locality', { label: 'Город', max: 40, example: 'Челябинск', width: '50%' }),
                        text('region', { label: 'Область', max: 60, example: 'Челябинская область', width: '50%' }),
                      ],
                    },
                    {
                      name: 'areaServed',
                      label: 'Где работаете (города и районы)',
                      type: 'array',
                      labels: { singular: 'город', plural: 'города' },
                      admin: {
                        components: { RowLabel: ROW_LABEL },
                        initCollapsed: true,
                        description: 'Только туда, куда реально выезжаете. Пусто — берётся город и область выше.',
                      },
                      fields: [text('name', { label: 'Город или район', max: 60, required: true, example: 'Копейск' })],
                    },
                    text('priceRange', {
                      label: 'Диапазон цен',
                      max: 40,
                      example: 'от 15 000 ₽',
                      hint: 'Только реальные цены. Пусто — не указывается.',
                    }),
                    {
                      name: 'sameAs',
                      label: 'Профили на других сайтах',
                      type: 'array',
                      labels: { singular: 'профиль', plural: 'профили' },
                      admin: {
                        components: { RowLabel: ROW_LABEL },
                        initCollapsed: true,
                        description:
                          'TenChat, Яндекс Услуги, Профи.ру, 2ГИС… Telegram-канал и VK из «Контактов» добавляются сами.',
                      },
                      fields: [
                        {
                          name: 'url',
                          label: 'Адрес профиля',
                          type: 'text',
                          required: true,
                          admin: { placeholder: 'https://tenchat.ru/…' },
                          validate: (v: unknown) =>
                            (typeof v === 'string' && /^https:\/\//.test(v)) || 'Адрес должен начинаться с https://',
                        },
                      ],
                    },
                    {
                      name: 'reviewsMarkup',
                      label: 'Размечать отзывы и рейтинг',
                      type: 'checkbox',
                      defaultValue: true,
                      admin: {
                        description:
                          'В разметку попадают только отзывы с отметками «реальный» и «показывать». Рейтинг считается по их оценкам. Нет таких отзывов — нет и разметки.',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Аналитика',
          admin: { condition: fullModeOnly },
          description: 'Меняет только администратор.',
          fields: [
            adminOnly({ name: 'metrikaId', label: 'Номер счётчика Яндекс Метрики', type: 'text' }),
            adminOnly({
              name: 'yandexVerification',
              label: 'Код подтверждения Яндекс Вебмастера',
              type: 'text',
              admin: {
                placeholder: '1a2b3c4d5e6f7a8b',
                description: 'Только код из content="…" метатега, без кавычек и тега.',
              },
              hooks: { beforeValidate: [({ value }) => metaCode(value)] },
            }),
            adminOnly({
              name: 'googleVerification',
              label: 'Код подтверждения Google Search Console',
              type: 'text',
              admin: { description: 'Необязательно. Тоже только код из метатега.' },
              hooks: { beforeValidate: [({ value }) => metaCode(value)] },
            }),
            adminOnly({
              name: 'allowIndexing',
              label: 'Разрешить поисковикам индексировать сайт',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description:
                  'Снимите галочку, пока сайт на тестовом адресе: robots.txt закроет весь сайт. Перед запуском — вернуть!',
              },
            }),
            adminOnly({
              name: 'indexNow',
              label: 'Сообщать Яндексу о новых и изменённых страницах (IndexNow)',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description:
                  'После «Опубликовать» сайт сам отправляет адрес страницы в Яндекс — новые страницы попадают в поиск быстрее. Ключ создаётся автоматически.',
              },
            }),
            {
              name: 'indexNowKey',
              label: 'Ключ IndexNow',
              type: 'text',
              access: { update: () => false },
              admin: { readOnly: true, condition: (d) => Boolean(d?.indexNow) },
            },
            {
              type: 'ui',
              name: 'webmasterSteps',
              admin: {
                components: { Field: '@/components/admin/Note#Note' },
                custom: {
                  text:
                    'Яндекс Вебмастер — по шагам (webmaster.yandex.ru):\n' +
                    '1. «Добавить сайт» → адрес сайта с https://.\n' +
                    '2. Способ подтверждения «Метатег»: скопируйте код из content="…" в поле выше, сохраните, нажмите «Проверить».\n' +
                    '3. «Индексирование → Файлы Sitemap»: добавьте адрес-сайта/sitemap.xml.\n' +
                    '4. «Информация о сайте → Регион сайта»: Челябинск.\n' +
                    '5. Через неделю загляните в «Диагностика» и «Страницы в поиске».\n' +
                    'robots.txt и sitemap.xml сайт собирает сам. Метки UTM, yclid и другие убраны из индекса директивой Clean-param.',
                },
              },
            },
            {
              type: 'ui',
              name: 'metrikaGoals',
              admin: {
                components: { Field: '@/components/admin/Note#Note' },
                custom: {
                  text:
                    'Цели, которые сайт отправляет в Метрику. В Метрике: Настройки → Цели → «JavaScript-событие», идентификатор — как в списке:\n' +
                    'lead — заявка отправлена (главная цель)\n' +
                    'form_start — начали заполнять форму\n' +
                    'lead_error — заявка не ушла (ошибка в полях или сбой)\n' +
                    'date_pick — выбрали дату в чипах\n' +
                    'telegram_click, phone_click, vk_click, max_click, email_click — клики по контактам\n' +
                    'video_play — запустили шоурил\n' +
                    'codeword — сработало кодовое слово\n' +
                    'Вебвизор не записывает то, что вводят в форму.',
                },
              },
            },
          ],
        },
        {
          label: 'Политика ПДн',
          fields: [{ name: 'privacyPolicy', label: 'Политика обработки персональных данных', type: 'richText' }],
        },
      ],
    },
  ],
}

const legacy = (f: Field): Field => ({ ...f, admin: { ...(f.admin ?? {}), hidden: true } }) as Field

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Главная страница',
  admin: {
    group: GROUP_CONTENT,
    description: 'Главная собирается из блоков: добавляйте, скрывайте и перетаскивайте.',
  },
  // Черновик главной видят только вошедшие в админку
  access: { read: publishedOrLoggedIn, update: loggedIn },
  versions: { drafts: { autosave: { interval: 1500 }, schedulePublish: true }, max: 30 },
  hooks: { afterChange: [revalidateGlobal, pingHomeAfterPublish] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Блоки',
          fields: [
            {
              name: 'layout',
              label: 'Блоки главной',
              type: 'blocks',
              labels: { singular: 'блок', plural: 'блоки' },
              blocks: allBlocks,
              admin: { initCollapsed: true },
            },
          ],
        },
        {
          label: 'Кодовые слова',
          description: 'Пасхалки: посетитель набирает слово на клавиатуре или кликает по нему в тексте.',
          fields: [
            {
              name: 'codeWords',
              label: 'Слова',
              type: 'array',
              labels: { singular: 'слово', plural: 'Слова' },
              admin: { components: { RowLabel: ROW_LABEL }, initCollapsed: true },
              fields: [
                text('word', { label: 'Слово (заглавными)', max: 16, required: true, example: 'НАДО' }),
                textarea('message', { label: 'Что ответит сайт', max: 200, required: true }),
                text('linkLabel', { label: 'Текст кнопки бонуса', max: 32 }),
                { name: 'linkUrl', label: 'Ссылка бонуса (например, чек-лист)', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
    // Поля v1: скрыты, остаются в базе до переноса вёрстки (этап 3), затем удаляются миграцией
    legacy({ name: 'heroEyebrow', type: 'text' }),
    legacy({ name: 'heroTitle', type: 'text' }),
    legacy({ name: 'heroSubtitle', type: 'textarea' }),
    legacy({ name: 'heroVideo', type: 'upload', relationTo: 'media' }),
    legacy({ name: 'heroPoster', type: 'upload', relationTo: 'media' }),
    legacy({
      name: 'timeline',
      type: 'array',
      fields: [
        { name: 'time', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'guests', type: 'textarea' },
        { name: 'host', type: 'textarea' },
      ],
    }),
    legacy({
      name: 'process',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
      ],
    }),
  ],
}
