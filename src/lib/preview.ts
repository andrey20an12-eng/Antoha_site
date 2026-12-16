/** Адреса страниц для живого предпросмотра в админке */
export const previewPath = (collection: string | undefined, slug?: string | null): string => {
  if (collection === 'events') return `/afisha/${slug ?? ''}`
  if (collection === 'posts') return `/blog/${slug ?? ''}`
  if (collection === 'pages' || collection === 'services') return `/${slug ?? ''}`
  return '/'
}

/** Только относительный путь этого сайта: без «//», схемы и обратных слэшей (защита от открытого редиректа) */
export const safePath = (p: string | null): string | null =>
  p && p.startsWith('/') && !p.startsWith('//') && !p.includes('\\') && !/^\/[a-z]+:/i.test(p) ? p : null
