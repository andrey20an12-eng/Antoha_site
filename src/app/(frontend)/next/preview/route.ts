import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

import { safePath } from '@/lib/preview'

/**
 * Живой предпросмотр: админка открывает сайт во фрейме по адресу /next/preview?path=/svadba.
 * Режим черновиков включается только для того, кто вошёл в админку (проверяем cookie Payload).
 */
export async function GET(request: Request) {
  const path = safePath(new URL(request.url).searchParams.get('path'))
  if (!path) return new Response('Неверный адрес', { status: 400 })

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) return new Response('Войдите в админку, чтобы смотреть черновики', { status: 401 })

  ;(await draftMode()).enable()
  redirect(path)
}
