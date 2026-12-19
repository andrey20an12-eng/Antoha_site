import { expect, test } from '@playwright/test'

/** Все публичные страницы из sitemap.xml + служебные */
async function sitePaths(baseURL: string, request: import('@playwright/test').APIRequestContext) {
  const xml = await (await request.get('/sitemap.xml')).text()
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  expect(paths.length, 'в sitemap есть страницы').toBeGreaterThan(5)
  return paths
}

test.describe('Публичные страницы', () => {
  test('каждая страница из sitemap: 200, один H1, свои title и description, canonical, JSON-LD', async ({
    page,
    request,
    baseURL,
  }) => {
    const paths = await sitePaths(baseURL!, request)
    const titles = new Map<string, string>()
    const descriptions = new Map<string, string>()
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`))

    for (const path of paths) {
      const res = await page.goto(path)
      expect(res?.status(), path).toBe(200)
      await expect(page.locator('h1'), `${path}: ровно один H1`).toHaveCount(1)
      await expect(page.locator('h1')).not.toBeEmpty()

      const title = await page.title()
      const description = (await page.locator('meta[name="description"]').getAttribute('content')) ?? ''
      expect(title.length, `${path}: title`).toBeGreaterThan(10)
      expect(description.length, `${path}: description`).toBeGreaterThan(50)
      expect(titles.get(title), `${path}: title повторяет ${titles.get(title)}`).toBeUndefined()
      expect(descriptions.get(description), `${path}: description повторяет ${descriptions.get(description)}`).toBeUndefined()
      titles.set(title, path)
      descriptions.set(description, path)

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
      expect(new URL(canonical!).pathname.replace(/\/$/, '') || '/', `${path}: canonical`).toBe(path.replace(/\/$/, '') || '/')
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute('content', /^https?:\/\//)

      for (const raw of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        const ld = JSON.parse(raw) as { '@graph'?: { '@type': string }[] }
        expect(ld['@graph']?.some((n) => n['@type'] === 'ProfessionalService'), `${path}: JSON-LD`).toBeTruthy()
      }

      // Подсказки «[ЗАПОЛНИТЬ]» посетители не видят
      await expect(page.locator('body'), `${path}: без плейсхолдеров`).not.toContainText('[ЗАПОЛНИТЬ')
      // Нет горизонтальной прокрутки
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, `${path}: горизонтальная прокрутка`).toBeLessThanOrEqual(1)
    }
    expect(errors, 'ошибки JavaScript на страницах').toEqual([])
  })

  test('несуществующая страница: 404 и noindex', async ({ page }) => {
    const res = await page.goto('/takoy-stranicy-net')
    expect(res?.status()).toBe(404)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  })

  test('robots.txt, sitemap.xml, карточка для соцсетей', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text()
    expect(robots).toContain('Disallow: /admin')
    expect(robots).toContain('Clean-param: utm_source')
    expect(robots).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/)

    const xml = await (await request.get('/sitemap.xml')).text()
    expect(xml).not.toContain('/spasibo') // скрыта от поисковиков

    const og = await request.get('/og/svadba')
    expect(og.status()).toBe(200)
    expect(og.headers()['content-type']).toContain('image/png')
    expect((await request.get('/og/takoy-net')).status()).toBe(404)
  })
})
