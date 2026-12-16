/** Названия блоков. Общие для конфига и для подписей строк в админке (клиентский код). */
export const blockTitles = {
  heroVideo: 'Первый экран с видео',
  formatsList: 'Список форматов',
  statement: 'Фраза крупно',
  clientsMarquee: 'Бегущая строка клиентов',
  showreel: 'Шоурил и отзыв',
  process: 'Как я работаю',
  dateCheck: 'Проверка даты + заявка',
  eventStrip: 'Ближайшее событие',
  gallery: 'Галерея',
  hero: 'Первый экран с фото',
  pains: 'Страхи клиента',
  content: 'Текст',
  video: 'Видео',
  reviews: 'Отзывы',
  packages: 'Пакеты и цены',
  faq: 'Вопросы и ответы',
  cta: 'Призыв к действию',
} as const

export type BlockSlug = keyof typeof blockTitles
