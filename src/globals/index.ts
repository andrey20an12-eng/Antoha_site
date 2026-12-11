import type { GlobalConfig } from 'payload'

import { anyone, loggedIn } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Контакты и реквизиты',
  admin: { group: 'Настройки' },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Контакты',
          fields: [
            { name: 'phone', label: 'Телефон', type: 'text', admin: { description: 'Формат: +7 900 000-00-00' } },
            { name: 'telegram', label: 'Telegram для связи (без @)', type: 'text', defaultValue: 'antoniosvoboda' },
            { name: 'telegramChannel', label: 'Telegram-канал (без @)', type: 'text', defaultValue: 'leshkoA' },
            { name: 'vk', label: 'Ссылка на VK', type: 'text' },
            { name: 'max', label: 'Ссылка на MAX или WhatsApp', type: 'text' },
            { name: 'email', label: 'E-mail', type: 'email' },
            {
              name: 'workArea',
              label: 'Зона работы',
              type: 'text',
              defaultValue: 'Челябинск и Челябинская область, выезды за город',
            },
          ],
        },
        {
          label: 'Реквизиты',
          description: 'Для доверия Яндекса и HR-отделов. Без реквизитов блок не показывается.',
          fields: [
            { name: 'legalName', label: 'ИП / самозанятый (как в документах)', type: 'text' },
            { name: 'inn', label: 'ИНН', type: 'text' },
            { name: 'ogrnip', label: 'ОГРНИП', type: 'text' },
            { name: 'payments', label: 'Способы оплаты', type: 'text' },
          ],
        },
        {
          label: 'Срочность',
          fields: [
            { name: 'urgencyEnabled', label: 'Показывать плашку', type: 'checkbox' },
            {
              name: 'urgencyText',
              label: 'Текст плашки',
              type: 'text',
              admin: { description: 'Только честно. Например: «На декабрь осталось 3 свободные пятницы»' },
            },
          ],
        },
        {
          label: 'Аналитика',
          fields: [
            { name: 'metrikaId', label: 'Номер счётчика Яндекс Метрики', type: 'text' },
            { name: 'yandexVerification', label: 'Код подтверждения Яндекс Вебмастера', type: 'text' },
          ],
        },
        {
          label: 'Политика ПДн',
          fields: [
            {
              name: 'privacyPolicy',
              label: 'Политика обработки персональных данных',
              type: 'richText',
            },
          ],
        },
      ],
    },
  ],
}

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Главная страница',
  admin: { group: 'Сайт' },
  access: { read: anyone, update: loggedIn },
  versions: { drafts: false, max: 30 },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Первый экран',
          fields: [
            { name: 'heroEyebrow', label: 'Надзаголовок', type: 'text' },
            { name: 'heroTitle', label: 'Заголовок (H1)', type: 'text' },
            { name: 'heroSubtitle', label: 'Подзаголовок', type: 'textarea' },
            {
              name: 'heroVideo',
              label: 'Фоновое видео (mp4/webm до 3 МБ, 6–12 секунд без звука)',
              type: 'upload',
              relationTo: 'media',
            },
            { name: 'heroPoster', label: 'Картинка, пока видео грузится', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Таймлайн вечера',
          description: 'Главная сцена: вечер по часам. Что видят гости — и что в это время делает ведущий.',
          fields: [
            {
              name: 'timeline',
              label: 'Моменты вечера',
              type: 'array',
              fields: [
                { name: 'time', label: 'Время', type: 'text', required: true },
                { name: 'title', label: 'Момент', type: 'text', required: true },
                { name: 'guests', label: 'Что видят гости', type: 'textarea' },
                { name: 'host', label: 'Что делаю я', type: 'textarea' },
              ],
            },
          ],
        },
        {
          label: 'Как работаем',
          fields: [
            {
              name: 'process',
              label: 'Шаги',
              type: 'array',
              fields: [
                { name: 'title', label: 'Шаг', type: 'text', required: true },
                { name: 'text', label: 'Описание', type: 'textarea' },
              ],
            },
          ],
        },
        {
          label: 'Кодовые слова',
          description: 'Пасхалки: посетитель набирает слово на клавиатуре или кликает по нему в тексте.',
          fields: [
            {
              name: 'codeWords',
              label: 'Слова',
              type: 'array',
              fields: [
                { name: 'word', label: 'Слово (заглавными)', type: 'text', required: true },
                { name: 'message', label: 'Что ответит сайт', type: 'textarea', required: true },
                { name: 'linkLabel', label: 'Текст кнопки бонуса', type: 'text' },
                { name: 'linkUrl', label: 'Ссылка бонуса (например, чек-лист)', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
