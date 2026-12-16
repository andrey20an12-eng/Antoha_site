import type { UIFieldServerProps } from 'payload'

/** Пояснение внутри формы админки. Текст задаётся в конфиге поля: admin.custom.text */
export function Note(props: UIFieldServerProps) {
  const text = (props.field?.admin?.custom as { text?: string } | undefined)?.text
  if (!text) return null
  return (
    <p style={{ margin: '0 0 var(--base)', color: 'var(--theme-elevation-500)', fontSize: 13, lineHeight: 1.6, whiteSpace: 'pre-line' }}>
      {text}
    </p>
  )
}
