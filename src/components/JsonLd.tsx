/** Разметка Schema.org (JSON-LD). Что в неё попадает — см. src/lib/schema.ts */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] | undefined }) {
  if (!data) return null
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
