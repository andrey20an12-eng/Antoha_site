import type { Access, FieldAccess, Where } from 'payload'

type Role = 'admin' | 'editor'
type WithRole = { role?: Role | null } | null | undefined

export const anyone: Access = () => true
export const loggedIn: Access = ({ req }) => Boolean(req.user)
export const isAdmin: Access = ({ req }) => (req.user as WithRole)?.role === 'admin'
export const isAdminField: FieldAccess = ({ req }) => (req.user as WithRole)?.role === 'admin'

/** Опубликованное видят все, черновики — только вошедшие в админку */
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}

/** Отзывы: посетители видят только реальные и разрешённые к показу */
export const verifiedReviewsOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  const where: Where = { and: [{ verified: { equals: true } }, { published: { equals: true } }] }
  return where
}

/** Клиенты: посетители видят только тех, кто разрешил упоминание */
export const publicClientsOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  return { publicAllowed: { equals: true } }
}
