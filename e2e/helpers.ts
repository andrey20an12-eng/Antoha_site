import { expect, request, type APIRequestContext, type Page } from '@playwright/test'

export const ADMIN = {
  email: process.env.E2E_EMAIL || 'admin@example.test',
  password: process.env.E2E_PASSWORD || 'Test-pass-123',
}

/** Тесты меняют данные: на боевой сайт без явного разрешения не ходим */
export function guardBaseUrl(url: string) {
  const host = new URL(url).hostname
  const local = ['localhost', '127.0.0.1'].includes(host) || host.endsWith('.localhost') || host.endsWith('.test')
  if (!local && process.env.E2E_ALLOW_REMOTE !== '1')
    throw new Error(`E2E_BASE_URL=${url} — не локальный адрес. Для тестового сервера задайте E2E_ALLOW_REMOTE=1.`)
}

/** REST API Payload с токеном администратора (cookie для API без заголовка Origin не принимается) */
export async function adminApi(baseURL: string): Promise<APIRequestContext> {
  const anon = await request.newContext({ baseURL, ignoreHTTPSErrors: process.env.E2E_IGNORE_HTTPS_ERRORS === '1' })
  const res = await anon.post('/api/users/login', { data: ADMIN })
  expect(res.ok(), 'вход в API администратора').toBeTruthy()
  const { token } = (await res.json()) as { token: string }
  await anon.dispose()
  return request.newContext({ baseURL, ignoreHTTPSErrors: process.env.E2E_IGNORE_HTTPS_ERRORS === '1', extraHTTPHeaders: { Authorization: `JWT ${token}` } })
}

export async function loginAdmin(page: Page) {
  await page.goto('/admin/login')
  await page.locator('#field-email').fill(ADMIN.email)
  await page.locator('#field-password').fill(ADMIN.password)
  await page.locator('button[type=submit]').click()
  await page.waitForURL(/\/admin\/?$/)
}

/** Нажать «Опубликовать изменения» и дождаться сохранения */
export async function publish(page: Page) {
  const btn = page.getByRole('button', { name: 'Опубликовать изменения' })
  await expect(btn).toBeEnabled()
  await btn.click()
  await expect(page.locator('.payload-toast-container')).toContainText(/успешно|опубликован/i)
}

/** Страница сайта без кэша браузера: проверяем, что сервер отдал свежую версию */
export async function openFresh(page: Page, path: string) {
  await page.goto(`${path}${path.includes('?') ? '&' : '?'}_=${Date.now()}`)
}

export const unique = (prefix: string) => `${prefix} ${Date.now().toString(36)}`

/**
 * Раскрыть блок N в редакторе страницы и вернуть поле. Payload помнит, какие блоки раскрыты,
 * и восстанавливает это не сразу, поэтому переключаем, пока поле не станет видно (не больше трёх раз).
 */
export async function openBlock(page: Page, n: number, field: string) {
  const row = page.locator(`#layout-row-${n}`)
  const f = page.locator(`#field-layout__${n}__${field}`)
  await expect(row).toBeVisible()
  await page.waitForLoadState('networkidle')
  for (let i = 0; i < 4; i++) {
    if (!(await f.isVisible())) {
      await row.getByRole('button', { name: 'Переключить Блок' }).first().click()
      await f.waitFor({ state: 'visible', timeout: 2000 }).catch(() => {})
    }
    // Сохранённое состояние может догнать и свернуть блок — убеждаемся, что поле осталось на месте
    await page.waitForTimeout(600)
    if (await f.isVisible()) break
  }
  await expect(f).toBeVisible()
  return f
}
