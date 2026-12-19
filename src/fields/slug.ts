import type { CollectionSlug, Field, FieldHook, TextFieldSingleValidation } from 'payload'

const map: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
  х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
}

/** «Ведущий на свадьбу» → «veduschiy-na-svadbu» (ЧПУ для Яндекса) */
export const slugify = (input: string): string =>
  input
    .toLowerCase()
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

const formatSlug =
  (fallbackField: string): FieldHook =>
  ({ value, data, originalDoc }) => {
    if (typeof value === 'string' && value.trim()) return slugify(value)
    const source = data?.[fallbackField] ?? originalDoc?.[fallbackField]
    return typeof source === 'string' ? slugify(source) : value
  }

/** Адреса, занятые разделами сайта: страница или услуга с таким адресом открыться не сможет */
export const reservedSlugs = ['admin', 'api', 'afisha', 'blog', 'privacy', 'next', 'revalidate', 'sitemap', 'robots', 'og']

/** Услуги и страницы живут по одному адресу «/{slug}», поэтому адрес проверяется в обеих коллекциях */
const sharedRootSlug: Record<string, CollectionSlug> = { pages: 'services', services: 'pages' }

const validateSlug: TextFieldSingleValidation = async (value, { req, collectionSlug, id }) => {
  if (!value) return true
  if (!collectionSlug || !(collectionSlug in sharedRootSlug)) return true
  if (reservedSlugs.includes(value)) return `Адрес «${value}» занят разделом сайта, выберите другой`
  const other = sharedRootSlug[collectionSlug]
  const clash = await req.payload.find({
    collection: other,
    where: { slug: { equals: value } },
    limit: 1,
    depth: 0,
    draft: true,
    req,
  })
  if (clash.docs.length && !(other === collectionSlug && clash.docs[0].id === id)) {
    return `Адрес «${value}» уже занят в разделе «${other === 'pages' ? 'Страницы' : 'Услуги'}»`
  }
  return true
}

export const slugField = (fallbackField = 'title'): Field => ({
  name: 'slug',
  label: 'Адрес страницы (ЧПУ)',
  type: 'text',
  index: true,
  unique: true,
  admin: {
    position: 'sidebar',
    description: 'Латиницей через дефис, например «vedushchiy-na-svadbu». Пусто — соберётся из заголовка.',
  },
  hooks: { beforeValidate: [formatSlug(fallbackField)] },
  validate: validateSlug,
})
