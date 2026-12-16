'use client'

import { useEffect, useRef, useState, useTransition, type ReactNode } from 'react'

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
              ariaLabel={`${texts.weekdayLabel}, ${d.full}, ${texts.labels[d.state]}`}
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
