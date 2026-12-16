import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'crypto'

/**
 * Шифрование ключей подключений (токен бота, пароль почты, ключ капчи) в базе.
 * Ключ шифрования выводится из PAYLOAD_SECRET: утечка бэкапа базы не раскрывает токены.
 * Если PAYLOAD_SECRET сменят, ключи придётся ввести заново.
 */
const PREFIX = 'enc:v1:'
const key = () => createHash('sha256').update(`integrations:${process.env.PAYLOAD_SECRET || ''}`).digest()

export const encrypt = (plain: string): string => {
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', key(), iv)
  const data = Buffer.concat([c.update(plain, 'utf8'), c.final()])
  return PREFIX + Buffer.concat([iv, c.getAuthTag(), data]).toString('base64')
}

export const decrypt = (stored?: string | null): string => {
  if (!stored) return ''
  if (!stored.startsWith(PREFIX)) return stored
  try {
    const buf = Buffer.from(stored.slice(PREFIX.length), 'base64')
    const d = createDecipheriv('aes-256-gcm', key(), buf.subarray(0, 12))
    d.setAuthTag(buf.subarray(12, 28))
    return Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString('utf8')
  } catch {
    return ''
  }
}

/** Что видно в админке вместо ключа: «•••••• 4f2a» */
export const MASK = '••••••'
export const mask = (plain: string) => (plain ? `${MASK} ${plain.slice(-4)}` : '')
export const isMasked = (v: unknown) => typeof v === 'string' && v.startsWith(MASK)
