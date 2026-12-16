/**
 * Подсказка «[ЗАПОЛНИТЬ: …]» видна только в предпросмотре из админки.
 * Посетители её не видят: блок без данных просто не показывается.
 */
export function Placeholder({ draft, children, inFrame = false }: { draft: boolean; children: string; inFrame?: boolean }) {
  if (!draft) return null
  return (
    <span className={inFrame ? 'frame__empty' : 'mono mono--muted'} data-placeholder>
      [ЗАПОЛНИТЬ: {children}]
    </span>
  )
}
