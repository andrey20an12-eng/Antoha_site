'use server'

import { headers } from 'next/headers'

import { eventTypeOptions } from '@/fields/options'
import { getClient, getSettings } from '@/lib/cms'
import { CONSENT_TEXT } from '@/lib/consent'

export type LeadValues = Partial<Record<'name' | 'contact' | 'eventType' | 'date' | 'guests' | 'message', string>>
/** code: ok — сохранено, invalid — поля с ошибками, error — сбой или частые заявки (текст ошибки из настроек) */
export type LeadState = {
  ok: boolean
  code: 'ok' | 'invalid' | 'error'
  errors?: Record<string, string>
  values?: LeadValues
} | null

// Простая защита от спама: не чаще N заявок за 10 минут с одного IP (N — «Подключения → Антиспам», в памяти процесса)
const hits = new Map<string, number[]>()
function rateLimited(ip: string, max: number) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > max
}

const str = (v: FormDataEntryValue | null, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function submitLead(_prev: LeadState, form: FormData): Promise<LeadState> {
  // Ловушка для ботов: поле скрыто от людей
  if (str(form.get('company'))) return { ok: true, code: 'ok' }

  const h = await headers()
  // IP посетителя: X-Real-IP ставит Caddy (подделать нельзя); иначе — последний адрес в X-Forwarded-For,
  // его дописывает ближайший прокси. Первый адрес в цепочке посетитель может подставить сам и обойти антиспам.
  const ip = (h.get('x-real-ip') || (h.get('x-forwarded-for') || 'local').split(',').pop() || 'local').trim()
  const { captchaOn, getIntegrations, verifyCaptcha } = await import('@/lib/integrations')
  const antispam = (await getIntegrations(await getClient())).antispam
  if (rateLimited(ip, antispam.rateLimit)) {
    return {
      ok: false,
      code: 'error',
      values: { name: str(form.get('name'), 80), contact: str(form.get('contact'), 120) },
    }
  }

  const name = str(form.get('name'), 80)
  const contact = str(form.get('contact'), 120)
  const eventType = str(form.get('eventType'), 30)
  const date = str(form.get('date'), 10)
  const guestsRaw = str(form.get('guests'), 6)
  const message = str(form.get('message'), 2000)
  const consent = form.get('consent') === 'on'

  const values: LeadValues = { name, contact, eventType, date, guests: guestsRaw, message }
  const errors: Record<string, string> = {}
  if (!name) errors.name = 'Как к вам обращаться?'
  if (contact.replace(/\D/g, '').length < 10 && !/^@?[a-zA-Z0-9_]{5,}$/.test(contact)) {
    errors.contact = 'Телефон из 10–11 цифр или ник в Telegram'
  }
  if (!consent) errors.consent = 'Без согласия я не смогу обработать заявку'
  // Яндекс SmartCaptcha — только если включена в «Подключениях»
  if (captchaOn(antispam.captcha) && !(await verifyCaptcha(antispam.captcha.serverKey, str(form.get('smart-token'), 4000), ip))) {
    errors.captcha = 'Подтвердите, что вы не робот'
  }
  if (Object.keys(errors).length) return { ok: false, code: 'invalid', errors, values }

  try {
    const payload = await getClient()
    // В заявку сохраняется тот же текст согласия, что посетитель видел у галочки (152-ФЗ)
    const consentText = (await getSettings()).form?.consentText || CONSENT_TEXT
    await payload.create({
      collection: 'leads',
      overrideAccess: true,
      data: {
        name,
        contact,
        eventType: eventTypeOptions.some((o) => o.value === eventType)
          ? (eventType as (typeof eventTypeOptions)[number]['value'] as never)
          : undefined,
        date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T12:00:00Z`).toISOString() : undefined,
        guests: guestsRaw ? Math.max(0, Math.min(5000, Number(guestsRaw) || 0)) : undefined,
        message,
        page: str(form.get('page'), 300),
        utm: str(form.get('utm'), 300),
        consent: true,
        consentText,
        consentAt: new Date().toISOString(),
      },
    })
    return { ok: true, code: 'ok' }
  } catch (e) {
    console.error('[lead] save failed', e)
    return { ok: false, code: 'error', values }
  }
}

export type DateStatus = 'free' | 'hold' | 'busy' | 'past' | 'invalid' | 'unknown'

/** Отдаёт посетителю только статус даты — без заметок и прочих данных из календаря */
export async function checkDate(isoDay: string): Promise<DateStatus> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDay)) return 'invalid'
  const day = new Date(`${isoDay}T00:00:00Z`)
  const today = new Date()
  today.setUTCHours(0, 0, 0, 0)
  if (day < today) return 'past'
  try {
    const payload = await getClient()
    // Даты в базе хранятся с временем и поясом — сравниваем по календарному дню Челябинска
    const from = new Date(day.getTime() - 24 * 3600 * 1000)
    const to = new Date(day.getTime() + 2 * 24 * 3600 * 1000)
    const res = await payload.find({
      collection: 'dates',
      overrideAccess: true,
      where: { and: [{ date: { greater_than_equal: from.toISOString() } }, { date: { less_than: to.toISOString() } }] },
      limit: 10,
      depth: 0,
      select: { status: true, date: true },
    })
    const match = res.docs.find((d) => chelyabinskDay(d.date) === isoDay)
    return (match?.status as DateStatus) ?? 'free'
  } catch {
    return 'unknown'
  }
}

const chelyabinskDay = (iso: string) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Yekaterinburg', year: 'numeric', month: '2-digit', day: '2-digit' }).format(
    new Date(iso),
  )
