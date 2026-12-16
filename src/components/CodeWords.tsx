'use client'

import { Fragment, useCallback, useEffect, useRef, useState } from 'react'

import { goal } from './Metrika'

export type CodeWord = { word: string; message: string; linkLabel?: string | null; linkUrl?: string | null }

const EVENT = 'leshko:codeword'

// Если раскладка английская, «НАДО» набирается как «YFLJ» — переводим по клавишам ЙЦУКЕН
const QWERTY = "qwertyuiop[]asdfghjkl;'zxcvbnm,."
const JCUKEN = 'йцукенгшщзхъфывапролджэячсмитьбю'
const toCyr = (ch: string) => {
  const i = QWERTY.indexOf(ch.toLowerCase())
  return (i >= 0 ? JCUKEN[i] : ch).toUpperCase()
}

/** Кнопка-слово внутри текста. Клик = кодовое слово сработало. */
export function CodeText({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g')
  return (
    <>
      {text.split(re).map((part, i) =>
        words.includes(part) ? (
          <button
            key={i}
            type="button"
            className="codeword"
            onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: part }))}
          >
            {part}
          </button>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

/** Слушает набор с клавиатуры и клики по словам, показывает конфетти и ответ сайта */
export function CodeWords({ words }: { words: CodeWord[] }) {
  const [active, setActive] = useState<CodeWord | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const buffer = useRef('')

  const fire = useCallback(
    (raw: string) => {
      const found = words.find((w) => w.word.toUpperCase() === raw.toUpperCase())
      if (!found) return
      setActive(found)
      goal('codeword', { word: found.word })
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) burst(canvas.current)
    },
    [words],
  )

  useEffect(() => {
    const onWord = (e: Event) => fire((e as CustomEvent<string>).detail)
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t?.closest('input, textarea, select, [contenteditable]') || e.key.length !== 1) return
      buffer.current = (buffer.current + toCyr(e.key)).slice(-16)
      const hit = words.find((w) => buffer.current.endsWith(w.word.toUpperCase()))
      if (hit) {
        buffer.current = ''
        fire(hit.word)
      }
    }
    window.addEventListener(EVENT, onWord)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener(EVENT, onWord)
      window.removeEventListener('keydown', onKey)
    }
  }, [fire, words])

  useEffect(() => {
    if (!active) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    const timer = window.setTimeout(() => setActive(null), 9000)
    window.addEventListener('keydown', close)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', close)
    }
  }, [active])

  return (
    <>
      <canvas ref={canvas} className="confetti" aria-hidden="true" />
      <div aria-live="polite">
        {active && (
          <div className="toast" role="status">
            <button className="toast-close" type="button" aria-label="Закрыть" onClick={() => setActive(null)}>
              ×
            </button>
            <strong>«{active.word}»</strong>
            <p>{active.message}</p>
            {active.linkUrl && (
              <a className="btn" href={active.linkUrl}>
                {active.linkLabel || 'Забрать'}
              </a>
            )}
          </div>
        )}
      </div>
    </>
  )
}

/** Короткий залп конфетти из нижней части экрана, ~1,4 с */
function burst(c: HTMLCanvasElement | null) {
  if (!c) return
  const ctx = c.getContext('2d')
  if (!ctx) return
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  c.width = innerWidth * dpr
  c.height = innerHeight * dpr
  ctx.scale(dpr, dpr)
  // v4: чёрный, графит, линии и акцент из настроек сайта
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#2F3CFF'
  const colors = ['#0A0A0A', '#6B6B66', '#C9C9C4', accent, accent]
  const parts = Array.from({ length: 140 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.4,
    y: innerHeight + 10,
    vx: (Math.random() - 0.5) * 14,
    vy: -(11 + Math.random() * 13),
    r: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.4,
    w: 6 + Math.random() * 6,
    h: 9 + Math.random() * 8,
    c: colors[(Math.random() * colors.length) | 0],
  }))
  const start = performance.now()
  const tick = (now: number) => {
    const t = now - start
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    for (const p of parts) {
      p.vy += 0.42
      p.vx *= 0.99
      p.x += p.vx
      p.y += p.vy
      p.r += p.vr
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.r)
      ctx.globalAlpha = Math.max(0, 1 - t / 1600)
      ctx.fillStyle = p.c
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      ctx.restore()
    }
    if (t < 1600) requestAnimationFrame(tick)
    else ctx.clearRect(0, 0, innerWidth, innerHeight)
  }
  requestAnimationFrame(tick)
}
