import { defineConfig, devices } from '@playwright/test'

/**
 * Сквозные тесты (этап 7). Запуск: сайт поднят (pnpm dev или собранный сервер), затем `pnpm test:e2e`.
 * Тесты меняют данные и сами возвращают их назад, поэтому по умолчанию работают только с localhost.
 * Браузер: `pnpm exec playwright install chromium` или свой Chrome в CHROME_PATH.
 */
const baseURL = process.env.E2E_BASE_URL || 'http://localhost:3000'
// Свой сертификат (scripts/local.sh public): E2E_IGNORE_HTTPS_ERRORS=1
const ignoreHTTPSErrors = process.env.E2E_IGNORE_HTTPS_ERRORS === '1'
const launchOptions = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1, // общая база: тесты идут по очереди
  retries: 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'e2e/report' }]],
  globalSetup: './e2e/global-setup.ts',
  use: {
    baseURL,
    ignoreHTTPSErrors,
    locale: 'ru-RU',
    timezoneId: 'Asia/Yekaterinburg',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, launchOptions } },
    {
      name: 'mobile',
      // Телефон — только для публичных страниц и формы
      testMatch: /(public|lead|a11y)\.spec\.ts/,
      use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, launchOptions },
    },
  ],
})
