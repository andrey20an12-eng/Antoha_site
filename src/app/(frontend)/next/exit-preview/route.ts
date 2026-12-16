import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

import { safePath } from '@/lib/preview'

export async function POST(request: Request) {
  ;(await draftMode()).disable()
  const form = await request.formData().catch(() => null)
  redirect(safePath((form?.get('path') as string | null) ?? null) ?? '/')
}
