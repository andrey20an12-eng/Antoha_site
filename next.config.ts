import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/**
 * Заголовки безопасности. Внешние адреса — только те, что сайт реально использует:
 * Яндекс Метрика и Вебвизор, Yandex SmartCaptcha, плееры VK Видео, Rutube и YouTube (без cookie).
 * 'unsafe-inline' для скриптов нужен статическим страницам Next (nonce требует рендера на каждый запрос),
 * но чужие домены всё равно запрещены: внедрённый <script src="https://злой.сайт"> не загрузится.
 */
const https = (process.env.SITE_URL || '').startsWith('https://')
const metrika = 'https://mc.yandex.ru https://mc.yandex.com https://mc.yandex.by https://mc.yandex.kz https://mc.webvisor.com https://mc.webvisor.org'
const metrikaWs = 'wss://mc.yandex.ru wss://mc.yandex.com wss://mc.webvisor.com wss://mc.webvisor.org'
const captcha = 'https://smartcaptcha.yandexcloud.net'
const players = 'https://vkvideo.ru https://vk.com https://rutube.ru https://www.youtube-nocookie.com'

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://yastatic.net ${metrika} ${captcha}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${metrika} https://*.yandex.ru ${captcha}`,
  "font-src 'self'",
  "media-src 'self' blob:",
  `connect-src 'self' ${metrika} ${metrikaWs} ${captcha}`,
  `frame-src blob: ${metrika} ${captcha} ${players}`,
  `child-src blob: ${metrika}`,
  "worker-src 'self' blob:",
  // Встраивать сайт можно только самому сайту (живой предпросмотр в админке) и Вебвизору Метрики
  "frame-ancestors 'self' https://metrika.yandex.ru https://metrika.yandex.com https://webvisor.com https://*.webvisor.com",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  ...(https ? ['upgrade-insecure-requests'] : []),
].join('; ')

const common = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Камера, микрофон, геолокация, оплата и прочее сайту не нужны
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=(), interest-cohort=()',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ...(https ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }] : []),
]

const nextConfig: NextConfig = {
  // Самодостаточная сборка для Docker: переносится на любой VPS
  output: 'standalone',
  poweredByHeader: false,
  // Шрифты для карточек соцсетей читаются с диска — кладём их в standalone-сборку
  outputFileTracingIncludes: { '/og/[[...path]]': ['./src/app/(frontend)/fonts/og/**'] },
  images: {
    formats: ['image/avif', 'image/webp'],
    localPatterns: [{ pathname: '/api/media/file/**' }],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: { root: path.resolve(dirname) },
  async headers() {
    return [
      // Сайт: строгая политика содержимого
      { source: '/((?!admin|api).*)', headers: [...common, { key: 'Content-Security-Policy', value: csp }] },
      // Админка: Payload нужны свои скрипты и стили; запрещаем встраивание и индексацию
      {
        source: '/admin/:path*',
        headers: [
          ...common,
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      { source: '/api/:path*', headers: [...common, { key: 'X-Robots-Tag', value: 'noindex' }] },
      // Загруженные файлы: никаких скриптов, даже если в файл что-то подложили
      {
        source: '/api/media/file/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'; sandbox",
          },
        ],
      },
    ]
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
