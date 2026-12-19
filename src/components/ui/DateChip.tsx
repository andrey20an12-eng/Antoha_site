export type DateState = 'free' | 'hold' | 'busy'

type Props = {
  day: string
  stateLabel: string
  state: DateState
  selected?: boolean
  /** Невидимое уточнение для экранного диктора: «суббота, 26 декабря» */
  hint?: string
  onClick?: () => void
}

/** Чип даты: «27 дек · свободно». Состояние — в data-state, выбор — в aria-pressed. */
/**
 * Доступное имя начинается с видимого текста («26 дек. Свободна»), уточнение — невидимым хвостом:
 * голосовое управление «нажми 26 дек» работает (WCAG 2.5.3 «Подпись в имени»).
 */
export function DateChip({ day, stateLabel, state, selected, hint, onClick }: Props) {
  return (
    <button
      type="button"
      className="chip"
      data-state={state}
      aria-pressed={selected ?? false}
      onClick={onClick}
    >
      <span className="chip__day">{day}</span>
      <span className="mono chip__state">{stateLabel}</span>
      {hint && <span className="visually-hidden">, {hint}</span>}
    </button>
  )
}
