import { NextResponse } from 'next/server'

import { normalizePath } from '@/collections/redirects'
import { getClient } from '@/lib/cms'
import { previewPath } from '@/lib/preview'

export const dynamic = 'force-dynamic'

type Target = { relationTo: string; value: unknown } | null | undefined

/**
 * Карта редиректов для src/proxy.ts: { "/старый-адрес": ["/новый", 301] }.
 * Цепочки (A → B → C) сворачиваются в один переход A → C, петли отбрасываются:
 * Яндекс не любит цепочки редиректов.
 */
export async function GET() {
  try {
    const payload = await getClient()
    const { docs } = await payload.find({
      collection: 'redirects',
      where: { active: { equals: true } },
      depth: 1,
      limit: 1000,
      overrideAccess: true,
    })
    const direct = new Map<string, [string, number]>()
    for (const r of docs) {
      const from = normalizePath(r.from)
      if (!from) continue
      let to: string | undefined
      if (r.toType === 'path') to = r.toPath?.startsWith('/') ? normalizePath(r.toPath) : r.toPath || undefined
      else {
        const t = r.toDoc as Target
        const slug = t?.value && typeof t.value === 'object' ? (t.value as { slug?: string }).slug : undefined
        if (t && slug) to = previewPath(t.relationTo, slug)
      }
      if (to && to !== from) direct.set(from, [to, Number(r.code) || 301])
    }
    const map: Record<string, [string, number]> = {}
    for (const [from, [first, code]] of direct) {
      let to = first
      const seen = new Set([from])
      while (direct.has(to) && !seen.has(to) && seen.size < 10) {
        seen.add(to)
        to = direct.get(to)![0]
      }
      if (!seen.has(to)) map[from] = [to, code]
    }
    return NextResponse.json(map, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return NextResponse.json({}, { headers: { 'Cache-Control': 'no-store' } })
  }
}
