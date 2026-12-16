export type DateState = 'free' | 'hold' | 'busy'

type Props = {
  day: string
  stateLabel: string
  state: DateState
  selected?: boolean
  ariaLabel: string
  onClick?: () => void
}

/** Чип даты: «27 дек · свободно». Состояние — в data-state, выбор — в aria-pressed. */
export function DateChip({ day, stateLabel, state, selected, ariaLabel, onClick }: Props) {
  return (
    <button
      type="button"
      className="chip"
      data-state={state}
      aria-pressed={selected ?? false}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className="chip__day">{day}</span>
      <span className="mono chip__state">{stateLabel}</span>
    </button>
  )
}
