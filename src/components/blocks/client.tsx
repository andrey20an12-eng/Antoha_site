'use client'

import { useEffect, useRef, useState, useTransition, type CSSProperties, type ReactNode } from 'react'

import { LeadForm, type FormConfig } from '@/components/LeadForm'
import { goal } from '@/components/Metrika'
import { DateChip, type DateState } from '@/components/ui/DateChip'
import { Play, SoundOff, SoundOn } from '@/components/ui/Icons'
import { toEmbed } from '@/lib/video'

/* ---------- Сменяющиеся слова в надзаголовке ---------- */
export function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (words.length < 2) return
    const t = window.setInterval(() => setI((x) => (x + 1) % words.length), 2400)
    return () => window.clearInterval(t)
  }, [words.length])
  return (
    <>
      {/* Видимое слово рисует CSS (attr), чтобы в тексте H1 для поисковиков не было повтора: «на свадьбу, корпоратив…» */}
      <span className="rotating css-text" aria-hidden="true" key={i} data-text={words[i]} />
      <span className="visually-hidden">{words.join(', ')}</span>
    </>
  )
}

/* ---------- Видео первого экрана с кнопкой звука ---------- */
type Src = { url: string; type?: string | null }
export function HeroMedia({
  video,
  videoMobile,
  posterUrl,
  poster,
  showSound,
  offText,
  onText,
  empty,
}: {
  video?: Src | null
  videoMobile?: Src | null
  posterUrl?: string | null
  poster?: ReactNode
  showSound: boolean
  offText?: string | null
  onText?: string | null
  empty?: ReactNode
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [sound, setSound] = useState(false)
  const has = Boolean(video || videoMobile)
  return (
    <div className="frame hero-v__frame">
      {poster}
      {has && (
        <video
          ref={ref}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterUrl ?? undefined}
          aria-hidden="true"
          className="bw"
        >
          {videoMobile && <source src={videoMobile.url} type={videoMobile.type ?? undefined} media="(max-width: 720px)" />}
          {video && <source src={video.url} type={video.type ?? undefined} />}
          {!video && videoMobile && <source src={videoMobile.url} type={videoMobile.type ?? undefined} />}
        </video>
      )}
      {!has && !poster && empty}
      {has && showSound && (
        <div className="frame__corner">
          <button
            type="button"
            className="round"
            aria-pressed={sound}
            aria-label={sound ? 'Выключить звук' : 'Включить звук'}
            onClick={() => {
              const v = ref.current
              if (!v) return
              v.muted = sound
              if (!sound) void v.play()
              setSound(!sound)
            }}
          >
            {sound ? <SoundOn /> : <SoundOff />}
          </button>
          {(sound ? onText : offText) && <span className="mono tag-pill only-d">{sound ? onText : offText}</span>}
        </div>
      )}
    </div>
  )
}

/* ---------- Фото за курсором над списком форматов ---------- */
export function CursorPhotos({ photos, children }: { photos: (ReactNode | null)[]; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(-1)
  return (
    <div
      ref={ref}
      className="formats"
      onMouseMove={(e) => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--px', `${e.clientX - r.left}px`)
        el.style.setProperty('--py', `${e.clientY - r.top}px`)
        const row = (e.target as HTMLElement).closest<HTMLElement>('[data-index]')
        const i = row ? Number(row.dataset.index) : -1
        if (i !== on) setOn(i)
      }}
      onMouseLeave={() => setOn(-1)}
    >
      {children}
      <div className={`cursor-photo${on >= 0 && photos[on] ? ' is-on' : ''}`} aria-hidden="true">
        {on >= 0 ? photos[on] : null}
      </div>
    </div>
  )
}

/* ---------- Шоурил: плеер грузится только по нажатию ---------- */
export function ShowreelPlayer({
  embedUrl,
  file,
  poster,
  buttonText,
  title,
}: {
  embedUrl?: string | null
  file?: Src | null
  poster?: ReactNode
  buttonText?: string | null
  title: string
}) {
  const [open, setOpen] = useState(false)
  const src = embedUrl ? toEmbed(embedUrl) : null
  if (open && src) {
    return (
      <div className="frame showreel__frame">
        <iframe src={src} title={title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
      </div>
    )
  }
  if (open && file) {
    return (
      <div className="frame showreel__frame">
        <video src={file.url} controls autoPlay playsInline />
      </div>
    )
  }
  return (
    <button
      type="button"
      className="frame showreel__frame showreel__facade"
      aria-label={buttonText || title}
      onClick={() => {
        setOpen(true)
        goal('video_play')
      }}
    >
      {poster}
      <span className="frame__center">
        <span className="round round--play">
          <Play />
        </span>
        {buttonText && <span className="mono tag-pill only-d">{buttonText}</span>}
      </span>
    </button>
  )
}

/* ---------- Проверка даты: чипы + статус + форма ---------- */
export type DateItem = { key: string; day: string; full: string; state: DateState }
type Texts = {
  weekdayLabel: string
  labels: Record<DateState, string>
  hint?: string | null
  free?: string | null
  hold?: string | null
  busy?: string | null
}

export function DateCheckClient({
  dates,
  texts,
  datesLabel,
  showForm,
  formConfig,
  defaultType,
  thankYouHref,
  aside,
  captchaKey,
}: {
  dates: DateItem[]
  texts: Texts
  datesLabel?: string | null
  showForm: boolean
  formConfig?: FormConfig | null
  defaultType?: string | null
  thankYouHref?: string | null
  aside?: ReactNode
  captchaKey?: string | null
}) {
  const [sel, setSel] = useState(-1)
  const [, start] = useTransition()
  const c = dates[sel]
  const fill = (t?: string | null) => (t && c ? t.replaceAll('{date}', c.full) : '')
  const status = !c ? texts.hint : c.state === 'free' ? fill(texts.free) : c.state === 'hold' ? fill(texts.hold) : fill(texts.busy)
  return (
    <div className="datecheck__grid">
      <div className="datecheck__dates">
        {datesLabel && <span className="mono mono--muted">{datesLabel}</span>}
        <div className="chips" role="group" aria-label={datesLabel || undefined}>
          {dates.map((d, i) => (
            <DateChip
              key={d.key}
              day={d.day}
              state={d.state}
              stateLabel={texts.labels[d.state]}
              selected={i === sel}
              hint={`${texts.weekdayLabel}, ${d.full}`}
              onClick={() =>
                start(() => {
                  setSel(i)
                  goal('date_pick', { state: d.state })
                })
              }
            />
          ))}
        </div>
        <p className="datecheck__status" aria-live="polite">
          {status}
        </p>
      </div>
      {showForm && (
        <div className="datecheck__form">
          <LeadForm
            config={formConfig}
            day={c && c.state !== 'busy' ? c.key : undefined}
            defaultType={defaultType}
            thankYouHref={thankYouHref}
            aside={aside}
            captchaKey={captchaKey}
          />
        </div>
      )}
    </div>
  )
}

/* ───────── «Шкала зала»: пока нет видео первого экрана ───────── */

const METER_BARS = 36
/** Высоты столбиков: спокойная «волна голосов» — одинаковая на сервере и в браузере */
const meterHeights = Array.from({ length: METER_BARS }, (_, i) => {
  const wave = Math.abs(Math.sin(i * 0.42)) * 0.55 + Math.abs(Math.sin(i * 1.7 + 1)) * 0.25
  return Math.round((0.18 + wave) * 100) / 100
})

/**
 * Пока Антон не загрузил видео, в рамке первого экрана — живая шкала: столбики «дышат»,
 * а рядом с курсором поднимаются, как зал, который ведущий «чувствует». Самый высокий столбик — акцентом.
 * Никаких фото-заглушек и выдуманных цифр. При «уменьшить движение» шкала неподвижна.
 */
export function HallMeter() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bars = Array.from(el.querySelectorAll<HTMLElement>('.meter__bar'))
    let target = -1
    let raf = 0
    const apply = () => {
      raf = 0
      let peak = -1
      let best = 0
      bars.forEach((b, i) => {
        const boost = target < 0 ? 0 : Math.max(0, 1 - Math.abs(i + 0.5 - target) / 5)
        b.style.setProperty('--boost', boost.toFixed(3))
        if (boost > best) {
          best = boost
          peak = i
        }
      })
      bars.forEach((b, i) => b.toggleAttribute('data-peak', i === peak && best > 0.6))
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      target = ((e.clientX - r.left) / r.width) * bars.length
      schedule()
    }
    const leave = () => {
      target = -1
      schedule()
    }
    // Слушаем всю первую секцию: столбики отзываются, даже если курсор над заголовком
    const zone = el.closest('section') ?? el
    zone.addEventListener('pointermove', move as EventListener)
    zone.addEventListener('pointerleave', leave)
    return () => {
      zone.removeEventListener('pointermove', move as EventListener)
      zone.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div className="meter" ref={ref} aria-hidden="true">
      {meterHeights.map((h, i) => (
        <span key={i} className="meter__bar" style={{ '--h': h, '--i': i } as CSSProperties} />
      ))}
    </div>
  )
}
