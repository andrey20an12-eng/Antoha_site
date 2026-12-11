'use client'

import { useEffect } from 'react'

/**
 * Страница — это вечер. При прокрутке небо идёт от золотого часа к ночи,
 * а часы в шапке — от 17:00 к полуночи. Один rAF-обработчик, без библиотек.
 */
type RGB = [number, number, number]
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB

const SKY: [number, RGB][] = [
  [0, hex('#f3d9b1')], // золотой час
  [0.22, hex('#f0b48f')],
  [0.42, hex('#c8456b')], // малиновый закат
  [0.64, hex('#4b2a6b')], // сумерки
  [1, hex('#141833')], // ночь
]

const mix = (a: RGB, b: RGB, t: number): RGB => a.map((v, i) => Math.round(v + (b[i] - v) * t)) as RGB

function skyAt(p: number): RGB {
  for (let i = 1; i < SKY.length; i++) {
    const [p1, c1] = SKY[i]
    const [p0, c0] = SKY[i - 1]
    if (p <= p1) return mix(c0, c1, (p - p0) / (p1 - p0))
  }
  return SKY[SKY.length - 1][1]
}

const luminance = ([r, g, b]: RGB) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255

export function SkyScroll({ startHour = 17, endHour = 24 }: { startHour?: number; endHour?: number }) {
  useEffect(() => {
    const root = document.documentElement
    const clocks = () => document.querySelectorAll<HTMLElement>('.header-clock[data-clock]')
    let frame = 0

    const update = () => {
      frame = 0
      const max = root.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      const sky = skyAt(p)
      const dark = luminance(sky) < 0.42
      root.style.setProperty('--sky', `rgb(${sky.join(' ')})`)
      root.style.setProperty('--ink', dark ? '#fbefdf' : '#2b1a2e')
      root.style.setProperty('--ink-soft', dark ? 'rgb(251 239 223 / 0.74)' : 'rgb(43 26 46 / 0.72)')
      root.style.setProperty('--line', dark ? 'rgb(251 239 223 / 0.2)' : 'rgb(43 26 46 / 0.18)')
      root.style.setProperty('--accent', dark ? '#ffe7a8' : '#a8325a')
      root.style.setProperty('--on-accent', dark ? '#2b1a2e' : '#ffffff')

      const minutes = Math.round(startHour * 60 + p * (endHour - startHour) * 60) % (24 * 60)
      const hh = String(Math.floor(minutes / 60)).padStart(2, '0')
      const mm = String(Math.floor((minutes % 60) / 5) * 5).padStart(2, '0')
      // Пока на экране таймлайн вечера, часы в шапке показывают его время
      const locked = document.body.dataset.clockLock
      clocks().forEach((el) => (el.textContent = locked || `${hh}:${mm}`))
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [startHour, endHour])

  return null
}
