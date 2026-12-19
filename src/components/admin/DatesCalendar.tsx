'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'

/**
 * Календарь занятости над списком дат. Клик по дню → «Свободна / Занята / Бронь» и заметка; сохраняется сразу
 * через REST API (та же коллекция dates, что и раньше). Неотмеченный день на сайте свободен, поэтому «Свободна»
 * без заметки просто удаляет отметку. Дни считаются по челябинскому времени, как на сайте.
 */

const TZ = 'Asia/Yekaterinburg'
type Status = 'busy' | 'hold' | 'free'
type Rec = { id: number | string; date: string; status: Status; note?: string | null }

const keyOf = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: TZ })
const pad = (n: number) => String(n).padStart(2, '0')
const ymd = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`
const todayKey = () => keyOf(new Date())

const MONTHS = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь']
const WEEK = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
const LABEL: Record<Status, string> = { free: 'Свободна', busy: 'Занята', hold: 'Бронь' }
const COLORS: Record<Status, { bg: string; fg: string }> = {
  free: { bg: 'var(--theme-elevation-0)', fg: 'var(--theme-text)' },
  busy: { bg: 'var(--theme-elevation-150)', fg: 'var(--theme-elevation-600)' },
  hold: { bg: '#FFF4D6', fg: '#7A5B00' },
}

const longDay = (key: string) =>
  new Date(`${key}T12:00:00Z`)
    .toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .replace(' г.', '')
const capital = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

async function api(path: string, init?: RequestInit) {
  const res = await fetch(`/api/dates${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) throw new Error(String(res.status))
  return res.status === 204 ? null : res.json()
}

async function fetchMonth(y: number, m: number): Promise<Map<string, Rec>> {
  const from = new Date(Date.UTC(y, m, 1) - 864e5).toISOString()
  const to = new Date(Date.UTC(y, m + 1, 1) + 864e5).toISOString()
  const json = (await api(`?limit=100&depth=0&where[date][greater_than_equal]=${from}&where[date][less_than_equal]=${to}`)) as { docs: Rec[] }
  return new Map(json.docs.map((d) => [keyOf(new Date(d.date)), d]))
}

export function DatesCalendar() {
  const router = useRouter()
  const params = useSearchParams()
  const initial = params.get('day') && /^\d{4}-\d{2}-\d{2}$/.test(params.get('day')!) ? params.get('day')! : todayKey()
  const [month, setMonth] = useState(() => ({ y: Number(initial.slice(0, 4)), m: Number(initial.slice(5, 7)) - 1 }))
  const [selected, setSelected] = useState<string | null>(params.get('day') ? initial : null)
  const [recs, setRecs] = useState<Map<string, Rec>>(new Map())
  const [note, setNote] = useState('')
  // День, открытый по ссылке (?day=…): заметку подставляем, когда месяц загрузится
  const pendingNote = useRef<string | null>(params.get('day') ? initial : null)
  const [state, setState] = useState<'idle' | 'loading' | 'saving' | 'saved' | 'error'>('loading')

  const cells = useMemo(() => {
    const first = new Date(Date.UTC(month.y, month.m, 1))
    const shift = (first.getUTCDay() + 6) % 7 // понедельник — первый
    const days = new Date(Date.UTC(month.y, month.m + 1, 0)).getUTCDate()
    return [...Array(shift).fill(null), ...Array.from({ length: days }, (_, i) => ymd(month.y, month.m, i + 1))]
  }, [month])

  // Перечитываем месяц при смене месяца и после каждого сохранения (version)
  const [version, setVersion] = useState(0)
  useEffect(() => {
    let alive = true
    fetchMonth(month.y, month.m)
      .then((map) => {
        if (!alive) return
        setRecs(map)
        if (pendingNote.current) {
          setNote(map.get(pendingNote.current)?.note || '')
          pendingNote.current = null
        }
        setState((s) => (s === 'saving' ? 'saved' : s === 'saved' ? 'saved' : 'idle'))
      })
      .catch(() => alive && setState('error'))
    return () => {
      alive = false
    }
  }, [month, version])

  const select = (key: string) => {
    setSelected(key)
    setNote(recs.get(key)?.note || '')
  }

  const save = async (key: string, status: Status, nextNote: string) => {
    setState('saving')
    try {
      const rec = recs.get(key)
      const cleanNote = nextNote.trim()
      if (status === 'free' && !cleanNote) {
        if (rec) await api(`/${rec.id}`, { method: 'DELETE' })
      } else if (rec) {
        await api(`/${rec.id}`, { method: 'PATCH', body: JSON.stringify({ status, note: cleanNote || null }) })
      } else {
        await api('', { method: 'POST', body: JSON.stringify({ date: `${key}T12:00:00.000Z`, status, note: cleanNote || null }) })
      }
      setVersion((v) => v + 1)
      router.refresh() // обновить список под календарём
    } catch {
      setState('error')
    }
  }

  const statusOf = (key: string): Status => recs.get(key)?.status ?? 'free'
  const go = (delta: number) => {
    setState('loading')
    setMonth(({ y, m }) => ({ y: m + delta > 11 ? y + 1 : m + delta < 0 ? y - 1 : y, m: (m + delta + 12) % 12 }))
  }
  const today = todayKey()

  return (
    <section
      aria-label="Календарь занятости"
      style={{ border: '1px solid var(--theme-elevation-150)', borderRadius: 10, padding: 20, marginBottom: 28, background: 'var(--theme-elevation-0)' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => go(-1)} aria-label="Предыдущий месяц" style={navBtn}>
          ←
        </button>
        <strong style={{ fontSize: 20, minWidth: 170, textAlign: 'center' }}>
          {capital(MONTHS[month.m])} {month.y}
        </strong>
        <button type="button" onClick={() => go(1)} aria-label="Следующий месяц" style={navBtn}>
          →
        </button>
        <span style={{ color: 'var(--theme-elevation-500)', fontSize: 13, marginLeft: 'auto' }} aria-live="polite">
          {state === 'loading' ? 'Загружаю…' : state === 'saving' ? 'Сохраняю…' : state === 'saved' ? 'Сохранено, сайт обновился' : state === 'error' ? 'Не получилось — обновите страницу' : 'Нажмите на день, чтобы отметить'}
        </span>
      </div>

      <div role="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 6 }}>
        {WEEK.map((w, i) => (
          <div key={w} role="columnheader" style={{ fontSize: 12, color: i === 5 ? 'var(--theme-text)' : 'var(--theme-elevation-500)', fontWeight: i === 5 ? 700 : 400, padding: '0 4px 4px' }}>
            {w}
          </div>
        ))}
        {cells.map((key, i) => {
          if (!key) return <div key={`e${i}`} />
          const st = statusOf(key)
          const c = COLORS[st]
          const sat = (i % 7) === 5
          const past = key < today
          const isSel = key === selected
          return (
            <button
              key={key}
              type="button"
              role="gridcell"
              aria-selected={isSel}
              aria-label={`${longDay(key)} — ${LABEL[st].toLowerCase()}`}
              onClick={() => select(key)}
              style={{
                textAlign: 'left',
                minHeight: 62,
                padding: '8px 9px',
                borderRadius: 8,
                border: isSel ? '2px solid #2F3CFF' : sat ? '1px solid var(--theme-elevation-400)' : '1px solid var(--theme-elevation-150)',
                background: c.bg,
                color: c.fg,
                opacity: past ? 0.5 : 1,
                cursor: 'pointer',
                font: 'inherit',
                outlineOffset: 2,
              }}
            >
              <span style={{ display: 'block', fontWeight: key === today || sat ? 700 : 500, textDecoration: st === 'busy' ? 'line-through' : 'none' }}>
                {Number(key.slice(8))}
                {key === today ? ' · сегодня' : ''}
              </span>
              {st !== 'free' && <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.05em' }}>{LABEL[st]}</span>}
              {recs.get(key)?.note && <span style={{ display: 'block', fontSize: 11, opacity: 0.8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>✎ {recs.get(key)?.note}</span>}
            </button>
          )
        })}
      </div>

      {selected && (
        <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--theme-elevation-100)' }}>
          <strong style={{ display: 'block', fontSize: 17, marginBottom: 10 }}>{capital(longDay(selected))}</strong>
          <div role="radiogroup" aria-label="Статус дня" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            {(['free', 'busy', 'hold'] as Status[]).map((s) => {
              const on = statusOf(selected) === s
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  disabled={state === 'saving'}
                  onClick={() => save(selected, s, note)}
                  style={{
                    padding: '9px 16px',
                    borderRadius: 999,
                    border: on ? '2px solid #2F3CFF' : '1px solid var(--theme-elevation-250)',
                    background: COLORS[s].bg,
                    color: COLORS[s].fg,
                    fontWeight: on ? 700 : 500,
                    cursor: 'pointer',
                    font: 'inherit',
                  }}
                >
                  {LABEL[s]}
                </button>
              )
            })}
          </div>
          <label style={{ display: 'block', fontSize: 13, color: 'var(--theme-elevation-600)', marginBottom: 6 }} htmlFor="dates-note">
            Заметка (видите только вы): например, «свадьба Ивановых, ресторан „Александр“»
          </label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input
              id="dates-note"
              value={note}
              maxLength={120}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && save(selected, statusOf(selected) === 'free' && note.trim() ? 'busy' : statusOf(selected), note)}
              style={{ flex: '1 1 260px', padding: '9px 12px', borderRadius: 6, border: '1px solid var(--theme-elevation-250)', font: 'inherit', background: 'var(--theme-input-bg)', color: 'var(--theme-text)' }}
            />
            <button
              type="button"
              disabled={state === 'saving' || note.trim() === ((recs.get(selected)?.note ?? '').trim())}
              onClick={() => save(selected, statusOf(selected) === 'free' && note.trim() ? 'busy' : statusOf(selected), note)}
              style={{ ...navBtn, padding: '9px 16px' }}
            >
              Сохранить заметку
            </button>
          </div>
          <p style={{ margin: '10px 0 0', fontSize: 13, color: 'var(--theme-elevation-500)' }}>
            Статус сохраняется сразу. Заметка к свободному дню отмечает его занятым.
          </p>
        </div>
      )}

      <p style={{ margin: '16px 0 0', fontSize: 13, color: 'var(--theme-elevation-500)', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <span>
          <Swatch s="busy" /> занята — на сайте зачёркнута
        </span>
        <span>
          <Swatch s="hold" /> бронь — на сайте подпись «бронь»
        </span>
        <span>
          <Swatch s="free" /> свободна (без отметки)
        </span>
        <span>Субботы — в рамке. Полный список отметок — ниже.</span>
      </p>
    </section>
  )
}

const navBtn: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: 6,
  border: '1px solid var(--theme-elevation-250)',
  background: 'var(--theme-elevation-50)',
  color: 'var(--theme-text)',
  cursor: 'pointer',
  font: 'inherit',
}

function Swatch({ s }: { s: Status }) {
  return (
    <span
      aria-hidden
      style={{ display: 'inline-block', width: 12, height: 12, borderRadius: 3, verticalAlign: '-1px', background: COLORS[s].bg, border: '1px solid var(--theme-elevation-250)' }}
    />
  )
}
