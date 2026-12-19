import type { Condition } from 'payload'

/**
 * «Простой режим» админки. Включён по умолчанию (поле simpleMode у пользователя): технические поля и вкладки
 * (якорь блока, SEO, аналитика, адреса сайта) скрыты, но работают как раньше и не стираются при сохранении.
 * Выключается переключателем в шапке админки или в профиле.
 */
export const isSimple = (user: unknown) => (user as { simpleMode?: boolean | null } | null | undefined)?.simpleMode !== false

/** Условие для поля или вкладки: показывать только в полном режиме */
export const fullModeOnly: Condition = (_data, _sibling, { user }) => !isSimple(user)
