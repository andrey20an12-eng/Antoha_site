export const eventTypeOptions = [
  { label: 'Свадьба', value: 'wedding' },
  { label: 'Корпоратив', value: 'corporate' },
  { label: 'Юбилей / день рождения', value: 'birthday' },
  { label: 'Выпускной', value: 'graduation' },
  { label: 'Гендер-пати', value: 'gender' },
  { label: 'Детский праздник (от 8 лет)', value: 'kids' },
  { label: 'Игры (мафия, квиз, бункер…)', value: 'games' },
  { label: 'Другое', value: 'other' },
]

export const eventTypeLabel = (value?: string | null) =>
  eventTypeOptions.find((o) => o.value === value)?.label ?? value ?? ''
