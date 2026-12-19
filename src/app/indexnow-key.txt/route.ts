import { getSettings } from '@/lib/cms'

export const dynamic = 'force-dynamic'

/** Файл-ключ IndexNow: по нему Яндекс проверяет, что адреса страниц присылает сам сайт */
export async function GET() {
  const s = await getSettings()
  if (!s.indexNow || !s.indexNowKey) return new Response('Not found', { status: 404 })
  return new Response(s.indexNowKey, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
