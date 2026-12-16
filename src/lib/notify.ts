import type { Payload } from 'payload'

import { eventTypeLabel } from '../fields/options'
import { getIntegrations, sendMail, sendTelegram } from './integrations'

type LeadDoc = {
  id: number | string
  name?: string
  contact?: string
  eventType?: string | null
  date?: string | null
  guests?: number | null
  message?: string | null
  page?: string | null
  utm?: string | null
}

const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const fmtDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'

const lines = (lead: LeadDoc) => [
  ['Имя', lead.name],
  ['Контакт', lead.contact],
  ['Событие', eventTypeLabel(lead.eventType)],
  ['Дата', fmtDate(lead.date)],
  ['Гостей', lead.guests ?? '—'],
  ['Комментарий', lead.message || '—'],
  ['Страница', lead.page || '—'],
  ['Источник', lead.utm || '—'],
]

const telegramText = (lead: LeadDoc) => {
  const admin = (process.env.SITE_URL || '').replace(/\/$/, '')
  return (
    `🎤 <b>Новая заявка с сайта</b>\n\n` +
    lines(lead)
      .map(([k, v]) => `<b>${esc(k)}:</b> ${esc(v)}`)
      .join('\n') +
    (admin ? `\n\n<a href="${admin}/admin/collections/leads/${lead.id}">Открыть в админке</a>` : '')
  )
}

const emailHtml = (lead: LeadDoc) =>
  `<h2>Новая заявка</h2><table>${lines(lead)
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`)
    .join('')}</table>`

/**
 * Заявка всегда сохраняется в админке. Сверху — уведомления в Telegram и на почту
 * (данные — «Настройки → Подключения», иначе .env). Итог доставки пишется в заявку.
 */
export async function notifyNewLead(lead: LeadDoc, payload: Payload) {
  const cfg = await getIntegrations(payload)
  const status: string[] = []

  if (cfg.telegram.enabled && cfg.telegram.token && cfg.telegram.chats.length) {
    const res = await sendTelegram(cfg.telegram, telegramText(lead))
    const ok = res.filter((r) => r.ok).length
    status.push(ok ? `Telegram ✓ (${ok}/${res.length})` : `Telegram ✗ ${res.map((r) => r.error).join('; ')}`)
  } else {
    status.push('Telegram не подключён')
  }

  if (cfg.email.enabled) {
    try {
      await sendMail(cfg.email, `Заявка с сайта: ${lead.name} — ${eventTypeLabel(lead.eventType) || 'событие'}`, emailHtml(lead))
      status.push('почта ✓')
    } catch (e) {
      status.push(`почта ✗ ${(e as Error).message}`)
    }
  }

  const delivery = status.join(' · ')
  if (!/✓/.test(delivery)) payload.logger.warn(`[lead] #${lead.id}: уведомление не доставлено (${delivery}), заявка есть в админке`)
  await payload
    .update({ collection: 'leads', id: lead.id, data: { delivery }, overrideAccess: true, context: { skipNotify: true } })
    .catch((e) => payload.logger.error(e))
}
