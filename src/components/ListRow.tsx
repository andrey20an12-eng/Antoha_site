import Link from 'next/link'

import { ArrowDiag } from './ui/Icons'

/** Строка списка (афиша, блог): моно-дата · заголовок · подпись · ↗ */
export function ListRow({ href, meta, title, aside, muted }: { href: string; meta: string; title: string; aside?: string | null; muted?: boolean }) {
  return (
    <li>
      <Link href={href} className={`list-row${muted ? ' is-muted' : ''}`}>
        <span className="mono mono--muted list-row__meta">{meta}</span>
        <span className="list-row__title">{title}</span>
        {aside && <span className="mono mono--muted list-row__aside hide-s">{aside}</span>}
        <span className="list-row__arrow">
          <ArrowDiag size={28} />
        </span>
      </Link>
    </li>
  )
}
