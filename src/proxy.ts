import { NextResponse, type NextRequest } from 'next/server'

/**
 * Редиректы из админки («Настройки → Редиректы»).
 * Карту берём у самого сервера (/next/redirects) и держим в памяти: правка в админке
 * сбрасывает её сразу (bumpRedirects), а на всякий случай карта перечитывается раз в 30 секунд.
 */
type RedirectMap = Record<string, [string, number]>
type Store = {
  __redirectsVersion?: number
  __redirectsCache?: { map: RedirectMap; at: number; ver: number }
  __redirectsLoading?: Promise<RedirectMap>
}
const g = globalThis as Store
const TTL = 30_000
const internal = `http://127.0.0.1:${process.env.PORT || 3000}/next/redirects`
const siteUrl = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

function loadMap(): Promise<RedirectMap> {
  const ver = g.__redirectsVersion ?? 0
  const c = g.__redirectsCache
  if (c && c.ver === ver && Date.now() - c.at < TTL) return Promise.resolve(c.map)
  g.__redirectsLoading ??= fetch(internal, { cache: 'no-store', signal: AbortSignal.timeout(3000) })
    .then((r) => (r.ok ? (r.json() as Promise<RedirectMap>) : (c?.map ?? {})))
    .catch(() => c?.map ?? {})
    .then((map) => {
      g.__redirectsCache = { map, at: Date.now(), ver }
      g.__redirectsLoading = undefined
      return map
    })
  return g.__redirectsLoading
}

const normalize = (p: string) => {
  let path = p
  try {
    path = decodeURIComponent(p)
  } catch {
    /* битая кодировка — сравниваем как есть */
  }
  return path.length > 1 ? path.replace(/\/+$/, '') : path
}

export async function proxy(request: NextRequest) {
  const map = await loadMap()
  const hit = map[normalize(request.nextUrl.pathname)]
  if (!hit) return NextResponse.next()
  const [to, code] = hit
  const target = new URL(to.startsWith('http') ? to : `${siteUrl}${to}`)
  // Метки UTM и yclid сохраняем: иначе Метрика потеряет источник визита
  if (!target.search && request.nextUrl.search) target.search = request.nextUrl.search
  return NextResponse.redirect(target, code === 302 ? 302 : 301)
}

export const config = {
  // Не трогаем служебные адреса, файлы и картинки
  matcher: [
    '/((?!(?:api|admin|_next|next|og)(?:/|$)|favicon\\.ico$|icon\\.svg$|robots\\.txt$|sitemap\\.xml$|indexnow-key\\.txt$).*)',
  ],
}
