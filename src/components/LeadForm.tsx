'use client'

import { useRouter } from 'next/navigation'
import { useActionState, useEffect, useId, useSyncExternalStore, type ReactNode } from 'react'

import { submitLead, type LeadState } from '@/app/(frontend)/actions'
import { eventTypeOptions } from '@/fields/options'
import { CONSENT_TEXT } from '@/lib/consent'
import type { Setting } from '@/payload-types'

import { goal } from './Metrika'
import { SmartCaptcha } from './SmartCaptcha'
import { ConsentCheck, SelectField, TextArea, TextField } from './ui/Field'
import { ArrowRight } from './ui/Icons'

export type FormConfig = NonNullable<Setting['form']>

type Props = {
  config: FormConfig | null | undefined
  /** выбранная дата из чипов: «ГГГГ-ММ-ДД» */
  day?: string
  defaultType?: string | null
  /** «или Telegram» рядом с кнопкой */
  aside?: ReactNode
  thankYouHref?: string | null
  privacyHref?: string
  /** ключ клиента Яндекс SmartCaptcha; пусто — капчи нет */
  captchaKey?: string | null
}

// Страница и источник визита читаются в браузере без эффектов и лишних перерисовок
const subscribe = () => () => {}
const SOURCE_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'yclid']

/**
 * Источник — по первому заходу: метки из адреса (UTM и yclid Яндекс Директа) и сайт, откуда пришли.
 * Запоминаем на время визита, чтобы метки не терялись, если человек сначала походил по страницам.
 */
const readSource = () => {
  try {
    const saved = sessionStorage.getItem('lead-source')
    if (saved !== null) return saved
    const p = new URLSearchParams(location.search)
    const parts = SOURCE_KEYS.filter((k) => p.get(k)).map((k) => `${k}=${p.get(k)}`)
    const ref = document.referrer ? new URL(document.referrer).hostname : ''
    if (ref && ref !== location.hostname) parts.push(`ref=${ref}`)
    const value = parts.join('&')
    sessionStorage.setItem('lead-source', value)
    return value
  } catch {
    return ''
  }
}
const readMeta = () => `${location.pathname}|${readSource()}`

/** Форма заявки v4. Подписи, согласие и сообщения — из «Настройки сайта → Форма заявки». */
export function LeadForm({ config, day, defaultType, aside, thankYouHref, privacyHref = '/privacy', captchaKey }: Props) {
  const c = config ?? ({} as FormConfig)
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, null)
  const router = useRouter()
  const id = useId()
  const meta = useSyncExternalStore(subscribe, readMeta, () => '|')
  const [page, utm] = meta.split('|')

  useEffect(() => {
    if (!state) return
    if (!state.ok) {
      goal('lead_error', { code: state.code })
      return
    }
    goal('lead', { page })
    if (thankYouHref) router.push(thankYouHref)
  }, [state, thankYouHref, router, page])

  if (state?.ok && !thankYouHref) {
    return (
      <div className="form" role="status">
        {c.successTitle && <p className="t-step">{c.successTitle}</p>}
        {c.successText && <p className="t-lead">{c.successText}</p>}
      </div>
    )
  }

  const err = state?.errors ?? {}
  const v = state?.values ?? {}
  const types = c.eventTypes?.length ? c.eventTypes : eventTypeOptions.filter((o) => o.value !== 'other')
  const show = (k: 'eventType' | 'date' | 'guests' | 'message') => c[`${k}Show`] !== false && c[`${k}Show`] != null
  const showType = c.eventTypeShow !== false

  return (
    <form
      className="form ym-disable-keys"
      action={action}
      noValidate
      key={JSON.stringify(v)}
      // Цель «начали заполнять» — один раз на форму; ym-disable-keys: Вебвизор не записывает ввод (152-ФЗ)
      onFocusCapture={(e) => {
        const f = e.currentTarget
        if (f.dataset.started) return
        f.dataset.started = '1'
        goal('form_start', { page })
      }}
    >
      <div className="form__row">
        <TextField
          id={`${id}-name`}
          name="name"
          label={c.nameLabel || 'Имя'}
          autoComplete="name"
          required
          defaultValue={v.name}
          error={err.name}
        />
        <TextField
          id={`${id}-contact`}
          name="contact"
          label={c.contactLabel || 'Телефон или Telegram'}
          autoComplete="tel"
          required
          defaultValue={v.contact}
          error={err.contact}
        />
      </div>
      {showType && (
        <SelectField
          id={`${id}-type`}
          name="eventType"
          label={c.eventTypeLabel || 'Что празднуем'}
          defaultValue={v.eventType || defaultType || types[0]?.value}
          options={types.map((t) => ({ label: t.label, value: t.value }))}
        />
      )}
      {show('date') ? (
        <TextField
          key={day}
          id={`${id}-date`}
          name="date"
          type="date"
          label={c.dateLabel || 'Дата'}
          defaultValue={v.date || day}
        />
      ) : (
        day && <input type="hidden" name="date" value={day} />
      )}
      {show('guests') && (
        <TextField
          id={`${id}-guests`}
          name="guests"
          type="number"
          inputMode="numeric"
          min={1}
          max={5000}
          label={c.guestsLabel || 'Сколько гостей'}
          defaultValue={v.guests}
        />
      )}
      {show('message') && (
        <TextArea id={`${id}-msg`} name="message" label={c.messageLabel || 'Комментарий'} defaultValue={v.message} />
      )}

      <input type="hidden" name="page" value={page} />
      <input type="hidden" name="utm" value={utm} />
      <label className="honeypot" aria-hidden="true">
        Компания
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      {captchaKey && <SmartCaptcha sitekey={captchaKey} error={err.captcha} />}

      <ConsentCheck
        text={c.consentText || CONSENT_TEXT}
        linkText={c.consentLinkText}
        href={privacyHref}
        error={err.consent}
      />

      <div className="form__actions">
        <button className="btn btn--accent btn--lg" type="submit" disabled={pending}>
          {pending ? c.sendingText || '…' : c.submitText || 'Отправить заявку'}
          {!pending && <ArrowRight />}
        </button>
        {aside}
      </div>
      {state?.code === 'error' && c.errorText && (
        <p className="field__error" role="alert">
          {c.errorText}
        </p>
      )}
    </form>
  )
}
