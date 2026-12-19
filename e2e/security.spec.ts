import { expect, request as pwRequest, test } from '@playwright/test'

import { adminApi } from './helpers'

/** Безопасность (аудит 19.12): заголовки, что видно без входа, загрузки, выключенный GraphQL */
test.describe('Безопасность', () => {
  test.skip(({ isMobile }) => isMobile, 'достаточно одного прогона')

  test('заголовки: CSP, запрет встраивания, nosniff, права браузера', async ({ request }) => {
    const site = (await request.get('/')).headers()
    expect(site['content-security-policy']).toContain("frame-ancestors 'self'")
    expect(site['content-security-policy']).toContain("object-src 'none'")
    expect(site['content-security-policy']).toContain("form-action 'self'")
    expect(site['x-content-type-options']).toBe('nosniff')
    expect(site['permissions-policy']).toContain('camera=()')
    expect(site['x-powered-by']).toBeUndefined()

    const admin = (await request.get('/admin/login')).headers()
    expect(admin['x-frame-options']).toBe('SAMEORIGIN')
    expect(admin['x-robots-tag']).toContain('noindex')
  })

  test('без входа: заявки, даты, пользователи, подключения и редиректы закрыты; GraphQL выключен', async ({ baseURL }) => {
    const anon = await pwRequest.newContext({ baseURL })
    for (const path of ['/api/leads', '/api/dates', '/api/users', '/api/redirects', '/api/globals/integrations']) {
      expect((await anon.get(path)).status(), path).toBe(403)
    }
    expect((await anon.post('/api/graphql', { data: { query: '{__typename}' } })).status()).toBe(404)
    await anon.dispose()
  })

  test('без входа не видно непроверенных отзывов, клиентов без согласия и черновика главной', async ({ baseURL }) => {
    const api = await adminApi(baseURL!)
    const anon = await pwRequest.newContext({ baseURL })
    const review = (
      await (
        await api.post('/api/reviews', {
          data: { author: 'E2E Непроверенный', text: 'Тест', source: 'yandex', verified: false, published: true },
        })
      ).json()
    ).doc
    const client = (await (await api.post('/api/clients', { data: { name: 'E2E Без согласия', publicAllowed: false } })).json()).doc
    const home = await (await api.get('/api/globals/home?depth=0&draft=false')).json()
    try {
      expect((await anon.get(`/api/reviews/${review.id}`)).status()).toBe(404)
      expect((await (await anon.get('/api/reviews')).json()).docs.some((r: { id: number }) => r.id === review.id)).toBe(false)
      expect((await anon.get(`/api/clients/${client.id}`)).status()).toBe(404)

      // Черновик главной (не опубликован) — только для вошедших
      await api.post('/api/globals/home?draft=true', { data: { meta: { title: 'E2E черновик' }, _status: 'draft' } })
      const seen = await (await anon.get('/api/globals/home?draft=true')).json()
      expect(seen?.meta?.title).not.toBe('E2E черновик')
    } finally {
      await api.delete(`/api/reviews/${review.id}`)
      await api.delete(`/api/clients/${client.id}`)
      await api.post('/api/globals/home', {
        data: { layout: home.layout, codeWords: home.codeWords, meta: home.meta, _status: 'published' },
      })
      await api.dispose()
      await anon.dispose()
    }
  })

  test('SVG загрузить нельзя, у загруженных файлов — песочница без скриптов', async ({ baseURL }) => {
    const api = await adminApi(baseURL!)
    const svg = '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'
    const res = await api.post('/api/media', {
      multipart: {
        file: { name: 'x.svg', mimeType: 'image/svg+xml', buffer: Buffer.from(svg) },
        _payload: JSON.stringify({ alt: 'тест' }),
      },
    })
    expect(res.ok(), 'SVG отклонён').toBe(false)
    const head = (await api.get('/api/media/file/nonexistent.png')).headers()
    expect(head['content-security-policy']).toContain('sandbox')
    await api.dispose()
  })
})
