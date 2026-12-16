/**
 * Мини-конструктор текста для редактора Lexical (поле richText в Payload).
 * В seed удобнее писать p('…'), h2('…'), ul(['…']) вместо сырого JSON.
 */
type Node = Record<string, unknown> & { type: string; version: number }

const text = (t: string, bold = false): Node => ({
  type: 'text',
  text: t,
  format: bold ? 1 : 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})

const base = { direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 }

/** Абзац. **жирный** внутри строки поддерживается. */
export const p = (s: string): Node => ({
  ...base,
  type: 'paragraph',
  textFormat: 0,
  textStyle: '',
  children: s.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((part) =>
    part.startsWith('**') ? text(part.slice(2, -2), true) : text(part),
  ),
})

export const h2 = (s: string): Node => ({ ...base, type: 'heading', tag: 'h2', children: [text(s)] })
export const h3 = (s: string): Node => ({ ...base, type: 'heading', tag: 'h3', children: [text(s)] })

export const ul = (items: string[], ordered = false): Node => ({
  ...base,
  type: 'list',
  listType: ordered ? 'number' : 'bullet',
  start: 1,
  tag: ordered ? 'ol' : 'ul',
  children: items.map((s, i) => ({ ...base, type: 'listitem', value: i + 1, children: [text(s)] })),
})

export const rt = (...children: Node[]) => ({
  root: { ...base, type: 'root', children },
})
