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
import type { Service } from '../payload-types'

import { moreLandings, pages, pastEvents, posts } from './content'
import { anchor, contact, dateCheck, route, steps } from './helpers'
import { meta, seoEvents, seoHome, seoPages, seoPosts, seoServices } from './seo'

const ctx = { disableRevalidate: true }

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
  { name: 'Бизнес-клуб «Терра»', shortName: '«Терра»', caseTitle: 'Выпускной', order: 40 },
]

/**
 * Посадочные «Свадьба» и «Корпоратив» из блоков. Только факты из брифа и голос бренда;
 * цен, отзывов и цифр нет — эти блоки сами скрываются, пока Антон их не заполнит.
 */
const landings: Record<string, { excerpt: string; layout: NonNullable<Service['layout']> }> = {
  svadba: {
    excerpt: 'Ведущий на свадьбу в Челябинске: весело без пошлости, сценарий под вас, тайминг и подрядчики — на мне.',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'Ведущий на свадьбу · Челябинск и область',
        heading: 'Свадьба без тамады из 2005-го',
        subheading: 'Трогательно там, где надо, и смешно там, где хочется. Весело без пошлости, активно в меру.',
        primary: anchor('Проверить свободную дату', 'date'),
      },
      {
        blockType: 'pains',
        label: '(01) Чего боятся пары',
        heading: 'Чего вы боитесь — и правильно',
        items: [
          { title: 'Пошлые конкурсы', answer: 'Весело без пошлости. Никого не тащу на сцену против воли — гости включаются сами.' },
          { title: 'Скука и неловкие паузы', answer: 'Сценарий расписан по минутам, но я чувствую зал и меняю план на ходу, если НАДО.' },
          {
            title: 'Накладки с подрядчиками',
            answer: 'Если организатора нет, координирую диджея, официантов и технику. Гости накладок не заметят.',
          },
          {
            title: 'Ведущий тянет одеяло на себя',
            answer: 'Праздник про вас. Моя задача — чтобы вы потом вспомнили, что чувствовали, а не мои шутки.',
          },
        ],
      },
      { blockType: 'process', label: '(02) Как я работаю', highlightLast: true, steps },
      { blockType: 'showreel', anchor: 'video', videoSource: 'embed', buttonText: 'Смотреть, как это было', reviewMode: 'auto' },
      { blockType: 'reviews', label: '(03) Отзывы', heading: 'Что говорят пары' },
      {
        blockType: 'packages',
        label: '(04) Пакеты',
        heading: 'Пакеты',
        note: 'Работаю по договору с предоплатой. Под ключ — с диджеем, декором, фотозоной и съёмкой.',
      },
      {
        blockType: 'faq',
        label: '(05) Вопросы',
        heading: 'Частые вопросы',
        items: [
          {
            question: 'Сколько стоит ведущий на свадьбу?',
            answer: 'Зависит от даты, продолжительности и того, нужны ли диджей и декор. Напишите дату и число гостей — пришлю варианты.',
          },
          {
            question: 'Как закрепить дату?',
            answer: 'Подписываем договор, вы вносите предоплату — и дата ваша. Без договора даты не держу, чтобы никого не подвести.',
          },
          {
            question: 'Будут ли конкурсы?',
            answer: 'Будут, но без пошлости и без насилия над гостями. Набор игр собираем под вашу компанию на встрече.',
          },
          {
            question: 'Можно под ключ: ведущий, диджей, декор?',
            answer: 'Да. Работаю в связке с диджеем, есть украшение шарами, фотозона, фото- и видеосъёмка.',
          },
          {
            question: 'Есть ли сценарий?',
            answer: 'Обязательно: пишу его под вас после встречи. И всегда оставляю место импровизации.',
          },
          { question: 'Выезжаете за город?', answer: 'Да: Челябинск, область и выезды за город. Условия обсудим по дате.' },
        ],
      },
      dateCheck('6', 'Ближайшие субботы'),
    ],
  },
  korporativ: {
    excerpt: 'Ведущий на корпоратив в Челябинске: строгий тайминг, программа без кринжа, работа по договору.',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'Ведущий на корпоратив · Челябинск',
        heading: 'Корпоратив без кринжа',
        subheading:
          'Строгий тайминг, программа под вашу команду и ни одного неловкого момента перед коллегами. Работаю по договору.',
        primary: anchor('Проверить свободную дату', 'date'),
      },
      {
        blockType: 'clientsMarquee',
        source: 'auto',
        label: '(01) Мне доверяли',
        caption: 'Более 100 мероприятий с 2019 года',
      },
      {
        blockType: 'pains',
        label: '(02) Чего боятся HR',
        heading: 'Что может пойти не так — и не пойдёт',
        items: [
          {
            title: 'Сорванный тайминг',
            answer: 'Тайминг согласуем заранее и держим. Слово руководителя, награждение и программа — по минутам.',
          },
          {
            title: 'Кринж перед коллегами',
            answer: 'Весело без пошлости, активно в меру — так, чтобы наутро в офисе никому не было неловко.',
          },
          {
            title: 'Лишняя головная боль',
            answer: 'Если организатора нет, беру на себя подрядчиков, площадку и технику. Вам — только прийти.',
          },
          {
            title: 'Половина зала скучает',
            answer: 'Для тех, кто не любит конкурсы, есть квиз, мафия, «Бункер» и «Что? Где? Когда?».',
          },
        ],
      },
      { blockType: 'process', label: '(03) Как я работаю', highlightLast: true, steps },
      { blockType: 'showreel', anchor: 'video', videoSource: 'embed', buttonText: 'Смотреть, как это было', reviewMode: 'auto' },
      { blockType: 'packages', label: '(04) Пакеты', heading: 'Пакеты', note: 'Работаю по договору с предоплатой.' },
      {
        blockType: 'faq',
        label: '(05) Вопросы',
        heading: 'Частые вопросы',
        items: [
          { question: 'Работаете по договору?', answer: 'Да, всегда: договор и предоплата. Реквизиты — внизу сайта.' },
          {
            question: 'С кем уже работали?',
            answer: 'С командами Балтики, Челзнака, Т-Банка и бизнес-клуба «Терра».',
          },
          {
            question: 'Есть программа без конкурсов?',
            answer: 'Есть: квиз (от 6 игроков), мафия, «Бункер», «Что? Где? Когда?», данетки — интеллектуально и с азартом.',
          },
          {
            question: 'Поможете с диджеем и техникой?',
            answer: 'Да: работаю в связке с диджеем, могу закрыть декор, фотозону и съёмку.',
          },
          {
            question: 'Можно встроить награждение?',
            answer: 'Да: номинации встраиваем в сценарий так, чтобы награждение не превратилось в часовую официальную часть.',
          },
        ],
      },
      dateCheck('5', 'Ближайшие пятницы'),
    ],
  },
}

async function upsertServices(payload: Payload) {
  for (const [i, s] of services.entries()) {
    const home = 'home' in s ? s.home : undefined
    const extra = moreLandings[s.slug]
    // Публикуем строки главной и всё, у чего есть посадочная
    const publish = Boolean(home) || Boolean(landings[s.slug]) || Boolean(extra?.publish)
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
      _status: publish ? ('published' as const) : ('draft' as const),
      ...(landings[s.slug] ?? {}),
      ...(extra ? { excerpt: extra.excerpt, layout: extra.layout } : {}),
      ...meta(seoServices[s.slug]),
    }
    const found = await payload.find({ collection: 'services', where: { slug: { equals: s.slug } }, limit: 1, draft: true })
    if (found.docs[0]) {
      await payload.update({ collection: 'services', id: found.docs[0].id, data, context: ctx, draft: !publish })
    } else {
      await payload.create({ collection: 'services', data, context: ctx, draft: !publish })
    }
  }
}

/** Ищет документ по адресу (вместе с черновиками) и создаёт или обновляет его */
async function upsert<C extends 'pages' | 'events' | 'posts'>(
  payload: Payload,
  collection: C,
  slug: string,
  data: Record<string, unknown>,
  publish: boolean,
) {
  const found = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, draft: true })
  const body = { ...data, slug, _status: publish ? 'published' : 'draft' } as never
  if (found.docs[0]) await payload.update({ collection, id: found.docs[0].id, data: body, context: ctx, draft: !publish })
  else await payload.create({ collection, data: body, context: ctx, draft: !publish })
}

async function upsertContent(payload: Payload) {
  for (const pg of pages)
    await upsert(payload, 'pages', pg.slug, { title: pg.title, layout: pg.layout, ...meta(seoPages[pg.slug]) }, pg.publish)
  // Прошедшие события — в архив афиши, полоской на главной не показываются
  for (const ev of pastEvents) {
    const seo = seoEvents[ev.slug as string]
    await upsert(
      payload,
      'events',
      ev.slug as string,
      {
        ...ev,
        showOnHome: false,
        eventStatus: 'scheduled',
        endsAt: seo?.endsAt,
        startsAt_tz: 'Asia/Yekaterinburg',
        endsAt_tz: 'Asia/Yekaterinburg',
        ...meta(seo),
      },
      true,
    )
  }
  for (const post of posts) await upsert(payload, 'posts', post.slug as string, { ...post, ...meta(seoPosts[post.slug as string]) }, true)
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
  await upsertContent(payload)

  await payload.updateGlobal({
    slug: 'settings',
    context: ctx,
    data: {
      accent: '#2F3CFF',
      // Телефон из профиля TenChat — уточнить у Антона, актуален ли
      phone: '+7 968 125-65-12',
      telegram: 'antoniosvoboda',
      telegramChannel: 'leshkoA',
      workArea: 'Челябинск и Челябинская область, выезды за город',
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
        consentLinkText: 'политикой конфиденциальности',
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
      afisha: {
        label: '(05) Афиша',
        title: 'Афиша',
        intro:
          'Мои собственные вечера: фейковая свадьба, «Городской дозор», игры. Приходите участником — заодно посмотрите, как я веду.',
        upcomingLabel: 'Скоро',
        emptyText: 'Новых дат пока нет — анонсы первыми в Telegram-канале.',
        pastLabel: 'Уже прошли',
        registerText: 'Записаться',
        formTitle: 'Записаться',
        metaTitle: 'Афиша: фейковая свадьба и городской квест в Челябинске',
        metaDescription:
          'Свои вечера ведущего Антона Лешко в Челябинске: фейковая свадьба с ролями, городской квест «Городской дозор», игры. Анонсы и запись.',
      },
      blog: {
        label: '(06) Блог',
        title: 'Блог',
        intro: 'Как выбрать ведущего, собрать сценарий и обойтись без пошлых конкурсов.',
        emptyText: 'Статьи скоро появятся.',
        metaTitle: 'Блог ведущего Антона Лешко: сценарии, конкурсы, советы',
        metaDescription:
          'Как выбрать ведущего, собрать сценарий праздника и обойтись без пошлых конкурсов — заметки ведущего из Челябинска.',
      },
      privacyPage: { title: 'Политика обработки персональных данных' },
      siteName: 'Антон Лешко',
      titleSuffix: 'Антон Лешко, ведущий в Челябинске',
      // SEO и разметка (этап 6): только факты из TenChat и Telegram-канала
      defaultTitle: 'Антон Лешко — ведущий на свадьбу и корпоратив в Челябинске',
      defaultDescription:
        'Ведущий свадеб, корпоративов, юбилеев и выпускных в Челябинске и области. Весело без пошлости, строгий тайминг, работа по договору.',
      ogAuto: true,
      ogTagline: 'Ведущий мероприятий · Челябинск · с 2019',
      allowIndexing: true,
      indexNow: true,
      schema: {
        jobTitle: 'Ведущий мероприятий',
        foundingYear: 2019,
        description:
          'Ведущий свадеб, корпоративов, юбилеев, выпускных и игр в Челябинске и области. Весело без пошлости, активно в меру.',
        locality: 'Челябинск',
        region: 'Челябинская область',
        // Профили с подтверждённым адресом. Яндекс Услуги и Профи.ру — когда Антон пришлёт ссылки
        sameAs: [{ url: 'https://tenchat.ru/0379691' }],
        reviewsMarkup: true,
      },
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
      ...meta(seoHome),
      codeWords: [
        ...defaults.codeWords,
        {
          word: 'СВАДЬБА',
          message: 'Этим словом записываются на мою фейковую свадьбу. Следите за афишей!',
          linkLabel: 'Открыть афишу',
          linkUrl: '/afisha',
        },
      ],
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
          caption: 'Более 100 мероприятий с 2019 года',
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

  payload.logger.info('Готово: главная v4, шапка, подвал, форма, 7 услуг, 4 клиента (без согласия на показ), SEO-заголовки и описания.')
}

await seed()
process.exit(0)
