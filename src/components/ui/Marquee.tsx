import { Fragment } from 'react'

/**
 * Бегущая строка. Список повторяется дважды для бесшовной прокрутки;
 * вторая копия скрыта от экранных дикторов. С «уменьшить движением» строка стоит.
 */
export function Marquee({ items, label }: { items: string[]; label?: string }) {
  if (!items.length) return null
  const row = (hidden: boolean) =>
    items.map((t, i) => (
      <Fragment key={`${hidden ? 'b' : 'a'}${i}`}>
        <span aria-hidden={hidden || undefined}>{t}</span>
        <span className="marquee__sep" aria-hidden="true" />
      </Fragment>
    ))
  return (
    <div className="marquee" aria-label={label} role={label ? 'region' : undefined}>
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
