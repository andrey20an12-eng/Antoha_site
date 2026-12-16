import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

type Common = { label: string; error?: string | null; id: string }

const Wrap = ({ label, error, id, children }: Common & { children: ReactNode }) => (
  <div className="field">
    <label className="mono field__label" htmlFor={id}>
      {label}
    </label>
    {children}
    {error && (
      <span className="field__error" id={`${id}-err`} role="alert">
        {error}
      </span>
    )}
  </div>
)

const aria = (id: string, error?: string | null) =>
  error ? { 'aria-invalid': true as const, 'aria-describedby': `${id}-err` } : {}

/** Поле с нижней линией */
export const TextField = ({ label, error, id, ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) => (
  <Wrap label={label} error={error} id={id}>
    <input id={id} className="field__input" {...aria(id, error)} {...rest} />
  </Wrap>
)

export const SelectField = ({
  label,
  error,
  id,
  options,
  ...rest
}: Common & SelectHTMLAttributes<HTMLSelectElement> & { options: { label: string; value: string }[] }) => (
  <Wrap label={label} error={error} id={id}>
    <select id={id} className="field__input" {...aria(id, error)} {...rest}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </Wrap>
)

export const TextArea = ({ label, error, id, ...rest }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <Wrap label={label} error={error} id={id}>
    <textarea id={id} className="field__input" {...aria(id, error)} {...rest} />
  </Wrap>
)

/** Галочка согласия: текст и ссылка на политику — из «Настройки сайта → Форма заявки» */
export const ConsentCheck = ({
  name = 'consent',
  text,
  linkText,
  href = '/privacy',
  error,
}: {
  name?: string
  text: string
  linkText?: string | null
  href?: string
  error?: string | null
}) => {
  // Ссылку вставляем в текст согласия: «…по политике конфиденциальности.» → «по <a>политике…</a>.»
  const i = linkText ? text.indexOf(linkText) : -1
  return (
    <div>
      <label className="check">
        <input type="checkbox" name={name} required aria-invalid={error ? true : undefined} />
        <span>
          {i >= 0 ? (
            <>
              {text.slice(0, i)}
              <a href={href} target="_blank" rel="noopener">
                {linkText}
              </a>
              {text.slice(i + (linkText?.length ?? 0))}
            </>
          ) : (
            <>
              {text}{' '}
              {linkText && (
                <a href={href} target="_blank" rel="noopener">
                  {linkText}
                </a>
              )}
            </>
          )}
        </span>
      </label>
      {error && (
        <span className="field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
