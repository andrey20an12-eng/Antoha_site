'use client'

import { useState } from 'react'

import { DateChip, type DateState } from '@/components/ui/DateChip'
import { SoundOff, SoundOn } from '@/components/ui/Icons'

const demo: { day: string; full: string; state: DateState }[] = [
  { day: '19 дек', full: '19 декабря', state: 'busy' },
  { day: '26 дек', full: '26 декабря', state: 'hold' },
  { day: '2 янв', full: '2 января', state: 'free' },
  { day: '9 янв', full: '9 января', state: 'busy' },
  { day: '16 янв', full: '16 января', state: 'free' },
  { day: '23 янв', full: '23 января', state: 'free' },
]
const label = { free: 'свободно', hold: 'бронь', busy: 'занято' }

/** Живые чипы для витрины: выбор и текст статуса */
export function DemoChips() {
  const [sel, setSel] = useState(-1)
  const c = demo[sel]
  return (
    <div className="stack" style={{ gap: 16 }}>
      <div className="chips" role="group" aria-label="Ближайшие субботы">
        {demo.map((d, i) => (
          <DateChip
            key={d.day}
            day={d.day}
            state={d.state}
            stateLabel={label[d.state]}
            selected={i === sel}
            ariaLabel={`Суббота, ${d.full}, ${label[d.state]}`}
            onClick={() => setSel(i)}
          />
        ))}
      </div>
      <p aria-live="polite" style={{ color: 'var(--ink-2)', minHeight: 24 }}>
        {!c
          ? 'Нажмите на субботу — или укажите любую дату в заявке.'
          : c.state === 'free'
            ? `${c.full} свободно. Оставьте контакт — придержу дату за вами.`
            : c.state === 'hold'
              ? `На ${c.full} уже есть предварительная бронь.`
              : `${c.full} уже занято. Посмотрите соседние даты.`}
      </p>
    </div>
  )
}

export function DemoSound() {
  const [on, setOn] = useState(false)
  return (
    <div className="frame__corner">
      <button type="button" className="round" aria-pressed={on} aria-label={on ? 'Выключить звук' : 'Включить звук'} onClick={() => setOn(!on)}>
        {on ? <SoundOn /> : <SoundOff />}
      </button>
      <span className="mono tag-pill">{on ? 'Звук включён' : 'Без звука'}</span>
    </div>
  )
}
