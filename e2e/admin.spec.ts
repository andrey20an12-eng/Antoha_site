import { expect, test, type APIRequestContext } from '@playwright/test'

import { adminApi, loginAdmin, openBlock, openFresh, publish, unique } from './helpers'

/**
 * Правки через интерфейс админки, как их делает Антон, и проверка на сайте.
 * Главную перед тестами запоминаем и после возвращаем как было.
 */
test.describe.serial('Админка → сайт', () => {
  let api: APIRequestContext
  let original: Record<string, unknown>

  test.beforeAll(async ({ baseURL }) => {
    api = await adminApi(baseURL!)
    original = await (await api.get('/api/globals/home?depth=0&draft=false')).json()
  })

  const restore = async () => {
    const { layout, codeWords, meta } = original as { layout: unknown; codeWords: unknown; meta: unknown }
    const res = await api.post('/api/globals/home', { data: { layout, codeWords, meta, _status: 'published' } })
    expect(res.ok(), 'главная возвращена как была').toBeTruthy()
  }

  test.afterAll(async () => {
    await restore()
    await api.dispose()
  })

  test.beforeEach(async ({ page }) => {
    await restore()
    await loginAdmin(page)
    await page.goto('/admin/globals/home')
    await expect(page.locator('#layout-row-2')).toBeVisible()
  })

  const openStatement = (page: import('@playwright/test').Page) => openBlock(page, 2, 'text')

  test('правка текста блока появляется на сайте после «Опубликовать»', async ({ page }) => {
    const text = unique('Проверка правки из админки')
    await openStatement(page)
    await page.locator('#field-layout__2__text').fill(text)
    await publish(page)
    await openFresh(page, '/')
    await expect(page.locator('section.statement')).toContainText(text)
  })

  test('«Скрыть» убирает блок с сайта', async ({ page }) => {
    await openStatement(page)
    await page.locator('#field-layout__2__hidden').check()
    await publish(page)
    await openFresh(page, '/')
    await expect(page.locator('section.statement')).toHaveCount(0)
  })

  test('«Сдвинуть вверх» меняет порядок блоков на сайте', async ({ page }) => {
    // Блок 2 («Одна фраза») ставим выше списка форматов (блок 1)
    await page.locator('#layout-row-2 .array-actions__button').first().click()
    await page.getByRole('button', { name: 'Сдвинуть вверх' }).click()
    await publish(page)
    await openFresh(page, '/')
    const order = await page.evaluate(() => {
      const statement = document.querySelector('section.statement')
      const formats = document.querySelector('#formats')
      return statement && formats ? statement.compareDocumentPosition(formats) & Node.DOCUMENT_POSITION_FOLLOWING : -1
    })
    expect(order, 'фраза теперь выше форматов').toBeGreaterThan(0)
  })
})
