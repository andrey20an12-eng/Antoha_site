import type { GlobalConfig } from 'payload'

import { isAdmin } from '../access'
import { text } from '../fields/common'
import { secretField } from '../fields/secret'
import { GROUP_SETTINGS } from '../groups'
import { integrationEndpoints } from '../lib/integrations'

const CHECK = '@/components/admin/IntegrationCheck#IntegrationCheck'

/**
 * Подключения: Telegram-бот для заявок, почта, Яндекс SmartCaptcha.
 * Только для администратора: ни редактор, ни сайт эти данные не видят.
 * Пустые поля — подключение выключено, заявки всё равно сохраняются в «Заявках».
 */
export const Integrations: GlobalConfig = {
  slug: 'integrations',
  label: 'Подключения',
  admin: {
    group: GROUP_SETTINGS,
    description: 'Куда приходят заявки и защита формы от спама. Ключи хранятся зашифрованными.',
    hidden: ({ user }) => (user as { role?: string } | null)?.role !== 'admin',
  },
  access: { read: isAdmin, update: isAdmin },
  endpoints: integrationEndpoints,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Telegram-бот',
          description:
            'Каждая заявка с сайта сразу приходит Антону в Telegram. 1) В Telegram откройте @BotFather → /newbot → скопируйте токен сюда. ' +
            '2) Напишите своему боту любое сообщение. 3) Сохраните и нажмите «Найти чаты» — подставьте ID. 4) «Отправить тест».',
          fields: [
            { name: 'telegramEnabled', label: 'Отправлять заявки в Telegram', type: 'checkbox', defaultValue: true },
            secretField('telegramToken', 'Токен бота', 'Вида 1234567890:AAE… — выдаёт @BotFather. После сохранения виден только конец.'),
            {
              name: 'telegramChats',
              label: 'Куда отправлять',
              labels: { singular: 'чат', plural: 'чаты' },
              type: 'array',
              maxRows: 5,
              admin: {
                description: 'ID чата: личный (число) или группы (начинается с -100). Можно несколько.',
                initCollapsed: false,
                components: { RowLabel: '@/components/admin/RowLabel#RowLabel' },
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'chatId',
                      label: 'ID чата',
                      type: 'text',
                      required: true,
                      admin: { width: '50%', placeholder: '123456789' },
                      validate: (v: unknown) =>
                        (typeof v === 'string' && /^-?\d{5,20}$/.test(v.trim())) || 'Только цифры, у групп — с минусом',
                    },
                    text('name', { label: 'Кто это', max: 40, example: 'Антон', width: '50%' }),
                  ],
                },
              ],
            },
            {
              name: 'telegramApiBase',
              label: 'Адрес Bot API',
              type: 'text',
              defaultValue: 'https://api.telegram.org',
              admin: {
                description: 'Менять, только если с сервера не открывается api.telegram.org: адрес своего прокси для Bot API.',
              },
            },
            { name: 'telegramCheck', type: 'ui', admin: { components: { Field: CHECK }, custom: { kind: 'telegram' } } },
          ],
        },
        {
          label: 'Почта',
          description: 'Дубль заявок на e-mail — на случай, если Telegram недоступен. Подойдёт почта Яндекса или Mail.ru с паролем приложения.',
          fields: [
            { name: 'emailEnabled', label: 'Дублировать заявки на почту', type: 'checkbox', defaultValue: false },
            { name: 'leadEmailTo', label: 'Куда присылать заявки', type: 'email' },
            {
              type: 'row',
              fields: [
                {
                  name: 'smtpHost',
                  label: 'SMTP-сервер',
                  type: 'text',
                  admin: { width: '50%', placeholder: 'smtp.yandex.ru' },
                },
                {
                  name: 'smtpPort',
                  label: 'Порт',
                  type: 'number',
                  defaultValue: 465,
                  admin: { width: '25%', description: '465 — SSL, 587 — STARTTLS' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'smtpUser', label: 'Логин', type: 'text', admin: { width: '50%', placeholder: 'site@yandex.ru' } },
                { name: 'smtpFrom', label: 'Адрес отправителя', type: 'email', admin: { width: '50%', description: 'Пусто — как логин.' } },
              ],
            },
            secretField('smtpPass', 'Пароль приложения', 'Не основной пароль от почты, а «пароль приложения» из настроек безопасности ящика.'),
            { name: 'emailCheck', type: 'ui', admin: { components: { Field: CHECK }, custom: { kind: 'email' } } },
          ],
        },
        {
          label: 'Антиспам',
          description: 'Скрытое поле-ловушка и ограничение частоты работают всегда. Яндекс SmartCaptcha — если начнёт приходить спам.',
          fields: [
            {
              name: 'rateLimit',
              label: 'Не больше заявок с одного адреса за 10 минут',
              type: 'number',
              defaultValue: 3,
              min: 1,
              max: 50,
            },
            { name: 'captchaEnabled', label: 'Включить Яндекс SmartCaptcha', type: 'checkbox', defaultValue: false },
            {
              name: 'captchaClientKey',
              label: 'Ключ клиента SmartCaptcha',
              type: 'text',
              admin: { description: 'Yandex Cloud → SmartCaptcha → капча → «Ключ клиента» (ysc1_…).' },
            },
            secretField('captchaServerKey', 'Ключ сервера SmartCaptcha', 'Там же, «Ключ сервера» (ysc2_…). Хранится зашифрованным.'),
          ],
        },
      ],
    },
  ],
}
