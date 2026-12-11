'use client'

import { useEffect, useRef, useState } from 'react'

import type { Moment } from '@/lib/defaults'

import { CodeText } from './CodeWords'

/** Главная сцена: вечер по часам. Слева большие часы, справа моменты — активный подсвечен. */
export function EveningTimeline({ moments, words }: { moments: Moment[]; words: string[] }) {
  const [active, setActive] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const shown = useRef(0)
  const [time, setTime] = useState(moments[0]?.time ?? '')
  const items = useRef<(HTMLLIElement | null)[]>([])
  const root = useRef<HTMLDivElement>(null)
  const inView = useRef(false)

  // Синхронизируем часы в шапке с большими часами таймлайна
  useEffect(() => {
    const setHeader = () => {
      const t = inView.current ? (moments[active]?.time ?? '') : ''
      if (t) document.body.dataset.clockLock = t
      else delete document.body.dataset.clockLock
      if (t) document.querySelectorAll<HTMLElement>('.header-clock[data-clock]').forEach((el) => (el.textContent = t))
    }
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting
      setHeader()
    })
    if (root.current) io.observe(root.current)
    setHeader()
    return () => {
      io.disconnect()
      delete document.body.dataset.clockLock
    }
  }, [active, moments])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [moments.length])

  // Смена цифр: короткий «перелист» вверх
  useEffect(() => {
    if (active === shown.current) return
    shown.current = active
    setFlipping(true)
    const t = window.setTimeout(() => {
      setTime(moments[active]?.time ?? '')
      setFlipping(false)
    }, 180)
    return () => window.clearTimeout(t)
  }, [active, moments])

  return (
    <div className="evening" ref={root}>
      <div className={`evening-clock${flipping ? ' is-flipping' : ''}`} aria-hidden="true">
        <span>{time}</span>
        <small>{moments[active]?.title}</small>
      </div>
      <ol className="moments">
        {moments.map((m, i) => (
          <li
            key={`${m.time}-${i}`}
            ref={(el) => {
              items.current[i] = el
            }}
            data-index={i}
            className={`moment${i === active ? ' is-active' : ''}`}
          >
            <span className="moment-time">{m.time}</span>
            <h3>
              <span className="visually-hidden">{m.time}. </span>
              {m.title}
            </h3>
            <dl>
              {m.guests && (
                <>
                  <dt>Гости</dt>
                  <dd>
                    <CodeText text={m.guests} words={words} />
                  </dd>
                </>
              )}
              {m.host && (
                <>
                  <dt>Я</dt>
                  <dd>
                    <CodeText text={m.host} words={words} />
                  </dd>
                </>
              )}
            </dl>
          </li>
        ))}
      </ol>
    </div>
  )
}
