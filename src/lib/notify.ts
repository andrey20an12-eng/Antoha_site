import type { Payload } from 'payload'

import { eventTypeLabel } from '../fields/options'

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
  ['UTM', lead.utm || '—'],
]

/** Telegram. TELEGRAM_API_BASE можно поменять на свой прокси, если api.telegram.org недоступен с сервера. */
async function sendTelegram(lead: LeadDoc) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatIds = (process.env.TELEGRAM_CHAT_ID || '').split(',').map((s) => s.trim()).filter(Boolean)
  if (!token || chatIds.length === 0) return false
  const base = (process.env.TELEGRAM_API_BASE || 'https://api.telegram.org').replace(/\/$/, '')
  const admin = (process.env.SITE_URL || '').replace(/\/$/, '')
  const text =
    `🎤 <b>Новая заявка с сайта</b>\n\n` +
    lines(lead)
      .map(([k, v]) => `<b>${esc(k)}:</b> ${esc(v)}`)
      .join('\n') +
    (admin ? `\n\n<a href="${admin}/admin/collections/leads/${lead.id}">Открыть в админке</a>` : '')

  const results = await Promise.all(
    chatIds.map((chat_id) =>
      fetch(`${base}/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ chat_id, text, parse_mode: 'HTML', disable_web_page_preview: true }),
        signal: AbortSignal.timeout(8000),
      }).then((r) => r.ok),
    ),
  )
  return results.some(Boolean)
}

async function sendEmail(lead: LeadDoc, payload: Payload) {
  const to = process.env.LEAD_EMAIL_TO
  if (!to || !process.env.SMTP_HOST) return false
  await payload.sendEmail({
    to,
    subject: `Заявка с сайта: ${lead.name} — ${eventTypeLabel(lead.eventType) || 'событие'}`,
    html: `<h2>Новая заявка</h2><table>${lines(lead)
      .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`)
      .join('')}</table>`,
  })
  return true
}

/**
 * Заявка всегда сохраняется в админке. Сверху — уведомления в Telegram и на почту:
 * если один канал недоступен, заявка не теряется.
 */
export async function notifyNewLead(lead: LeadDoc, payload: Payload) {
  const [tg, mail] = await Promise.allSettled([sendTelegram(lead), sendEmail(lead, payload)])
  if (tg.status === 'rejected') payload.logger.error({ err: tg.reason }, '[lead] telegram failed')
  if (mail.status === 'rejected') payload.logger.error({ err: mail.reason }, '[lead] email failed')
  const delivered = (tg.status === 'fulfilled' && tg.value) || (mail.status === 'fulfilled' && mail.value)
  if (!delivered) payload.logger.warn(`[lead] #${lead.id}: уведомление не доставлено, заявка есть в админке`)
}
