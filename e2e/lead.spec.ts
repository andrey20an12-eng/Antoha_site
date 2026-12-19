import { expect, test } from '@playwright/test'

import { adminApi, unique } from './helpers'

test.describe('Заявка', () => {
  // Тестовые заявки удаляем, даже если тест упал на середине
  test.afterAll(async ({ baseURL }) => {
    const api = await adminApi(baseURL!)
    await api.delete(`/api/leads?${encodeURI('where[name][like]=E2E')}`)
    await api.dispose()
  })

  // Свой IP на каждый прогон: антиспам считает заявки по адресу
  test.use({ extraHTTPHeaders: { 'X-Forwarded-For': `10.${Date.now() % 250}.${Math.floor(Math.random() * 250)}.7` } })

  test('пустая форма показывает ошибки, заполненная — сохраняется в «Заявки»', async ({ page, baseURL }) => {
    const name = unique('E2E Тест')
    await page.goto('/kontakty')
    const form = page.locator('form.form').first()
    await form.scrollIntoViewIfNeeded()

    await form.getByRole('button', { name: /заявк|отправ/i }).click()
    await expect(form.locator('.field__error').first()).toBeVisible()

    await form.locator('input[name="name"]').fill(name)
    await form.locator('input[name="contact"]').fill('+7 900 000-00-00')
    await form.locator('input[name="consent"]').check()
    await form.getByRole('button', { name: /заявк|отправ/i }).click()

    // Либо страница «Спасибо», либо сообщение об отправке на месте формы
    await expect(page.locator('div.form[role="status"]').or(page.locator('h1', { hasText: /спасибо/i }))).toBeVisible()

    const api = await adminApi(baseURL!)
    const found = await (await api.get(`/api/leads?where[name][equals]=${encodeURIComponent(name)}&depth=0`)).json()
    expect(found.docs, 'заявка в базе').toHaveLength(1)
    const lead = found.docs[0]
    // 152-ФЗ: согласие хранится вместе с текстом и временем
    expect(lead.consent).toBe(true)
    expect(lead.consentText).toBeTruthy()
    expect(lead.consentAt).toBeTruthy()
    expect(lead.page).toContain('/kontakty')
    await api.delete(`/api/leads/${lead.id}`)
    await api.dispose()
  })

  test('ловушка для ботов: заполненное скрытое поле не создаёт заявку', async ({ page, baseURL }) => {
    const name = unique('E2E Бот')
    await page.goto('/kontakty')
    const form = page.locator('form.form').first()
    await form.locator('input[name="name"]').fill(name)
    await form.locator('input[name="contact"]').fill('+7 900 000-00-01')
    await form.locator('input[name="consent"]').check()
    await form.locator('input[name="company"]').evaluate((el: HTMLInputElement) => (el.value = 'Bot LLC'))
    await form.getByRole('button', { name: /заявк|отправ/i }).click()
    await page.waitForTimeout(1500)
    const api = await adminApi(baseURL!)
    const found = await (await api.get(`/api/leads?where[name][equals]=${encodeURIComponent(name)}`)).json()
    expect(found.docs).toHaveLength(0)
    await api.dispose()
  })
})
