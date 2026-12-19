import type { Endpoint, Payload, PayloadRequest } from 'payload'

/**
 * Подключения для заявок. Источник — «Настройки → Подключения» в админке;
 * если там пусто, берутся переменные окружения из .env (как было в каркасе).
 */
export type IntegrationConfig = {
  telegram: { enabled: boolean; token: string; chats: string[]; base: string }
  email: {
    enabled: boolean
    to: string
    host: string
    port: number
    user: string
    pass: string
    from: string
  }
  antispam: { rateLimit: number; captcha: { enabled: boolean; clientKey: string; serverKey: string } }
}

type Raw = Record<string, unknown> & { telegramChats?: { chatId?: string | null }[] | null }

const s = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const env = process.env

export async function getIntegrations(payload: Payload, req?: PayloadRequest): Promise<IntegrationConfig> {
  let raw: Raw = {}
  try {
    raw = (await payload.findGlobal({
      slug: 'integrations',
      depth: 0,
      overrideAccess: true,
      context: { revealSecrets: true },
      req,
    })) as unknown as Raw
  } catch {
    // таблицы ещё нет (до миграции) — работаем на переменных окружения
  }
  const chats = (raw.telegramChats ?? []).map((c) => s(c.chatId)).filter(Boolean)
  const envChats = s(env.TELEGRAM_CHAT_ID).split(',').map((x) => x.trim()).filter(Boolean)
  return {
    telegram: {
      enabled: raw.telegramEnabled !== false,
      token: s(raw.telegramToken) || s(env.TELEGRAM_BOT_TOKEN),
      chats: chats.length ? chats : envChats,
      base: (s(raw.telegramApiBase) || s(env.TELEGRAM_API_BASE) || 'https://api.telegram.org').replace(/\/$/, ''),
    },
    email: {
      enabled: raw.emailEnabled === true || (raw.emailEnabled == null && Boolean(env.SMTP_HOST && env.LEAD_EMAIL_TO)),
      to: s(raw.leadEmailTo) || s(env.LEAD_EMAIL_TO),
      host: s(raw.smtpHost) || s(env.SMTP_HOST),
      port: Number(raw.smtpPort || env.SMTP_PORT || 465),
      user: s(raw.smtpUser) || s(env.SMTP_USER),
      pass: s(raw.smtpPass) || s(env.SMTP_PASS),
      from: s(raw.smtpFrom) || s(env.SMTP_FROM) || s(raw.smtpUser) || s(env.SMTP_USER),
    },
    antispam: {
      rateLimit: Number(raw.rateLimit) || 3,
      captcha: {
        enabled: raw.captchaEnabled === true,
        clientKey: s(raw.captchaClientKey),
        serverKey: s(raw.captchaServerKey),
      },
    },
  }
}

/* ───────── Telegram ───────── */

type TgResult = { chatId: string; ok: boolean; error?: string }

export async function sendTelegram(cfg: IntegrationConfig['telegram'], text: string): Promise<TgResult[]> {
  if (!cfg.token || !cfg.chats.length) return []
  return Promise.all(
    cfg.chats.map(async (chat_id) => {
      try {
        const r = await fetch(`${cfg.base}/bot${cfg.token}/sendMessage`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ chat_id, text, parse_mode: 'HTML', disable_web_page_preview: true }),
          signal: AbortSignal.timeout(8000),
        })
        const j = (await r.json().catch(() => ({}))) as { ok?: boolean; description?: string }
        return { chatId: chat_id, ok: Boolean(j.ok), error: j.ok ? undefined : j.description || `HTTP ${r.status}` }
      } catch (e) {
        return { chatId: chat_id, ok: false, error: networkHint(e) }
      }
    }),
  )
}

/** Сетевую ошибку переводим на человеческий: чаще всего сервер просто не достучался до Telegram */
const networkHint = (e: unknown) => {
  const m = (e as Error)?.message || String(e)
  return /fetch failed|ENOTFOUND|ECONNREFUSED|ETIMEDOUT|timeout|aborted/i.test(m)
    ? 'сервер не достучался до Telegram — проверьте интернет на сервере или укажите прокси в «Адрес Bot API»'
    : m
}

/** Чаты, которые недавно писали боту: чтобы не искать свой ID вручную */
async function recentChats(cfg: IntegrationConfig['telegram']) {
  const r = await fetch(`${cfg.base}/bot${cfg.token}/getUpdates?limit=50`, { signal: AbortSignal.timeout(8000) })
  const j = (await r.json()) as {
    ok: boolean
    description?: string
    result?: { message?: { chat: { id: number; type: string; title?: string; first_name?: string; username?: string } } }[]
  }
  if (!j.ok) throw new Error(j.description || `HTTP ${r.status}`)
  const seen = new Map<number, { id: string; name: string; type: string }>()
  for (const u of j.result ?? []) {
    const c = u.message?.chat
    if (c) seen.set(c.id, { id: String(c.id), name: c.title || c.first_name || c.username || '', type: c.type })
  }
  return [...seen.values()]
}

/* ───────── Почта ───────── */

/**
 * Ошибку nodemailer переводим на человеческий: что случилось и что сделать.
 * Коды: https://nodemailer.com/smtp/#error-codes (ETIMEDOUT, EDNS, ESOCKET, EAUTH, EENVELOPE…)
 */
export function smtpHint(e: unknown, cfg: Pick<IntegrationConfig['email'], 'host' | 'port'>) {
  const err = e as { code?: string; message?: string; responseCode?: number; response?: string }
  const m = err?.message || String(e)
  const where = `${cfg.host}:${cfg.port}`
  const other = cfg.port === 465 ? 587 : 465
  if (/greeting never received/i.test(m))
    return `соединение с ${where} есть, но почтовый сервер молчит — проверьте порт: обычно 465 (TLS) или 587 (STARTTLS).`
  if (err?.code === 'ETIMEDOUT' || /timeout|ETIMEDOUT/i.test(m))
    return `сервер сайта не смог подключиться к ${where} за 10 секунд. Чаще всего исходящий порт ${cfg.port} закрыт хостингом (попросите поддержку открыть исходящие 465 и 587) или фаерволом; попробуйте порт ${other}. Если не помогает — проверьте адрес сервера почты.`
  if (err?.code === 'EDNS' || /ENOTFOUND|EAI_AGAIN/i.test(m))
    return `адрес ${cfg.host} не найден — опечатка в «Сервер SMTP»? Пример: smtp.yandex.ru`
  if (/ECONNREFUSED/i.test(m))
    return `${where} отказал в подключении — на этом порту почта не принимается. Попробуйте порт ${other}.`
  if (/wrong version number|SSL routines|ssl3_get_record|unknown protocol/i.test(m))
    return `порт и шифрование не совпали: на 465 — сразу TLS, на 587 — STARTTLS. Проверьте, что порт ${cfg.port} верный для ${cfg.host}.`
  if (/self[- ]signed|certificate|CERT_/i.test(m)) return `сертификат ${cfg.host} не прошёл проверку: ${m}`
  if (err?.code === 'EAUTH' || err?.responseCode === 535)
    return 'почтовый сервер не принял логин или пароль. У Яндекса и Mail.ru нужен не обычный пароль, а «пароль приложения» (создаётся в настройках безопасности почты); логин — полный адрес.'
  if (err?.code === 'EENVELOPE' || err?.responseCode === 553 || err?.responseCode === 550)
    return `сервер не принял отправителя или получателя: ${(err.response || m).replace(/\.+$/, '')}. Обычно «От кого» должен совпадать с логином.`
  return m
}

export async function sendMail(cfg: IntegrationConfig['email'], subject: string, html: string) {
  if (!cfg.host || !cfg.to || !cfg.user || !cfg.pass) throw new Error('Не заполнены сервер, логин, пароль или адрес получателя')
  const { createTransport } = await import('nodemailer')
  const t = createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.port === 465,
    auth: { user: cfg.user, pass: cfg.pass },
    connectionTimeout: 10000,
  })
  await t.sendMail({ from: cfg.from || cfg.user, to: cfg.to, subject, html })
}

/* ───────── Яндекс SmartCaptcha ───────── */

/** Капча включена, только если отмечено «Включить» и заданы оба ключа */
export const captchaOn = (c: IntegrationConfig['antispam']['captcha']) => c.enabled && Boolean(c.clientKey && c.serverKey)

/**
 * Проверка токена капчи на сервере. Если сервис капчи недоступен, заявку пропускаем:
 * так советует Яндекс — потерять живую заявку хуже, чем пропустить одного бота.
 */
export async function verifyCaptcha(serverKey: string, token: string, ip: string): Promise<boolean> {
  if (!token) return false
  try {
    const r = await fetch('https://smartcaptcha.yandexcloud.net/validate', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: serverKey, token, ip }),
      signal: AbortSignal.timeout(5000),
    })
    if (!r.ok) return true
    const j = (await r.json()) as { status?: string }
    return j.status === 'ok'
  } catch {
    return true
  }
}

/* ───────── Кнопки проверки в админке ───────── */

const isAdminReq = (req: PayloadRequest) => (req.user as { role?: string } | null)?.role === 'admin'
const json = (data: unknown, status = 200) => Response.json(data, { status })

export const integrationEndpoints: Endpoint[] = [
  {
    path: '/check/telegram',
    method: 'post',
    handler: async (req) => {
      if (!isAdminReq(req)) return json({ error: 'Только для администратора' }, 403)
      const cfg = (await getIntegrations(req.payload, req)).telegram
      if (!cfg.token) return json({ ok: false, message: 'Сначала вставьте токен бота и сохраните.' })
      if (!cfg.chats.length) {
        try {
          const chats = await recentChats(cfg)
          return json({
            ok: false,
            chats,
            message: chats.length
              ? 'Токен работает. Скопируйте нужный ID в «Куда отправлять» и сохраните.'
              : 'Токен работает, но боту ещё никто не писал. Напишите ему любое сообщение и нажмите ещё раз.',
          })
        } catch (e) {
          return json({ ok: false, message: `Не получилось: ${networkHint(e)}` })
        }
      }
      const results = await sendTelegram(
        cfg,
        '✅ <b>Проверка связи</b>\nЗаявки с сайта будут приходить сюда.',
      )
      const ok = results.every((r) => r.ok)
      return json({
        ok,
        results,
        message: ok ? 'Тестовое сообщение отправлено — проверьте Telegram.' : 'Не во все чаты удалось отправить.',
      })
    },
  },
  {
    path: '/check/email',
    method: 'post',
    handler: async (req) => {
      if (!isAdminReq(req)) return json({ error: 'Только для администратора' }, 403)
      const cfg = (await getIntegrations(req.payload, req)).email
      try {
        await sendMail(cfg, 'Проверка: заявки с сайта', '<p>Если вы читаете это письмо, заявки с сайта будут дублироваться сюда.</p>')
        return json({ ok: true, message: `Письмо отправлено на ${cfg.to}.` })
      } catch (e) {
        return json({ ok: false, message: `Не отправилось: ${smtpHint(e, cfg)}` })
      }
    },
  },
]
