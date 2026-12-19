import { Mono } from './ui/Mono'
import { caps } from '@/lib/caps'

/** Шапка служебной страницы (афиша, блог, политика, страница без первого экрана) */
export function PageHead({ label, title, intro }: { label?: string | null; title: string; intro?: string | null }) {
  return (
    <header className="page-head pad">
      {label && <Mono>{label}</Mono>}
      <h1 className="t-display rise">{caps(title)}</h1>
      {intro && <p className="t-lead rise rise--2">{intro}</p>}
    </header>
  )
}
