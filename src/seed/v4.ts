/**
 * Стартовое наполнение под дизайн v4 «Белый»: `pnpm seed:v4`.
 * Повторный запуск безопасен: глобалы перезаписываются, услуги и клиенты ищутся по адресу и имени.
 *
 * Правило проекта: никаких выдуманных отзывов, цифр, цен и клиентов.
 * Клиенты из открытых источников заводятся БЕЗ согласия на показ — галочку ставит Антон, когда подтвердит.
 * Отзывы не заводятся вовсе: блок шоурила без проверенного отзыва показывает только видео.
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { defaults } from '../lib/defaults'

const ctx = { disableRevalidate: true }

const anchor = (label: string, a: string) => ({ label, type: 'anchor' as const, anchor: a })
const contact = (label: string, c: 'telegram' | 'channel' | 'phone' | 'vk' | 'max' | 'email') => ({
  label,
  type: 'contact' as const,
  contact: c,
})
const route = (label: string, r: '/' | '/afisha' | '/blog' | '/privacy') => ({ label, type: 'route' as const, route: r })

const services = [
  {
    slug: 'svadba',
    title: 'Ведущий на свадьбу',
    listName: 'Свадьбы',
    eventType: 'wedding',
    tag: 'Любимый формат',
    home: 10,
  },
  {
    slug: 'korporativ',
    title: 'Ведущий на корпоратив',
    listName: 'Корпоративы',
    eventType: 'corporate',
    tag: 'Без кринжа и с таймингом',
    tagShort: 'Без кринжа',
    home: 20,
  },
  {
    slug: 'yubiley',
    title: 'Ведущий на юбилей и день рождения',
    listName: 'Юбилеи',
    eventType: 'birthday',
    tag: 'Праздник про человека',
    home: 30,
  },
  {
    slug: 'igry',
    title: 'Игры: мафия, «Бункер», квиз, ЧГК, данетки',
    listName: 'Игры',
    eventType: 'games',
    tag: 'Мафия · Бункер · Квиз · ЧГК',
    tagShort: 'Мафия · Бункер · Квиз',
    home: 40,
  },
  { slug: 'vypusknoy', title: 'Ведущий на выпускной', listName: 'Выпускные', eventType: 'graduation' },
  { slug: 'gender-pati', title: 'Ведущий на гендер-пати', listName: 'Гендер-пати', eventType: 'gender' },
  { slug: 'detskiy-prazdnik', title: 'Детский праздник от 8 лет', listName: 'Детские', eventType: 'kids' },
] as const

const clients = [
  { name: 'Балтика', order: 10 },
  { name: 'Челзнак', order: 20 },
  { name: 'Т-Банк', order: 30 },
  { name: 'Бизнес-клуб «Терра»', shortName: '«Терра»', guests: 700, order: 40 },
]

async function upsertServices(payload: Payload) {
  for (const [i, s] of services.entries()) {
    const home = 'home' in s ? s.home : undefined
    const data = {
      title: s.title,
      slug: s.slug,
      listName: s.listName,
      eventType: s.eventType,
      tag: 'tag' in s ? s.tag : undefined,
      tagShort: 'tagShort' in s ? s.tagShort : undefined,
      showOnHome: Boolean(home),
      homeOrder: home ?? 100,
      order: (i + 1) * 10,
      // Посадочные без текста не публикуем, кроме четырёх строк главной: их наполнит этап 5
      _status: home ? ('published' as const) : ('draft' as const),
    }
    const found = await payload.find({ collection: 'services', where: { slug: { equals: s.slug } }, limit: 1, draft: true })
    if (found.docs[0]) {
      await payload.update({ collection: 'services', id: found.docs[0].id, data, context: ctx, draft: !home })
    } else {
      await payload.create({ collection: 'services', data, context: ctx, draft: !home })
    }
  }
}

async function upsertClients(payload: Payload) {
  for (const c of clients) {
    const found = await payload.find({ collection: 'clients', where: { name: { equals: c.name } }, limit: 1 })
    if (found.docs[0]) continue // не перетираем галочку согласия, если её уже поставили
    await payload.create({
      collection: 'clients',
      data: { ...c, publicAllowed: false, showInMarquee: true },
      context: ctx,
    })
  }
}

async function seed() {
  const payload = await getPayload({ config })

  await upsertServices(payload)
  await upsertClients(payload)

  await payload.updateGlobal({
    slug: 'settings',
    context: ctx,
    data: {
      accent: '#2F3CFF',
      form: {
        nameLabel: 'Имя',
        contactLabel: 'Телефон или Telegram',
        eventTypeLabel: 'Что празднуем',
        eventTypeShow: true,
        dateLabel: 'Дата',
        dateShow: false,
        guestsLabel: 'Сколько гостей',
        guestsShow: false,
        messageLabel: 'Комментарий',
        messageShow: false,
        eventTypes: [
          { label: 'Свадьба', value: 'wedding' },
          { label: 'Корпоратив', value: 'corporate' },
          { label: 'Юбилей или день рождения', value: 'birthday' },
          { label: 'Выпускной', value: 'graduation' },
          { label: 'Гендер-пати', value: 'gender' },
          { label: 'Детский праздник', value: 'kids' },
          { label: 'Игры', value: 'games' },
        ],
        consentLinkText: 'политике конфиденциальности',
        submitText: 'Отправить заявку',
        sendingText: 'Отправляю…',
        successTitle: 'Заявка у меня',
        successText: 'Отвечу в течение дня. Если срочно — напишите в Telegram.',
        errorText: 'Не получилось отправить. Напишите мне в Telegram — так даже быстрее.',
      },
      contactBar: {
        show: true,
        icons: ['telegram', 'phone'],
        main: anchor('Свободна ли дата?', '/#date'),
      },
      notFound: {
        title: 'Такой страницы нет',
        text: 'Зато, возможно, есть свободная суббота.',
        button: route('На главную', '/'),
      },
      siteName: 'Антон Лешко',
      titleSuffix: 'Антон Лешко, ведущий в Челябинске',
    },
  })

  await payload.updateGlobal({
    slug: 'header',
    context: ctx,
    data: {
      logoText: 'Антон Лешко',
      tagline: 'Ведущий · Челябинск · с 2019',
      nav: [
        { link: anchor('Форматы', '/#formats') },
        { link: anchor('Видео', '/#video') },
        { link: route('Афиша', '/afisha') },
        { link: anchor('Контакты', '/#date') },
      ],
      cta: anchor('Свободна ли дата?', '/#date'),
      ctaPulse: true,
      menuText: 'Меню',
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    context: ctx,
    data: {
      copyright: '© Антон Лешко · Челябинск и область',
      links: [
        { link: contact('Telegram', 'telegram') },
        { link: contact('', 'channel') },
        { link: contact('VK', 'vk') },
        { link: contact('', 'phone') },
      ],
      showLegal: true,
      policy: route('Политика', '/privacy'),
    },
  })

  await payload.updateGlobal({
    slug: 'home',
    context: ctx,
    data: {
      _status: 'published',
      codeWords: defaults.codeWords,
      layout: [
        {
          blockType: 'heroVideo',
          eyebrow: 'Ведущий мероприятий в Челябинске · на',
          eyebrowMobile: 'Ведущий в Челябинске · с 2019',
          rotatingWords: ['свадьбу', 'корпоратив', 'юбилей', 'выпускной'].map((word) => ({ word })),
          title: 'Чувствую зал',
          subtitle: 'Свадьбы, корпоративы, юбилеи. Весело без пошлости, активно в меру.',
          primary: anchor('Проверить свободную дату', 'date'),
          secondary: contact('или написать в Telegram', 'telegram'),
          showSound: true,
          soundOffText: 'Без звука',
          soundOnText: 'Звук включён',
        },
        {
          blockType: 'formatsList',
          anchor: 'formats',
          label: '(01) Что я веду',
          hint: 'Наведите — покажу',
          source: 'auto',
          more: 'А ещё: выпускные · гендер-пати · детские праздники от 8 лет · под ключ с диджеем, декором и съёмкой',
          moreMobile: 'А ещё: выпускные · гендер-пати · детские от 8 лет · под ключ',
        },
        {
          blockType: 'statement',
          text: 'Профессионализм — это когда гости не замечают накладок.',
          muted: 'А вы помните, что чувствовали.',
        },
        {
          blockType: 'clientsMarquee',
          source: 'auto',
          label: '(02) Мне доверяли',
          caption: '700 гостей в одном зале — бизнес-клуб «Терра»',
          captionMobile: '700 гостей в одном зале — «Терра»',
        },
        {
          blockType: 'showreel',
          anchor: 'video',
          videoSource: 'embed',
          buttonText: 'Смотреть, как это было',
          reviewMode: 'auto',
          // [ЗАПОЛНИТЬ: ссылка на отзывы в Яндекс Картах] — без адреса кнопка не показывается
          allReviews: { label: 'Все отзывы на Яндекс Картах', type: 'url' as const },
        },
        {
          blockType: 'process',
          label: '(03) Как я работаю',
          highlightLast: true,
          steps: [
            { title: 'Заявка', text: 'Отвечу, свободен ли я', textMobile: 'свободен ли я' },
            { title: 'Встреча', text: 'Узнаю вас и гостей', textMobile: 'узнаю вас' },
            { title: 'Сценарий', text: 'Под вас, не шаблон', textMobile: 'не шаблон' },
            { title: 'Договор', text: 'Предоплата — дата ваша', textMobile: 'дата ваша' },
            { title: 'Праздник', text: 'Накладки — на мне', textMobile: 'накладки — на мне' },
          ],
        },
        {
          blockType: 'dateCheck',
          anchor: 'date',
          label: '(04) Заявка',
          heading: 'Свободна ли\nваша дата?',
          datesLabel: 'Ближайшие субботы',
          weekday: '6',
          count: 6,
          freeLabel: 'свободно',
          holdLabel: 'бронь',
          busyLabel: 'занято',
          hintText: 'Нажмите на субботу — или укажите любую дату в заявке.',
          freeText: '{date} свободно. Оставьте контакт — придержу дату за вами.',
          holdText: 'На {date} уже есть предварительная бронь. Оставьте контакт — сообщу, если освободится.',
          busyText: '{date} уже занято. Посмотрите соседние даты.',
          showForm: true,
          altLink: contact('или Telegram', 'telegram'),
        },
        {
          blockType: 'eventStrip',
          source: 'auto',
          label: 'Ближайшее событие',
          ctaText: 'Записаться',
        },
      ],
    },
  })

  payload.logger.info('Готово: главная v4, шапка, подвал, форма, 7 услуг, 4 клиента (без согласия на показ).')
}

await seed()
process.exit(0)
