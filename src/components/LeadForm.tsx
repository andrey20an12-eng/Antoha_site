'use client'

import Link from 'next/link'
import { useActionState, useEffect, useState, useTransition } from 'react'

import { checkDate, submitLead, type DateStatus, type LeadState } from '@/app/(frontend)/actions'
import { eventTypeOptions } from '@/fields/options'
import { CONSENT_TEXT } from '@/lib/consent'

import { goal } from './Metrika'

const dateText: Record<DateStatus, string> = {
  free: 'Дата свободна. Оставьте заявку — придержу её за вами.',
  hold: 'На эту дату есть предварительная бронь. Напишите — вдруг она освободится.',
  busy: 'Эта дата уже занята. Давайте подберём соседнюю или подскажу коллегу.',
  past: 'Эта дата уже прошла.',
  invalid: '',
  unknown: 'Не удалось проверить дату — уточню лично.',
}

export function LeadForm({ defaultType, compact = false }: { defaultType?: string; compact?: boolean }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, null)
  const [status, setStatus] = useState<DateStatus | null>(null)
  const [checking, startCheck] = useTransition()
  const [meta, setMeta] = useState({ page: '', utm: '' })

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
      .filter((k) => params.get(k))
      .map((k) => `${k}=${params.get(k)}`)
      .join('&')
    // eslint-disable-next-line react-hooks/set-state-in-effect -- форма переписывается на этапе 4
    setMeta({ page: location.pathname, utm })
  }, [])

  useEffect(() => {
    if (state?.ok) goal('lead')
  }, [state])

  if (state?.ok) {
    return (
      <div className="form" role="status">
        <p className="form-success">{state.message}</p>
      </div>
    )
  }

  const err = state?.errors ?? {}
  const v = state?.values ?? {}
  const today = new Date().toISOString().slice(0, 10)

  return (
    <form className="form" action={action} noValidate key={JSON.stringify(v)}>
      <div className="field">
        <label htmlFor="lf-name">Имя</label>
        <input id="lf-name" name="name" autoComplete="given-name" required aria-invalid={!!err.name} defaultValue={v.name} />
        {err.name && <span className="field-error">{err.name}</span>}
      </div>
      <div className="field">
        <label htmlFor="lf-contact">Телефон или Telegram</label>
        <input
          id="lf-contact"
          name="contact"
          autoComplete="tel"
          inputMode="text"
          required
          placeholder="+7… или @ник"
          aria-invalid={!!err.contact}
          defaultValue={v.contact}
        />
        {err.contact && <span className="field-error">{err.contact}</span>}
      </div>
      <div className="field">
        <label htmlFor="lf-date">Дата праздника</label>
        <input
          id="lf-date"
          name="date"
          type="date"
          min={today}
          defaultValue={v.date}
          onChange={(e) => {
            const v = e.currentTarget.value
            if (!v) return setStatus(null)
            startCheck(async () => {
              const s = await checkDate(v)
              setStatus(s)
              goal('date_check', { status: s })
            })
          }}
        />
        <span className="date-status" aria-live="polite">
          {checking ? 'Проверяю…' : status ? dateText[status] : ''}
        </span>
      </div>
      <div className="field">
        <label htmlFor="lf-type">Что празднуем</label>
        <select id="lf-type" name="eventType" defaultValue={v.eventType || defaultType || ''}>
          <option value="">Выберите</option>
          {eventTypeOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      {!compact && (
        <>
          <div className="field">
            <label htmlFor="lf-guests">Сколько гостей</label>
            <input id="lf-guests" name="guests" type="number" min={1} max={5000} inputMode="numeric" defaultValue={v.guests} />
          </div>
          <div className="field field-wide">
            <label htmlFor="lf-message">Что важно знать (по желанию)</label>
            <textarea id="lf-message" name="message" defaultValue={v.message} />
          </div>
        </>
      )}

      <input type="hidden" name="page" value={meta.page} />
      <input type="hidden" name="utm" value={meta.utm} />
      <label className="honeypot" aria-hidden="true">
        Компания
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="consent">
        <input type="checkbox" name="consent" required aria-invalid={!!err.consent} />
        <span>
          {CONSENT_TEXT.replace(' в соответствии с политикой конфиденциальности.', ' в соответствии с ')}
          <Link href="/privacy">политикой конфиденциальности</Link>.
          {err.consent && (
            <>
              <br />
              <span className="field-error">{err.consent}</span>
            </>
          )}
        </span>
      </label>

      <div className="form-footer">
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? 'Отправляю…' : 'Отправить заявку'}
        </button>
        {state && !state.ok && (
          <span className="form-message" role="alert">
            {state.message}
          </span>
        )}
      </div>
    </form>
  )
}
