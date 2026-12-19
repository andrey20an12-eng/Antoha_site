import fs from 'node:fs'

import { expect, test, type APIRequestContext } from '@playwright/test'

import { adminApi, loginAdmin, openFresh } from './helpers'

/**
 * Фото из медиатеки видно на сайте. Раньше next/image получал полный адрес файла (https://сайт/api/media/file/…)
 * и отвечал 400 — загруженные картинки не показывались ни на 127.0.0.1, ни на IP, ни на домене.
 * Загружаем фото, ставим постером первого экрана, проверяем, что картинка реально загрузилась, и всё возвращаем.
 */
test.describe.serial('Медиатека → сайт', () => {
  let api: APIRequestContext
  let original: { layout: Array<Record<string, unknown>>; codeWords: unknown; meta: unknown }
  let mediaId: number | string | undefined
  let photoStyle: string | null | undefined

  test.beforeAll(async ({ baseURL }) => {
    api = await adminApi(baseURL!)
    original = await (await api.get('/api/globals/home?depth=0&draft=false')).json()
    photoStyle = ((await (await api.get('/api/globals/settings?depth=0')).json()) as { photoStyle?: string | null }).photoStyle
  })

  test.afterAll(async () => {
    const { layout, codeWords, meta } = original
    await api.post('/api/globals/home', { data: { layout, codeWords, meta, _status: 'published' } })
    await api.post('/api/globals/settings', { data: { photoStyle: photoStyle ?? 'color' } })
    if (mediaId) await api.delete(`/api/media/${mediaId}`)
    await api.dispose()
  })

  test('фото постером первого экрана показывается на главной', async ({ page }) => {
    const up = await api.post('/api/media', {
      multipart: {
        file: { name: 'e2e-photo.jpg', mimeType: 'image/jpeg', buffer: fs.readFileSync(new URL('./fixtures/photo.jpg', import.meta.url)) },
        _payload: JSON.stringify({ alt: 'E2E фото' }),
      },
    })
    expect(up.ok(), `загрузка в медиатеку: ${up.status()}`).toBeTruthy()
    mediaId = ((await up.json()) as { doc: { id: number } }).doc.id

    const i = original.layout.findIndex((b) => b.blockType === 'heroVideo')
    test.skip(i < 0, 'на главной нет первого экрана')
    const layout = original.layout.map((b, n) => (n === i ? { ...b, hidden: false, poster: mediaId } : b))
    const res = await api.post('/api/globals/home', { data: { layout, codeWords: original.codeWords, meta: original.meta, _status: 'published' } })
    expect(res.ok(), 'постер сохранён').toBeTruthy()

    await expect(async () => {
      await page.goto('/', { waitUntil: 'load' })
      const img = page.locator('section.hero-v img').first()
      await expect(img).toHaveAttribute('src', /\/_next\/image\?url=%2Fapi%2Fmedia%2Ffile%2F/)
      // Картинка действительно пришла (а не 400 от оптимизатора)
      expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true)
    }).toPass({ timeout: 20_000 })
  })

  /** «Настройки сайта → Оформление → Фото и видео на сайте»: цвет по умолчанию, ч/б — одним переключателем */
  test('цвет фото переключается в админке: цветные ↔ чёрно-белые', async ({ page }) => {
    test.skip(!mediaId, 'нет загруженного фото')
    const img = page.locator('section.hero-v img').first()
    const filter = () => img.evaluate((el) => getComputedStyle(el).filter)

    await api.post('/api/globals/settings', { data: { photoStyle: 'color' } })
    await expect(async () => {
      await openFresh(page, '/')
      expect(await filter()).toBe('none')
    }).toPass({ timeout: 20_000 })

    await loginAdmin(page)
    await page.goto('/admin/globals/settings')
    await page.getByText('Оформление', { exact: true }).click()
    await page.locator('[id="field-photoStyle-bw"]').check({ force: true })
    await page.getByRole('button', { name: /^(Сохранить|Опубликовать изменения)$/ }).first().click()
    await expect(page.locator('.payload-toast-container')).toContainText(/успешно|опубликован/i)

    await expect(async () => {
      await openFresh(page, '/')
      expect(await filter()).toContain('grayscale(1)')
    }).toPass({ timeout: 20_000 })
    // Файл не трогаем: та же картинка, цвет убирает только стиль
    await expect(img).toHaveAttribute('src', /\/_next\/image\?url=%2Fapi%2Fmedia%2Ffile%2F/)
  })
})
