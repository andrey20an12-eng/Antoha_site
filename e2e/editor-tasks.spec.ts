import { writeFileSync } from 'node:fs'

import { expect, test, type APIRequestContext, type Locator, type Page } from '@playwright/test'

import { adminApi, loginAdmin, openBlock, openFresh, publish } from './helpers'

/**
 * Тест «без программиста» (этап 7): 10 типовых правок Антона — только через интерфейс админки.
 * Для каждой правки записываем шаги, как их делает человек, и проверяем результат на сайте.
 * Всё, что создано или изменено, в конце возвращается назад.
 * Отчёт: e2e/editor-tasks-report.json (шаги и время каждой правки)
 */

type Result = { task: string; steps: string[]; seconds: number; checked: string }
const results: Result[] = []
const created: { collection: string; id: number }[] = []

let api: APIRequestContext
let snapshot: Record<string, unknown>
// Отметки дат, которые тест снял на время, — вернуть в afterAll
const restoreDates: { date: string; status: string; note?: string }[] = []

async function task(page: Page, name: string, run: (step: (desc: string, fn: () => Promise<unknown>) => Promise<void>) => Promise<string>) {
  const steps: string[] = []
  const t0 = Date.now()
  const step = async (desc: string, fn: () => Promise<unknown>) => {
    steps.push(desc)
    await fn()
  }
  const checked = await run(step)
  results.push({ task: name, steps, seconds: Math.round((Date.now() - t0) / 100) / 10, checked })
}

/** Выпадающий список Payload (react-select) */
async function choose(field: Locator, option: RegExp) {
  await field.locator('.rs__control').click()
  await field.page().locator('.rs__option', { hasText: option }).first().click()
}

async function save(page: Page) {
  await page.getByRole('button', { name: /^(Сохранить|Опубликовать изменения)$/ }).first().click()
  await expect(page.locator('.payload-toast-container')).toContainText(/успешно|опубликован/i)
}

const rememberCreated = (page: Page, collection: string) => {
  const id = Number(page.url().match(/\/(\d+)(\?|$)/)?.[1])
  if (id) created.push({ collection, id })
}

test.describe.serial('Тест «без программиста»: 10 правок в админке', () => {
  test.beforeAll(async ({ baseURL }) => {
    api = await adminApi(baseURL!)
    const get = async (u: string) => (await api.get(u)).json()
    snapshot = {
      home: await get('/api/globals/home?depth=0&draft=false'),
      settings: await get('/api/globals/settings?depth=0'),
      svadba: await get('/api/services?where[slug][equals]=svadba&depth=0').then((r) => r.docs[0]),
      korporativ: await get('/api/services?where[slug][equals]=korporativ&depth=0').then((r) => r.docs[0]),
    }
  })

  test.afterAll(async () => {
    const s = snapshot as Record<string, Record<string, unknown>>
    for (const c of created.reverse()) await api.delete(`/api/${c.collection}/${c.id}`)
    for (const d of restoreDates) await api.post('/api/dates', { data: { date: d.date, status: d.status, note: d.note ?? null } })
    // На случай падения посреди теста: черновики создаются автосохранением ещё до «Сохранить»
    for (const [collection, where] of [
      ['events', 'where[title][like]=Тестовый'],
      ['packages', 'where[title][like]=Тестовый'],
      ['reviews', 'where[author][equals]=Тест Тестов'],
    ]) {
      await api.delete(`/api/${collection}?${encodeURI(where)}&draft=true`)
    }
    await api.post('/api/globals/home', {
      data: { layout: s.home.layout, codeWords: s.home.codeWords, meta: s.home.meta, _status: 'published' },
    })
    await api.post('/api/globals/settings', { data: { phone: s.settings.phone, accent: s.settings.accent } })
    await api.patch(`/api/services/${s.svadba.id}`, { data: { layout: s.svadba.layout, _status: 'published' } })
    await api.patch(`/api/services/${s.korporativ.id}`, { data: { homeOrder: s.korporativ.homeOrder, _status: 'published' } })
    await api.dispose()

    writeFileSync('e2e/editor-tasks-report.json', JSON.stringify(results, null, 2))
  })

  test.beforeEach(async ({ page }) => {
    await loginAdmin(page)
  })

  test('1. Сменить H1 посадочной «Свадьба»', async ({ page }) => {
    const h1 = 'Свадьба, которую вспоминают'
    await task(page, 'Сменить H1 посадочной «Свадьба»', async (step) => {
      await step('Контент → «Услуги (посадочные)» → «Ведущий на свадьбу»', () => page.goto('/admin/collections/services/1'))
      await step('Вкладка «Страница услуги»', () => page.getByText('Страница услуги', { exact: true }).click())
      await step('Раскрыть блок «Первый экран», поле «Заголовок»', () => openBlock(page, 0, 'heading'))
      await step(`Вписать «${h1}»`, () => page.locator('#field-layout__0__heading').fill(h1))
      await step('«Опубликовать изменения»', () => publish(page))
      await openFresh(page, '/svadba')
      await expect(page.locator('h1')).toContainText(h1)
      return 'H1 на /svadba сменился'
    })
  })

  test('2. Добавить отзыв', async ({ page }) => {
    const text = 'Тестовый отзыв из теста «без программиста»'
    await task(page, 'Добавить отзыв', async (step) => {
      await step('Контент → «Отзывы» → «Создать»', () => page.goto('/admin/collections/reviews/create'))
      await step('Имя автора', () => page.locator('#field-author').fill('Тест Тестов'))
      await step('Формат: «Свадьба»', () => choose(page.locator('#field-eventType'), /свадьб/i))
      await step('Текст отзыва', () => page.locator('#field-text').fill(text))
      await step('Где оставлен: «Яндекс Карты» (обязательно — откуда отзыв)', () => choose(page.locator('#field-source'), /яндекс/i))
      await step('Галочки «Реальный» и «Показывать»', async () => {
        await page.locator('#field-verified').check()
        await page.locator('#field-published').check()
      })
      await step('«Сохранить»', () => save(page))
      await page.waitForURL(/\/reviews\/\d+/)
      rememberCreated(page, 'reviews')
      await openFresh(page, '/svadba')
      await expect(page.locator('main')).toContainText(text)
      return 'отзыв появился на /svadba'
    })
  })

  test('3. Отметить занятую субботу', async ({ page }) => {
    // Суббота по челябинскому времени — как чипы на сайте и календарь в админке
    const local = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Yekaterinburg' }))
    const sat = new Date(local.getFullYear(), local.getMonth(), local.getDate() + ((6 - local.getDay() + 7) % 7 || 7), 12)
    const day = sat.getDate()
    const key = `${sat.getFullYear()}-${String(sat.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const sameDay = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Yekaterinburg' }) === key
    const marks = async () =>
      ((await (await api.get('/api/dates?limit=200&depth=0')).json()).docs as { id: number; date: string; status: string; note?: string }[]).filter(
        (d) => sameDay(d.date),
      )
    // Если суббота уже отмечена — снимаем отметку на время теста и возвращаем в конце
    const before = await marks()
    for (const d of before) await api.delete(`/api/dates/${d.id}`)

    await task(page, 'Отметить занятую субботу', async (step) => {
      await step('«Что сделать?» → «Занятые даты» (календарь)', () => page.goto('/admin/collections/dates'))
      if (sat.getMonth() !== local.getMonth()) await step('Следующий месяц: «→»', () => page.getByRole('button', { name: 'Следующий месяц' }).click())
      await step(`Нажать на субботу ${day}`, () => page.getByRole('gridcell', { name: new RegExp(`^суббота, ${day} `) }).click())
      await step('«Занята» (сохраняется сразу)', async () => {
        const radio = page.getByRole('radiogroup', { name: 'Статус дня' }).getByRole('radio', { name: 'Занята' })
        await radio.click()
        await expect(radio).toHaveAttribute('aria-checked', 'true')
      })
      await expect.poll(async () => (await marks()).map((d) => d.status)).toEqual(['busy'])
      for (const d of await marks()) created.push({ collection: 'dates', id: d.id })
      await openFresh(page, '/')
      const chip = page.locator('.chip').filter({ hasText: new RegExp(`^${day}\\s`) }).first()
      await expect(chip).toHaveAttribute('data-state', 'busy')
      return `чип ${day} числа на главной — «занята»`
    })
    restoreDates.push(...before)
  })

  test('4. Поменять цену пакета', async ({ page }) => {
    await task(page, 'Поменять цену пакета (добавить пакет с ценой)', async (step) => {
      await step('Контент → «Пакеты и цены» → «Создать»', () => page.goto('/admin/collections/packages/create'))
      await step('Название пакета', () => page.locator('#field-title').fill('Тестовый пакет'))
      await step('Услуга: «Ведущий на свадьбу»', () => choose(page.locator('#field-service'), /свадьб/i))
      await step('Цена от: 30000', () => page.locator('#field-priceFrom').fill('30000'))
      await step('«Сохранить»', () => save(page))
      await page.waitForURL(/\/packages\/\d+/)
      rememberCreated(page, 'packages')
      await openFresh(page, '/svadba')
      await expect(page.locator('main')).toContainText(/30\s?000/)
      return 'цена «от 30 000» на /svadba и в разметке Offer'
    })
  })

  test('5. Добавить событие в афишу', async ({ page }) => {
    const title = 'Тестовый игровой вечер'
    await task(page, 'Добавить событие в афишу', async (step) => {
      await step('Контент → «Афиша» → «Создать»', () => page.goto('/admin/collections/events/create'))
      await step('Название', () => page.locator('#field-title').fill(title))
      await step('Дата и время: 15-е число следующего месяца, 19:00', async () => {
        await page.locator('#field-startsAt .react-datepicker__input-container input').click()
        await page.locator('.react-datepicker__navigation--next').click()
        await page.locator('.react-datepicker__day--015:not(.react-datepicker__day--outside-month)').first().click()
        // После выбора дня календарь закрывается — открываем снова и выбираем время
        const time = page.locator('.react-datepicker__time-list-item', { hasText: /^19:00$/ }).first()
        if (!(await time.isVisible())) await page.locator('#field-startsAt .react-datepicker__input-container input').click()
        await time.scrollIntoViewIfNeeded()
        await time.click()
      })
      await step('Площадка', () => page.locator('#field-venue').fill('Тестовая площадка'))
      await step('Галочка «Полоской на главной»', () => page.locator('#field-showOnHome').check())
      await step('«Опубликовать изменения»', () => publish(page))
      await page.waitForURL(/\/events\/\d+/)
      rememberCreated(page, 'events')
      await openFresh(page, '/afisha')
      await expect(page.locator('main')).toContainText(title)
      await openFresh(page, '/')
      await expect(page.locator('main')).toContainText(title)
      return 'событие в /afisha и полоской на главной'
    })
  })

  test('6. Заменить видео', async ({ page }) => {
    const url = 'https://rutube.ru/video/0123456789abcdef0123456789abcdef/'
    await task(page, 'Заменить видео (шоурил)', async (step) => {
      await step('Контент → «Главная страница»', () => page.goto('/admin/globals/home'))
      await step('Раскрыть блок «Шоурил», поле «Ссылка на видео»', () => openBlock(page, 4, 'embedUrl'))
      await step('Вставить ссылку VK Видео или Rutube', () => page.locator('#field-layout__4__embedUrl').fill(url))
      await step('«Опубликовать изменения»', () => publish(page))
      await openFresh(page, '/')
      expect(await page.content()).toContain('0123456789abcdef0123456789abcdef')
      return 'новая ссылка в шоуриле главной'
    })
  })

  test('7. Скрыть блок', async ({ page }) => {
    await task(page, 'Скрыть блок на главной', async (step) => {
      await step('Контент → «Главная страница»', () => page.goto('/admin/globals/home'))
      await step('Раскрыть блок «Свободна ли дата»', () => openBlock(page, 6, 'hidden'))
      await step('Галочка «Скрыть»', () => page.locator('#field-layout__6__hidden').check())
      await step('«Опубликовать изменения»', () => publish(page))
      await openFresh(page, '/')
      await expect(page.locator('section#date')).toHaveCount(0)
      return 'блок заявки пропал с главной'
    })
  })

  test('8. Поменять порядок форматов', async ({ page }) => {
    await task(page, 'Поменять порядок форматов на главной', async (step) => {
      await step('Контент → «Услуги» → «Ведущий на корпоратив»', () => page.goto('/admin/collections/services/2'))
      await step('Поле «Порядок на главной»: 5 (меньше — выше)', () => page.locator('#field-homeOrder').fill('5'))
      await step('«Опубликовать изменения»', () => publish(page))
      await openFresh(page, '/')
      await expect(page.locator('#formats .rows a').first()).toContainText(/корпоратив/i)
      return 'корпоратив первым в списке форматов'
    })
  })

  test('9. Поменять телефон', async ({ page }) => {
    const phone = '+7 900 123-45-67'
    await task(page, 'Поменять телефон', async (step) => {
      await step('Настройки → «Настройки сайта»', () => page.goto('/admin/globals/settings'))
      await step('Вкладка «Контакты»', () => page.getByText('Контакты', { exact: true }).first().click())
      await step(`Телефон: ${phone}`, () => page.locator('#field-phone').fill(phone))
      await step('«Сохранить»', () => save(page))
      await openFresh(page, '/')
      await expect(page.locator('footer')).toContainText(phone)
      await expect(page.locator('a[href^="tel:"]').first()).toHaveAttribute('href', 'tel:+79001234567')
      return 'новый телефон в подвале и в ссылке «позвонить»'
    })
  })

  test('10. Сменить цвет акцента', async ({ page }) => {
    await task(page, 'Сменить цвет акцента', async (step) => {
      await step('Настройки → «Настройки сайта»', () => page.goto('/admin/globals/settings'))
      await step('Вкладка «Оформление»', () => page.getByText('Оформление', { exact: true }).click())
      await step('Выбрать «красно-оранжевый»', () => page.locator('[id="field-accent-#E8411C"]').check({ force: true }))
      await step('«Сохранить»', () => save(page))
      await openFresh(page, '/')
      const accent = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim())
      expect(accent.toUpperCase()).toBe('#E8411C')
      return 'кнопки сайта стали красно-оранжевыми'
    })
  })
})
