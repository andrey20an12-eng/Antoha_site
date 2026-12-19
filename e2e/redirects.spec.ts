import { expect, test } from '@playwright/test'

import { adminApi } from './helpers'

test.describe('Редиректы', () => {
  test('ручной редирект: 301, метки UTM сохраняются', async ({ request, baseURL }) => {
    const api = await adminApi(baseURL!)
    const service = (await (await api.get('/api/services?where[slug][equals]=svadba&depth=0')).json()).docs[0]
    const created = await api.post('/api/redirects', {
      data: {
        from: '/e2e-stary-adres/',
        toType: 'doc',
        toDoc: { relationTo: 'services', value: service.id },
        code: '301',
        active: true,
      },
    })
    expect(created.ok()).toBeTruthy()
    const { doc } = await created.json()
    expect(doc.from, 'адрес нормализован').toBe('/e2e-stary-adres')
    try {
      await expect
        .poll(async () => (await request.get('/e2e-stary-adres?utm_source=e2e', { maxRedirects: 0 })).status())
        .toBe(301)
      const res = await request.get('/e2e-stary-adres?utm_source=e2e', { maxRedirects: 0 })
      expect(res.headers().location).toMatch(/\/svadba\?utm_source=e2e$/)
    } finally {
      await api.delete(`/api/redirects/${doc.id}`)
      await api.dispose()
    }
  })

  test('служебные адреса переадресовать нельзя', async ({ baseURL }) => {
    const api = await adminApi(baseURL!)
    const res = await api.post('/api/redirects', { data: { from: '/admin/x', toType: 'path', toPath: '/', code: '301' } })
    expect(res.status()).toBe(400)
    await api.dispose()
  })

  test('смена адреса опубликованной страницы сама создаёт 301 со старого', async ({ request, baseURL }) => {
    const api = await adminApi(baseURL!)
    const page = (await (await api.get('/api/pages?where[slug][equals]=partneram&depth=0')).json()).docs[0]
    const rename = (slug: string) => api.patch(`/api/pages/${page.id}`, { data: { slug, _status: 'published' } })
    try {
      expect((await rename('partneram-e2e')).ok()).toBeTruthy()
      await expect.poll(async () => (await request.get('/partneram', { maxRedirects: 0 })).status()).toBe(301)
      expect((await request.get('/partneram', { maxRedirects: 0 })).headers().location).toMatch(/\/partneram-e2e$/)
    } finally {
      // Возвращаем адрес: редирект «новый → старый» не должен образовать петлю
      await rename('partneram')
      const left = (await (await api.get('/api/redirects?limit=100&depth=0')).json()).docs as { id: number; from: string }[]
      for (const r of left.filter((x) => x.from.startsWith('/partneram'))) await api.delete(`/api/redirects/${r.id}`)
      await api.dispose()
    }
    await expect.poll(async () => (await request.get('/partneram', { maxRedirects: 0 })).status()).toBe(200)
  })
})
