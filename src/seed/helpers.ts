/** Общие заготовки для seed: ссылки, шаги работы, блок проверки даты */

export const anchor = (label: string, a: string) => ({ label, type: 'anchor' as const, anchor: a })
export const contact = (label: string, c: 'telegram' | 'channel' | 'phone' | 'vk' | 'max' | 'email') => ({
  label,
  type: 'contact' as const,
  contact: c,
})
export const route = (label: string, r: '/' | '/afisha' | '/blog' | '/privacy') => ({ label, type: 'route' as const, route: r })

export const steps = [
  { title: 'Заявка', text: 'Отвечу, свободен ли я', textMobile: 'свободен ли я' },
  { title: 'Встреча', text: 'Узнаю вас и гостей', textMobile: 'узнаю вас' },
  { title: 'Сценарий', text: 'Под вас, не шаблон', textMobile: 'не шаблон' },
  { title: 'Договор', text: 'Предоплата — дата ваша', textMobile: 'дата ваша' },
  { title: 'Праздник', text: 'Накладки — на мне', textMobile: 'накладки — на мне' },
]

export const dateCheck = (weekday: '5' | '6', label: string, num = '06') => ({
  blockType: 'dateCheck' as const,
  anchor: 'date',
  label: `(${num}) Заявка`,
  heading: 'Свободна ли\nваша дата?',
  datesLabel: label,
  weekday,
  count: 6,
  freeLabel: 'свободно',
  holdLabel: 'бронь',
  busyLabel: 'занято',
  hintText: 'Нажмите на дату — или укажите любую в заявке.',
  freeText: '{date} свободно. Оставьте контакт — придержу дату за вами.',
  holdText: 'На {date} уже есть предварительная бронь. Оставьте контакт — сообщу, если освободится.',
  busyText: '{date} уже занято. Посмотрите соседние даты.',
  showForm: true,
  altLink: contact('или Telegram', 'telegram'),
})

