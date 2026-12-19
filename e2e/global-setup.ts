import { request, type FullConfig } from '@playwright/test'

import { ADMIN, guardBaseUrl } from './helpers'

/** Проверяет, что сайт отвечает, и заводит тестового администратора на пустой базе */
export default async function globalSetup(config: FullConfig) {
  const baseURL = config.projects[0].use.baseURL as string
  guardBaseUrl(baseURL)
  const api = await request.newContext({ baseURL, ignoreHTTPSErrors: process.env.E2E_IGNORE_HTTPS_ERRORS === '1' })
  const home = await api.get('/')
  if (!home.ok()) throw new Error(`Сайт ${baseURL} не отвечает (${home.status()}). Запустите pnpm dev или сервер.`)
  const login = await api.post('/api/users/login', { data: ADMIN })
  if (!login.ok()) {
    const reg = await api.post('/api/users/first-register', { data: { ...ADMIN, name: 'E2E' } })
    if (!reg.ok())
      throw new Error('Не удалось войти в админку. Задайте E2E_EMAIL и E2E_PASSWORD существующего администратора.')
  }
  await api.dispose()
}
