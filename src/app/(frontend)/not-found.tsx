import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap page-hero">
      <h1>Такой страницы нет</h1>
      <p className="lead-text">Возможно, ссылка устарела. Начните с главной — там всё самое важное.</p>
      <div className="hero-actions">
        <Link className="btn btn-primary" href="/">
          На главную
        </Link>
      </div>
    </section>
  )
}
