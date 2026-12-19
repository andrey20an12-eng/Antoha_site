import type { Block, Field } from 'payload'

import { blockTitles, type BlockSlug } from './labels'

import {
  BLOCK_LABEL,
  blockSettings,
  imageField,
  isManual,
  link,
  ROW_LABEL,
  sectionLabel,
  sourceField,
  text,
  textarea,
  videoField,
  videoMetaField,
} from '../fields/common'

/**
 * Блоки страниц в стиле v4 «Белый». Из них собираются главная, посадочные услуг и страницы из «Страниц».
 * У каждого блока: «Скрыть» и «Якорь» первой строкой, картинка-превью в окне выбора, подсказки с примерами.
 */
const L = (singular: string, plural: string) => ({ singular, plural })

const define = (b: Omit<Block, 'imageURL' | 'fields' | 'slug'> & { slug: BlockSlug; fields: Field[] }): Block => ({
  ...b,
  imageURL: `/admin/blocks/${b.slug}.svg`,
  imageAltText: typeof b.labels?.singular === 'string' ? b.labels.singular : b.slug,
  admin: { ...b.admin, disableBlockName: true, components: { Label: BLOCK_LABEL } },
  fields: [blockSettings, ...b.fields],
})

const headingField = (example: string, max = 60) => text('heading', { label: 'Заголовок', max, example })

/* ───────────── Блоки главной v4 ───────────── */

export const HeroVideoBlock = define({
  slug: 'heroVideo',
  labels: L('Первый экран с видео', 'Первые экраны с видео'),
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Тексты',
          fields: [
            text('eyebrow', {
              label: 'Надзаголовок (компьютер)',
              max: 70,
              example: 'Ведущий мероприятий в Челябинске · на',
              hint: 'Мелкая строка над заголовком. Если ниже заданы сменяющиеся слова, они встанут в конце этой строки.',
            }),
            text('eyebrowMobile', {
              label: 'Надзаголовок (телефон)',
              max: 40,
              example: 'Ведущий в Челябинске · с 2019',
              hint: 'Пусто — как на компьютере.',
            }),
            {
              name: 'rotatingWords',
              label: 'Сменяющиеся слова',
              type: 'array',
              labels: { singular: 'слово', plural: 'Сменяющиеся слова' },
              maxRows: 8,
              admin: {
                description: 'Меняются по кругу каждые 2,4 секунды. Пример: свадьбу, корпоратив, юбилей, выпускной.',
                components: { RowLabel: ROW_LABEL },
                initCollapsed: true,
              },
              fields: [text('word', { label: 'Слово', max: 16, required: true, example: 'свадьбу' })],
            },
            text('title', {
              label: 'Главный заголовок — самый крупный текст',
              max: 28,
              required: true,
              example: 'Чувствую зал',
              hint: 'Огромными буквами капсом. Чем короче, тем сильнее.',
            }),
            textarea('subtitle', {
              label: 'Подзаголовок',
              max: 120,
              example: 'Свадьбы, корпоративы, юбилеи. Весело без пошлости, активно в меру.',
            }),
            link({
              name: 'primary',
              label: 'Главная кнопка',
              labelMax: 32,
              labelExample: 'Проверить свободную дату',
            }),
            link({
              name: 'secondary',
              label: 'Вторая ссылка (под кнопкой)',
              labelMax: 40,
              labelExample: 'или написать в Telegram',
              description: 'Пусто — ссылки не будет.',
            }),
          ],
        },
        {
          label: 'Видео',
          fields: [
            videoField(
              'video',
              'Видео (компьютер, 16:9)',
              'mp4 или webm, 8–12 секунд, без звука или с тихим звуком, до 8 МБ. Ч/б, светлый ключ.',
            ),
            videoField('videoMobile', 'Видео (телефон, вертикальное 4:5)', 'Пусто — на телефоне покажется то же видео.'),
            imageField('poster', 'Постер', 'Кадр, который виден, пока видео грузится.'),
            {
              type: 'row',
              fields: [
                {
                  name: 'showSound',
                  label: 'Показывать кнопку звука',
                  type: 'checkbox',
                  defaultValue: true,
                  admin: { width: '34%' },
                },
                text('soundOffText', { label: 'Подпись «без звука»', max: 20, example: 'Без звука', width: '33%' }),
                text('soundOnText', { label: 'Подпись «со звуком»', max: 20, example: 'Звук включён', width: '33%' }),
              ],
            },
          ],
        },
      ],
    },
  ],
})

export const FormatsListBlock = define({
  slug: 'formatsList',
  labels: L('Список форматов', 'Списки форматов'),
  fields: [
    sectionLabel('(01) Что я веду'),
    text('hint', {
      label: 'Подсказка справа (только компьютер)',
      max: 30,
      example: 'Наведите — покажу',
    }),
    sourceField('Услуги с галочкой «Показывать на главной»', 'Выбрать услуги вручную'),
    {
      name: 'services',
      label: 'Услуги',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      admin: {
        condition: isManual,
        description: 'Порядок здесь = порядок на сайте. Перетаскивайте, чтобы поменять.',
      },
    },
    textarea('more', {
      label: 'Строка «А ещё»',
      max: 160,
      example: 'А ещё: выпускные · гендер-пати · детские праздники от 8 лет · под ключ с диджеем, декором и съёмкой',
    }),
    textarea('moreMobile', {
      label: 'Строка «А ещё» (телефон)',
      max: 90,
      hint: 'Пусто — как на компьютере.',
    }),
  ],
})

export const StatementBlock = define({
  slug: 'statement',
  labels: L('Фраза крупно', 'Фразы крупно'),
  fields: [
    textarea('text', {
      label: 'Главная фраза',
      max: 140,
      required: true,
      example: 'Профессионализм — это когда гости не замечают накладок.',
    }),
    textarea('muted', {
      label: 'Продолжение (серым)',
      max: 80,
      example: 'А вы помните, что чувствовали.',
    }),
  ],
})

export const ClientsMarqueeBlock = define({
  slug: 'clientsMarquee',
  labels: L('Бегущая строка клиентов', 'Бегущие строки клиентов'),
  fields: [
    sourceField('Клиенты с галочкой «В бегущей строке»', 'Выбрать клиентов вручную'),
    {
      name: 'clients',
      label: 'Клиенты',
      type: 'relationship',
      relationTo: 'clients',
      hasMany: true,
      admin: { condition: isManual },
    },
    sectionLabel('(02) Мне доверяли'),
    text('caption', {
      label: 'Подпись справа',
      max: 60,
      example: '700 гостей в одном зале — бизнес-клуб «Терра»',
      hint: 'Только реальные цифры.',
    }),
    text('captionMobile', { label: 'Подпись (телефон)', max: 40, hint: 'Пусто — как на компьютере.' }),
  ],
})

export const ShowreelBlock = define({
  slug: 'showreel',
  labels: L('Шоурил и отзыв', 'Шоурилы и отзывы'),
  fields: [
    {
      name: 'videoSource',
      label: 'Откуда видео',
      type: 'radio',
      defaultValue: 'embed',
      options: [
        { label: 'Ссылка на VK Видео / Rutube / YouTube', value: 'embed' },
        { label: 'Файл из медиатеки', value: 'upload' },
      ],
      admin: {
        layout: 'horizontal',
        description: 'Длинное видео лучше давать ссылкой: сайт останется быстрым.',
      },
    },
    {
      name: 'embedUrl',
      label: 'Ссылка на видео',
      type: 'text',
      admin: {
        condition: (_, s) => s?.videoSource === 'embed',
        placeholder: 'https://vkvideo.ru/video-123_456',
      },
    },
    { ...videoField('video', 'Видеофайл'), admin: { condition: (_, s) => s?.videoSource === 'upload' } } as Field,
    imageField('poster', 'Обложка', 'Ч/б кадр 16:8. Видео загрузится только после нажатия на play.'),
    text('buttonText', { label: 'Подпись у кнопки play', max: 32, example: 'Смотреть, как это было' }),
    videoMetaField,
    {
      name: 'reviewMode',
      label: 'Отзыв под видео',
      type: 'radio',
      defaultValue: 'auto',
      options: [
        { label: 'Главный отзыв (галочка в «Отзывах»)', value: 'auto' },
        { label: 'Выбрать вручную', value: 'manual' },
        { label: 'Без отзыва', value: 'none' },
      ],
      admin: { layout: 'horizontal' },
    },
    {
      name: 'review',
      label: 'Отзыв',
      type: 'relationship',
      relationTo: 'reviews',
      filterOptions: { verified: { equals: true } },
      admin: {
        condition: (_, s) => s?.reviewMode === 'manual',
        description: 'Видны только отзывы с отметкой «реальный». Непроверенные на сайт не попадают.',
      },
    },
    link({
      name: 'allReviews',
      label: 'Кнопка «Все отзывы»',
      labelMax: 32,
      labelExample: 'Все отзывы на Яндекс Картах',
      description: 'Пусто — кнопки не будет.',
    }),
  ],
})

export const ProcessBlock = define({
  slug: 'process',
  labels: L('Как я работаю', 'Как я работаю'),
  fields: [
    sectionLabel('(03) Как я работаю'),
    headingField('Как мы работаем'),
    {
      name: 'steps',
      label: 'Шаги',
      type: 'array',
      labels: { singular: 'шаг', plural: 'Шаги' },
      minRows: 1,
      maxRows: 7,
      admin: { components: { RowLabel: ROW_LABEL }, initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            text('title', { label: 'Шаг', max: 16, required: true, example: 'Договор', width: '34%' }),
            text('text', { label: 'Коротко', max: 40, example: 'Предоплата — дата ваша', width: '33%' }),
            text('textMobile', { label: 'Совсем коротко (телефон)', max: 22, example: 'дата ваша', width: '33%' }),
          ],
        },
      ],
    },
    {
      name: 'highlightLast',
      label: 'Выделить последний шаг акцентом',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
})

export const DateCheckBlock = define({
  slug: 'dateCheck',
  labels: L('Проверка даты + заявка', 'Проверка даты + заявка'),
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Заголовок',
          fields: [
            sectionLabel('(04) Заявка'),
            textarea('heading', {
              label: 'Заголовок',
              max: 40,
              required: true,
              example: 'Свободна ли ваша дата?',
              hint: 'Перенос строки (Enter) сохранится на компьютере.',
            }),
          ],
        },
        {
          label: 'Даты',
          description: 'Занятость берётся из «Заявки и даты → Календарь занятости».',
          fields: [
            text('datesLabel', { label: 'Подпись над датами', max: 30, example: 'Ближайшие субботы' }),
            {
              type: 'row',
              fields: [
                {
                  name: 'weekday',
                  label: 'День недели',
                  type: 'select',
                  defaultValue: '6',
                  options: [
                    { label: 'Пятницы', value: '5' },
                    { label: 'Субботы', value: '6' },
                    { label: 'Воскресенья', value: '0' },
                  ],
                  admin: { width: '50%' },
                },
                {
                  name: 'count',
                  label: 'Сколько дат показывать',
                  type: 'number',
                  defaultValue: 6,
                  min: 2,
                  max: 12,
                  admin: { width: '50%', step: 1 },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                text('freeLabel', { label: 'Метка «свободно»', max: 12, example: 'свободно', width: '33%' }),
                text('holdLabel', { label: 'Метка «бронь»', max: 12, example: 'бронь', width: '33%' }),
                text('busyLabel', { label: 'Метка «занято»', max: 12, example: 'занято', width: '34%' }),
              ],
            },
            textarea('hintText', {
              label: 'Текст до выбора даты',
              max: 90,
              example: 'Нажмите на субботу — или укажите любую дату в заявке.',
            }),
            textarea('freeText', {
              label: 'Ответ, если дата свободна',
              max: 90,
              example: '{date} свободно. Оставьте контакт — придержу дату за вами.',
              hint: '{date} заменится на выбранную дату.',
            }),
            textarea('holdText', {
              label: 'Ответ, если предварительная бронь',
              max: 90,
              example: 'На {date} уже есть предварительная бронь. Оставьте контакт — сообщу, если освободится.',
            }),
            textarea('busyText', {
              label: 'Ответ, если занято',
              max: 90,
              example: '{date} уже занято. Посмотрите соседние даты.',
            }),
          ],
        },
        {
          label: 'Форма',
          description: 'Подписи полей, согласие и сообщения — в «Настройки сайта → Форма заявки».',
          fields: [
            {
              name: 'showForm',
              label: 'Показывать форму заявки',
              type: 'checkbox',
              defaultValue: true,
            },
            link({
              name: 'altLink',
              label: 'Ссылка рядом с кнопкой',
              labelMax: 24,
              labelExample: 'или Telegram',
              description: 'Пусто — ссылки не будет.',
            }),
          ],
        },
      ],
    },
  ],
})

export const EventStripBlock = define({
  slug: 'eventStrip',
  labels: L('Ближайшее событие', 'Ближайшие события'),
  fields: [
    sourceField('Ближайшее событие с галочкой «Полоской на главной»', 'Выбрать событие'),
    {
      name: 'event',
      label: 'Событие',
      type: 'relationship',
      relationTo: 'events',
      admin: { condition: isManual },
    },
    sectionLabel('Ближайшее событие'),
    text('ctaText', { label: 'Подпись ссылки', max: 20, example: 'Записаться' }),
    {
      type: 'ui',
      name: 'eventStripNote',
      admin: {
        components: { Field: '@/components/admin/Note#Note' },
        custom: { text: 'Если подходящего будущего события нет, полоска сама скрывается.' },
      },
    },
  ],
})

export const GalleryBlock = define({
  slug: 'gallery',
  labels: L('Галерея', 'Галереи'),
  fields: [
    sectionLabel('(05) Как это выглядит'),
    headingField('Как это выглядит'),
    {
      name: 'layout',
      label: 'Раскладка',
      type: 'select',
      defaultValue: 'grid',
      options: [
        { label: 'Сетка', value: 'grid' },
        { label: 'Лента с прокруткой', value: 'strip' },
        { label: 'Одно большое + два малых', value: 'feature' },
      ],
    },
    {
      name: 'photoStyle',
      label: 'Цвет фото в этой галерее',
      type: 'select',
      defaultValue: 'inherit',
      options: [
        { label: 'Как на всём сайте', value: 'inherit' },
        { label: 'Цветные', value: 'color' },
        { label: 'Чёрно-белые', value: 'bw' },
      ],
      admin: { description: 'Общий выбор — «Настройки сайта → Оформление → Фото и видео на сайте».' },
    },
    {
      name: 'images',
      label: 'Фото',
      type: 'array',
      labels: { singular: 'фото', plural: 'Фото' },
      minRows: 1,
      maxRows: 24,
      admin: { components: { RowLabel: ROW_LABEL }, initCollapsed: true },
      fields: [
        imageField('image', 'Фото', undefined, true),
        text('caption', { label: 'Подпись', max: 60, example: 'Свадьба в «Александре», декабрь 2026' }),
      ],
    },
  ],
})

/* ───────────── Блоки посадочных (перерисуются под v4) ───────────── */

export const HeroBlock = define({
  slug: 'hero',
  labels: L('Первый экран с фото', 'Первые экраны с фото'),
  fields: [
    text('eyebrow', { label: 'Надзаголовок', max: 70, example: 'Ведущий на свадьбу · Челябинск' }),
    text('heading', { label: 'Главный заголовок — самый крупный текст', max: 40, required: true, example: 'Свадьба без тамады из 2005-го' }),
    textarea('subheading', { label: 'Подзаголовок', max: 160 }),
    imageField('image', 'Фото', 'Ч/б, светлый ключ.'),
    link({ name: 'primary', label: 'Кнопка', labelMax: 32, labelExample: 'Проверить свободную дату' }),
  ],
})

export const PainsBlock = define({
  slug: 'pains',
  labels: L('Страхи клиента', 'Страхи клиента'),
  fields: [
    sectionLabel('(01) Чего вы боитесь'),
    headingField('Чего вы боитесь — и правильно'),
    {
      name: 'items',
      label: 'Пункты',
      type: 'array',
      labels: { singular: 'пункт', plural: 'Пункты' },
      maxRows: 8,
      admin: { components: { RowLabel: ROW_LABEL }, initCollapsed: true },
      fields: [
        text('title', { label: 'Страх', max: 60, required: true, example: 'Пошлые конкурсы' }),
        textarea('answer', { label: 'Как я это снимаю', max: 200 }),
      ],
    },
  ],
})

export const ContentBlock = define({
  slug: 'content',
  labels: L('Текст', 'Тексты'),
  fields: [sectionLabel('(02) Обо мне'), headingField('Обо мне'), { name: 'body', label: 'Текст', type: 'richText' }],
})

export const VideoBlock = define({
  slug: 'video',
  labels: L('Видео', 'Видео'),
  fields: [
    sectionLabel('(03) Видео'),
    headingField('Как это было'),
    {
      name: 'url',
      label: 'Ссылка на видео (VK Видео, Rutube, YouTube)',
      type: 'text',
      required: true,
    },
    imageField('poster', 'Обложка'),
    text('caption', { label: 'Подпись', max: 80 }),
    videoMetaField,
  ],
})

export const ReviewsBlock = define({
  slug: 'reviews',
  labels: L('Отзывы', 'Отзывы'),
  fields: [
    sectionLabel('(04) Отзывы'),
    headingField('Что говорят после праздника'),
    {
      name: 'reviews',
      label: 'Какие отзывы показать',
      type: 'relationship',
      relationTo: 'reviews',
      hasMany: true,
      filterOptions: { verified: { equals: true } },
      admin: { description: 'Пусто — свежие проверенные отзывы по типу этой услуги.' },
    },
    link({ name: 'allReviews', label: 'Кнопка «Все отзывы»', labelMax: 32, description: 'Пусто — кнопки не будет.' }),
  ],
})

export const PackagesBlock = define({
  slug: 'packages',
  labels: L('Пакеты и цены', 'Пакеты и цены'),
  fields: [
    sectionLabel('(05) Пакеты'),
    headingField('Пакеты'),
    {
      name: 'packages',
      label: 'Пакеты',
      type: 'relationship',
      relationTo: 'packages',
      hasMany: true,
      admin: { description: 'Пусто — пакеты, привязанные к этой услуге.' },
    },
    textarea('note', { label: 'Примечание под пакетами', max: 160, example: 'Выезд по области — по договорённости.' }),
  ],
})

export const FaqBlock = define({
  slug: 'faq',
  labels: L('Вопросы и ответы', 'Вопросы и ответы'),
  fields: [
    sectionLabel('(06) Вопросы'),
    headingField('Частые вопросы'),
    {
      name: 'items',
      label: 'Вопросы',
      type: 'array',
      admin: {
        components: { RowLabel: ROW_LABEL },
        initCollapsed: true,
        description: 'Попадают в разметку FAQ для Яндекса и Google.',
      },
      fields: [
        text('question', { label: 'Вопрос', max: 120, required: true }),
        textarea('answer', { label: 'Ответ', max: 600, required: true, rows: 3 }),
      ],
    },
  ],
})

export const CtaBlock = define({
  slug: 'cta',
  labels: L('Призыв к действию', 'Призывы к действию'),
  fields: [
    textarea('heading', { label: 'Заголовок', max: 50, required: true, example: 'Проверим, свободна ли ваша дата?' }),
    textarea('text', { label: 'Текст', max: 200 }),
    link({ name: 'button', label: 'Кнопка', labelMax: 32, labelExample: 'Написать в Telegram' }),
    {
      name: 'showForm',
      label: 'Показать форму заявки',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
})

/** Все блоки: ими собирается любая страница. Первые — блоки главной v4. */
export const allBlocks: Block[] = [
  HeroVideoBlock,
  FormatsListBlock,
  StatementBlock,
  ClientsMarqueeBlock,
  ShowreelBlock,
  ProcessBlock,
  DateCheckBlock,
  EventStripBlock,
  GalleryBlock,
  HeroBlock,
  PainsBlock,
  ContentBlock,
  VideoBlock,
  ReviewsBlock,
  PackagesBlock,
  FaqBlock,
  CtaBlock,
]

// Подписи блоков в списке и в окне выбора должны совпадать
for (const b of allBlocks) {
  if (blockTitles[b.slug as BlockSlug] !== b.labels?.singular) {
    throw new Error(`Подпись блока ${b.slug} расходится с src/blocks/labels.ts`)
  }
}
