/** Даты по времени Челябинска (UTC+5). Сайт и календарь занятости считают день по местному календарю. */
export const TZ = 'Asia/Yekaterinburg'

const MS = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек']
const MG = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
const MN = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь']

/** «2026-12-19» — календарный день в Челябинске */
export const dayKey = (d: Date | string) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(d))

const parts = (key: string) => {
  const [y, m, d] = key.split('-').map(Number)
  return { y, m: m - 1, d }
}

export const dayShort = (key: string) => {
  const { m, d } = parts(key)
  return `${d} ${MS[m]}`
}
export const dayFull = (key: string) => {
  const { m, d } = parts(key)
  return `${d} ${MG[m]}`
}
export const monthYear = (iso: string) => {
  const { y, m } = parts(dayKey(iso))
  return `${MN[m]} ${y}`
}

/** «5 декабря, 19:00» */
export const dateTime = (iso: string) =>
  new Date(iso).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: TZ })

export const dateLong = (iso: string) =>
  new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ })

/**
 * Ближайшие n дней недели (6 — суббота) начиная с завтрашнего, по местному календарю.
 * Возвращает ключи дней «ГГГГ-ММ-ДД».
 */
export const nextWeekdays = (weekday: number, n: number, now = new Date()): string[] => {
  const today = parts(dayKey(now))
  const base = new Date(Date.UTC(today.y, today.m, today.d))
  const add = (weekday - base.getUTCDay() + 7) % 7 || 7
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(base)
    d.setUTCDate(base.getUTCDate() + add + i * 7)
    return d.toISOString().slice(0, 10)
  })
}
