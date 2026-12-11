import { revalidatePath } from 'next/cache'

/**
 * Пересборка всех страниц. Вызывается контейнером сразу после старта:
 * образ собирается без базы, а после запуска страницы подтягивают реальные данные.
 */
export async function POST(req: Request) {
  const secret = new URL(req.url).searchParams.get('secret')
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return Response.json({ ok: false }, { status: 401 })
  }
  revalidatePath('/', 'layout')
  return Response.json({ ok: true, at: new Date().toISOString() })
}
