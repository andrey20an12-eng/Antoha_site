import type { Home, Service, Setting } from '@/payload-types'

/** Любой блок из «Блоков» (у главной, страниц и услуг они одинаковые) */
export type AnyBlock = NonNullable<Home['layout']>[number]
export type BlockOf<T extends AnyBlock['blockType']> = Extract<AnyBlock, { blockType: T }>

export type BlockCtx = {
  settings: Partial<Setting>
  /** кодовые слова для кликабельных «НАДО», «НЕВЕСТА» в текстах */
  words: string[]
  /** предпросмотр из админки: показываем подсказки [ЗАПОЛНИТЬ] */
  draft: boolean
  /** блок стоит первым — его заголовок становится H1 */
  first: boolean
  service?: Service | null
}
