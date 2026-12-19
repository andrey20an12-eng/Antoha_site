import { expect, test, type APIRequestContext, type Page } from '@playwright/test'

import { adminApi, openBlock, publish, unique } from './helpers'

/**
 * Упрощённая админка для ведущего: «Простой режим» прячет технические поля, но не стирает их при сохранении;
 * календарь занятости ставит и снимает отметку одним кликом; переключатель режима работает.
 */
const EDITOR = { email: 'e2e-editor@example.test', password: 'Editor-pass-123' }

async function loginEditor(page: Page) {
  await page.goto('/admin/login')
  await page.locator('#field-email').fill(EDITOR.email)
  await page.locator('#field-password').fill(EDITOR.password)
  await page.locator('button[type=submit]').click()
  await page.waitForURL(/\/admin\/?$/)
}

/** Ближайшая суббота через 3 недели — по челябинскому времени, как на сайте */
function saturdayKey() {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Yekaterinburg' }))
  const add = ((6 - now.getDay() + 7) % 7 || 7) + 21
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add, 12)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const dayOf = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Yekaterinburg' })

test.describe.serial('Простая админка', () => {
  let api: APIRequestContext
  let original: { layout: Array<Record<string, unknown>>; codeWords: unknown; meta: Record<string, unknown> | null }
  let editorId: number | string | undefined

  test.beforeAll(async ({ baseURL }) => {
    api = await adminApi(baseURL!)
    original = await (await api.get('/api/globals/home?depth=0&draft=false')).json()
    const old = await (await api.get(`/api/users?where[email][equals]=${encodeURIComponent(EDITOR.email)}&depth=0`)).json()
    for (const u of old.docs ?? []) await api.delete(`/api/users/${u.id}`)
    const res = await api.post('/api/users', { data: { ...EDITOR, name: 'E2E Редактор', role: 'editor' } })
    expect(res.ok(), 'редактор создан').toBeTruthy()
    editorId = ((await res.json()) as { doc: { id: number } }).doc.id
  })

  test.afterAll(async () => {
    const { layout, codeWords, meta } = original
    await api.post('/api/globals/home', { data: { layout, codeWords, meta, _status: 'published' } })
    if (editorId) await api.delete(`/api/users/${editorId}`)
    await api.dispose()
  })

  test('простой режим скрывает технические поля и не стирает их при сохранении', async ({ page }) => {
    // Заранее: заголовок SEO и якорь у первого блока
    const seoTitle = unique('E2E SEO заголовок')
    const layout = original.layout.map((b, i) => (i === 0 ? { ...b, anchor: 'e2e-anchor' } : b))
    const prep = await api.post('/api/globals/home', {
      data: { layout, codeWords: original.codeWords, meta: { ...(original.meta ?? {}), title: seoTitle }, _status: 'published' },
    })
    expect(prep.ok()).toBeTruthy()

    await loginEditor(page)
    await expect(page.getByRole('button', { name: 'Простой режим' })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('heading', { name: 'Что сделать?' })).toBeVisible()
    await expect(page.getByText('Проверка SEO')).toHaveCount(0)

    await page.goto('/admin/globals/home')
    await expect(page.getByText('Блоки', { exact: true }).first()).toBeVisible()
    await expect(page.getByText('SEO', { exact: true }).filter({ visible: true })).toHaveCount(0)
    await expect(page.getByText('API', { exact: true }).filter({ visible: true })).toHaveCount(0)

    // Правим текст первого блока — поле «Якорь» в простом режиме не видно
    const sub = await openBlock(page, 0, 'subtitle')
    await expect(page.locator('#field-layout__0__anchor')).toHaveCount(0)
    const text = unique('E2E подзаголовок')
    await sub.fill(text)
    await publish(page)

    const after = await (await api.get('/api/globals/home?depth=0&draft=false')).json()
    expect(after.layout[0].subtitle, 'правка сохранилась').toBe(text)
    expect(after.layout[0].anchor, 'якорь не стёрт').toBe('e2e-anchor')
    expect(after.meta?.title, 'SEO-заголовок не стёрт').toBe(seoTitle)
  })

  test('календарь: «Занята» и «Свободна» одним кликом', async ({ page }) => {
    const key = saturdayKey()
    const find = async () => {
      const r = await (await api.get(`/api/dates?limit=200&depth=0`)).json()
      return (r.docs as { id: number; date: string; status: string }[]).filter((d) => dayOf(d.date) === key)
    }
    for (const d of await find()) await api.delete(`/api/dates/${d.id}`)

    await loginEditor(page)
    await page.goto(`/admin/collections/dates?day=${key}`)
    const radios = page.getByRole('radiogroup', { name: 'Статус дня' })
    await expect(radios).toBeVisible()
    await radios.getByRole('radio', { name: 'Занята' }).click()
    await expect(radios.getByRole('radio', { name: 'Занята' })).toHaveAttribute('aria-checked', 'true')
    await expect.poll(async () => (await find()).map((d) => d.status)).toEqual(['busy'])

    await radios.getByRole('radio', { name: 'Свободна' }).click()
    await expect(radios.getByRole('radio', { name: 'Свободна' })).toHaveAttribute('aria-checked', 'true')
    await expect.poll(async () => (await find()).length).toBe(0)
  })

  test('переключатель режима: полный режим показывает SEO, простой — снова прячет', async ({ page }) => {
    await loginEditor(page)
    await page.goto('/admin/globals/home')
    const toggle = page.getByRole('button', { name: 'Простой режим' })
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await expect(page.getByText('SEO', { exact: true }).filter({ visible: true }).first()).toBeVisible()
    await page.getByRole('button', { name: 'Простой режим' }).click()
    await expect(page.getByRole('button', { name: 'Простой режим' })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByText('SEO', { exact: true }).filter({ visible: true })).toHaveCount(0)
  })
})
