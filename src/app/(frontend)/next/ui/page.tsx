import config from '@payload-config'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import { Button } from '@/components/ui/Button'
import { TextField, SelectField, ConsentCheck } from '@/components/ui/Field'
import { ArrowDiag, Play } from '@/components/ui/Icons'
import { Marquee } from '@/components/ui/Marquee'
import { Mono, SectionHead } from '@/components/ui/Mono'
import { RowLink } from '@/components/ui/RowLink'
import { getSettings } from '@/lib/cms'
import { CONSENT_TEXT } from '@/lib/consent'

import { DemoChips, DemoSound } from './Demo'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Дизайн-система v4', robots: { index: false, follow: false } }

const swatches = [
  ['Белый', '#FFFFFF', 'фон'],
  ['Дымка', '#F4F4F1', 'блок заявки'],
  ['Чёрный', '#0A0A0A', 'текст'],
  ['Графит', '#6B6B66', 'подписи, 5:1'],
  ['Линии', '#E6E6E1', 'разделители'],
]

const href = (h: string) => ({ href: h, label: '', external: false })

/**
 * Витрина дизайн-системы v4 — для сверки с холстом. Видна только тем, кто вошёл в админку.
 * Все тексты здесь демонстрационные: на сайте они приходят из админки.
 */
export default async function UiKit() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) notFound()
  const settings = await getSettings()

  return (
    <div className="pad" style={{ paddingTop: 28, paddingBottom: 140, display: 'grid', gap: 120 }}>
      <section className="stack" style={{ gap: 40 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40, flexWrap: 'wrap' }}>
          <h1 className="t-display rise">Белый</h1>
          <p className="rise rise--2" style={{ maxWidth: 520, color: 'var(--ink-3)' }}>
            Дизайн-система v4. Белый фон, чёрная типографика, фото и видео в цвете или ч/б — по настройке. Акцент сейчас{' '}
            <b style={{ color: 'var(--accent)' }}>{settings.accent || '#2F3CFF'}</b> — меняется в «Настройки сайта →
            Оформление».
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
          {[...swatches, ['Акцент', 'var(--accent)', 'действие']].map(([name, c, note]) => (
            <div key={name} className="stack" style={{ gap: 10 }}>
              <div style={{ height: 120, borderRadius: 'var(--radius)', background: c, border: '1px solid var(--line)' }} />
              <b>{name}</b>
              <Mono>
                {c.startsWith('#') ? c : settings.accent || '#2F3CFF'} · {note}
              </Mono>
            </div>
          ))}
        </div>
      </section>

      <section className="stack" style={{ gap: 28 }}>
        <SectionHead label="(01) Типографика" hint="Inter Tight · JetBrains Mono" />
        <p className="t-hero reveal">Чувствую зал</p>
        <p className="t-display reveal">Свободна ли ваша дата?</p>
        <p className="t-format reveal">Свадьбы</p>
        <p className="t-statement" style={{ maxWidth: 1000 }}>
          Профессионализм — это когда гости не замечают накладок. <span className="t-muted">А вы помните, что чувствовали.</span>
        </p>
        <blockquote className="t-quote">«Одна реальная фраза пары или HR — самая сильная»</blockquote>
        <p className="t-lead" style={{ maxWidth: 360 }}>
          Свадьбы, корпоративы, юбилеи. Весело без пошлости, активно в меру.
        </p>
        <Mono dot>Ведущий мероприятий в Челябинске · на свадьбу</Mono>
      </section>

      <section className="stack" style={{ gap: 28 }}>
        <SectionHead label="(02) Кнопки и ссылки" />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <Button link={href('#date')} variant="accent" size="lg">
            Проверить свободную дату
          </Button>
          <Button link={href('#date')} variant="ink" size="sm" icon="none" pulse>
            Свободна ли дата?
          </Button>
          <Button link={href('#')} variant="outline" icon="diag">
            Все отзывы на Яндекс Картах
          </Button>
          <a href="#" className="link-line">
            или написать в Telegram
          </a>
          <span className="round round--play">
            <Play />
          </span>
        </div>
      </section>

      <section className="stack" style={{ gap: 0, position: 'relative' }}>
        <SectionHead label="(03) Ряды со стрелкой" hint="Наведите — покажу" />
        <div className="rows">
          <RowLink href="#" num="01" word="Свадьбы" tag="Любимый формат" />
          <RowLink href="#" num="02" word="Корпоративы" tag="Без кринжа и с таймингом" tagShort="Без кринжа" />
          <RowLink href="#" num="03" word="Юбилеи" tag="Праздник про человека" />
        </div>
      </section>

      <section className="stack" style={{ gap: 28 }}>
        <SectionHead label="(04) Медиа" />
        <div className="frame frame--16x9" style={{ maxWidth: 900 }}>
          <span className="frame__empty">Видео: Антон в зале, ч/б, 8–12 секунд, без звука</span>
          <DemoSound />
        </div>
      </section>

      <section className="stack" style={{ gap: 18 }}>
        <Marquee items={['Балтика', 'Челзнак', 'Т-Банк', 'Бизнес-клуб «Терра»']} label="Клиенты" />
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24 }}>
          <Mono>(05) Бегущая строка</Mono>
          <Mono>На сайте — только клиенты с согласием</Mono>
        </div>
      </section>

      <section>
        <SectionHead label="(06) Шаги" />
        <ol className="steps">
          {[
            ['Заявка', 'Отвечу, свободен ли я'],
            ['Встреча', 'Узнаю вас и гостей'],
            ['Сценарий', 'Под вас, не шаблон'],
            ['Договор', 'Предоплата — дата ваша'],
            ['Праздник', 'Накладки — на мне'],
          ].map(([t, d], i, a) => (
            <li key={t} className={`steps__item${i === a.length - 1 ? ' steps__item--accent' : ''}`}>
              <span className="mono steps__num">0{i + 1}</span>
              <span className="t-step">{t}</span>
              <span className="steps__text">{d}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="date" className="haze">
        <Mono>(07) Чипы дат и поля</Mono>
        <h2 className="t-display" style={{ margin: '24px 0 56px' }}>
          Свободна ли
          <br />
          ваша дата?
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 56 }}>
          <div style={{ flex: '1 1 460px', minWidth: 0 }} className="stack">
            <Mono>Ближайшие субботы</Mono>
            <div style={{ marginTop: 16 }}>
              <DemoChips />
            </div>
          </div>
          <form className="form" style={{ flex: '1 1 460px', minWidth: 0 }} action="#">
            <div className="form__row">
              <TextField id="kit-name" label="Имя" autoComplete="name" />
              <TextField id="kit-contact" label="Телефон или Telegram" error="Телефон из 10–11 цифр или ник в Telegram" />
            </div>
            <SelectField
              id="kit-type"
              label="Что празднуем"
              options={['Свадьба', 'Корпоратив', 'Юбилей или день рождения'].map((l) => ({ label: l, value: l }))}
            />
            <ConsentCheck text={CONSENT_TEXT} linkText="политикой конфиденциальности" />
            <div className="form__actions">
              <button type="button" className="btn btn--accent btn--lg">
                Отправить заявку
              </button>
              <a href="#" className="link-line link-line--ink">
                или Telegram
              </a>
            </div>
          </form>
        </div>
      </section>

      <a href="#" className="event-strip" style={{ marginInline: 'calc(-1 * var(--pad))', paddingInline: 'var(--pad)' }}>
        <Mono tone="accent" dot="live">
          Ближайшее событие
        </Mono>
        <span className="event-strip__title">Фейковая свадьба 3.0</span>
        <Mono>[Дата] · [Площадка]</Mono>
        <span className="event-strip__go">
          Записаться <ArrowDiag size={16} />
        </span>
      </a>
    </div>
  )
}
