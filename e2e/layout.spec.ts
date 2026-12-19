import { expect, test, type Page } from '@playwright/test'

/**
 * Ничего не наползает друг на друга (кроме задуманного) на всех страницах и ширинах экрана.
 * Ищем: пересечение строк текста разных элементов, текст за краем экрана, обрезанный текст,
 * панель связи, закрывающую подвал в конце страницы.
 * Задуманное исключаем явно: бегущая строка, фото за курсором, плавающие шапка и панель связи.
 */

const WIDTHS = [320, 375, 768, 1024, 1440]

type Issue = { kind: string; a: string; b?: string }

/** root — где искать; floating — учитывать ли плавающие элементы (для открытого меню) */
async function findIssues(page: Page, root = 'body', floating = false): Promise<Issue[]> {
  return page.evaluate(([rootSel, withFloating]) => {
    const skip =
      '[aria-hidden="true"], .visually-hidden, .marquee, [hidden], [popover]:not(:popover-open), .honeypot, script, style, noscript, .cursor-photos__img, .skip-link'
    const isFloating = (el: Element | null) => {
      if (withFloating) return false
      for (let e = el; e && e !== document.body; e = e.parentElement) {
        const p = getComputedStyle(e).position
        if (p === 'fixed' || p === 'sticky') return true
      }
      return false
    }
    const vw = document.documentElement.clientWidth
    const ctx = document.createElement('canvas').getContext('2d')!
    const issues: { kind: string; a: string; b?: string }[] = []
    // «Чернильная» коробка знака: от верха букв до низа хвостов (Д, Щ, Ц, у), а не вся высота шрифта
    type Ink = {
      el: Element
      left: number
      right: number
      top: number
      bottom: number
      text: string
      line: number
      big: boolean
      ch?: string
      x?: number
      font?: string
      fs?: number
    }
    /** Пиксельная проверка: сколько точек двух букв совпадает (габариты у «ТА» перекрываются, а буквы — нет) */
    const pix = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    const inkClash = (A: Ink, B: Ink) => {
      const left = Math.floor(Math.max(A.left, B.left)) - 1
      const top = Math.floor(Math.max(A.top, B.top)) - 1
      const w = Math.ceil(Math.min(A.right, B.right) - left) + 2
      const h = Math.ceil(Math.min(A.bottom, B.bottom) - top) + 2
      if (w < 2 || h < 2) return 0
      const draw = (g: Ink) => {
        pix.canvas.width = w
        pix.canvas.height = h
        pix.font = g.font!
        pix.fillText(g.ch!, g.x! - left, g.line - top)
        return pix.getImageData(0, 0, w, h).data
      }
      const a = draw(A)
      const b = draw(B)
      let n = 0
      for (let i = 3; i < a.length; i += 4) if (a[i] > 128 && b[i] > 128) n++
      return n
    }
    const inks: Ink[] = []
    const transform = (t: string, tt: string) => (tt === 'uppercase' ? t.toUpperCase() : tt === 'lowercase' ? t.toLowerCase() : t)
    const walker = document.createTreeWalker(document.querySelector(rootSel as string) ?? document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    })
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement
      if (!el || el.closest(skip) || isFloating(el)) continue
      const cs = getComputedStyle(el)
      if (cs.visibility === 'hidden' || Number(cs.opacity) === 0 || cs.display === 'none') continue
      // Видимая область с учётом контейнеров, которые обрезают содержимое (свёрнутые ответы в FAQ и т. п.)
      let clip = { left: -1e6, top: -1e6, right: 1e6, bottom: 1e6 }
      for (let e: Element | null = el; e && e !== document.documentElement; e = e.parentElement) {
        const st = getComputedStyle(e)
        if (/(hidden|clip|auto|scroll)/.test(st.overflow + st.overflowX + st.overflowY) || st.contentVisibility === 'hidden') {
          const r = e.getBoundingClientRect()
          clip = { left: Math.max(clip.left, r.left), top: Math.max(clip.top, r.top), right: Math.min(clip.right, r.right), bottom: Math.min(clip.bottom, r.bottom) }
        }
        if (e.tagName === 'DETAILS' && !(e as HTMLDetailsElement).open && !el.closest('summary')) clip = { left: 0, top: 0, right: 0, bottom: 0 }
      }
      const visible = (r: { left: number; right: number; top: number; bottom: number }) =>
        Math.min(r.right, clip.right) - Math.max(r.left, clip.left) > 1 && Math.min(r.bottom, clip.bottom) - Math.max(r.top, clip.top) > 1
      const raw = n.textContent ?? ''
      const label = raw.trim().slice(0, 40)
      // cs.font бывает пустым (вариативные шрифты) — собираем описание шрифта сами
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
      ctx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing
      const fm = ctx.measureText('Hg')
      const fontAscent = fm.fontBoundingBoxAscent
      const fs = parseFloat(cs.fontSize)
      // Крупный текст проверяем по каждому знаку, мелкий — строками
      const big = fs >= 20
      const range = document.createRange()
      if (big) {
        for (let i = 0; i < raw.length; i++) {
          const ch = raw[i]
          if (!ch.trim()) continue
          range.setStart(n, i)
          range.setEnd(n, i + 1)
          const r = range.getBoundingClientRect()
          if (r.width < 1 || !visible(r)) continue
          const m = ctx.measureText(transform(ch, cs.textTransform))
          const baseline = r.top + fontAscent
          // По горизонтали — тоже очертания буквы, а не её ячейка
          const left = r.left - m.actualBoundingBoxLeft
          const right = r.left + m.actualBoundingBoxRight
          inks.push({
            el,
            left,
            right,
            top: baseline - m.actualBoundingBoxAscent,
            bottom: baseline + m.actualBoundingBoxDescent,
            text: label,
            line: Math.round(baseline),
            big: true,
            ch: transform(ch, cs.textTransform),
            x: r.left,
            font: ctx.font,
            fs,
          })
          if (left < -1 || right > vw + 1) issues.push({ kind: 'за краем экрана', a: label })
        }
      } else {
        range.selectNodeContents(n)
        const m = ctx.measureText(transform(raw, cs.textTransform))
        for (const r of Array.from(range.getClientRects())) {
          if (r.width < 2 || r.height < 2 || !visible(r)) continue
          const baseline = r.top + fontAscent
          inks.push({ el, left: r.left, right: r.right, top: baseline - m.actualBoundingBoxAscent, bottom: baseline + m.actualBoundingBoxDescent, text: label, line: Math.round(baseline), big: false })
          if (r.left < -1 || r.right > vw + 1) issues.push({ kind: 'за краем экрана', a: label })
        }
      }
      for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) {
        const st = getComputedStyle(e)
        if (/(hidden|clip)/.test(st.overflowX) && e.scrollWidth > e.clientWidth + 2) {
          issues.push({ kind: 'обрезан', a: label })
          break
        }
      }
    }
    // Пересечение знаков разных строк (или разных элементов) больше 1.5 px по обеим осям
    inks.sort((x, y) => x.top - y.top)
    for (let i = 0; i < inks.length; i++) {
      const A = inks[i]
      for (let j = i + 1; j < inks.length && inks[j].top < A.bottom; j++) {
        const B = inks[j]
        const sameLine = A.el === B.el && A.line === B.line
        const w = Math.min(A.right, B.right) - Math.max(A.left, B.left)
        const h = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top)
        // Соседние буквы крупного заголовка не должны врезаться друг в друга (касание допустимо)
        if (w <= 1.5 || h <= 1.5) continue
        // Касание краями в плотном заголовке допустимо: общих точек меньше трети кегля (линия касания, а не наезд)
        const touch = Math.max(6, 0.35 * Math.max(A.fs ?? 0, B.fs ?? 0))
        if (sameLine) {
          if (A.big && B.big) {
            const c = inkClash(A, B)
            if (c > touch) issues.push({ kind: "буквы слиплись", a: `${A.text} (${A.ch}${B.ch}: ${c} > ${Math.round(touch)})` })
          }
          continue
        }
        if (A.el !== B.el && (A.el.contains(B.el) || B.el.contains(A.el)) && A.line === B.line) continue
        const c = A.big && B.big ? inkClash(A, B) : Infinity
        if (c > touch) issues.push({ kind: 'наложение', a: A.text, b: `${B.text}${A.ch ? ` (${A.ch}/${B.ch}: ${c})` : ''}` })
      }
    }
    // В конце страницы панель связи не закрывает подвал
    if (withFloating) return issues
    window.scrollTo(0, document.documentElement.scrollHeight)
    const bar = document.querySelector('.contact-bar')
    const footer = document.querySelector('footer')
    if (bar && footer && getComputedStyle(bar).display !== 'none') {
      const b = bar.getBoundingClientRect()
      for (const a of Array.from(footer.querySelectorAll('a, p, span'))) {
        const r = a.getBoundingClientRect()
        if (r.width && r.bottom > b.top + 2 && r.top < b.bottom && r.right > b.left && r.left < b.right)
          issues.push({ kind: 'панель связи закрывает подвал', a: (a.textContent ?? '').trim().slice(0, 40) })
      }
    }
    const seen = new Set<string>()
    return issues.filter((x) => {
      const k = `${x.kind}|${x.a}|${x.b ?? ''}`
      return seen.has(k) ? false : (seen.add(k), true)
    })
  }, [root, floating] as const)
}

test.describe('Вёрстка: ничего не наползает', () => {
  test.skip(({ isMobile }) => isMobile, 'ширины перебираем сами в проекте desktop')

  for (const width of WIDTHS) {
    test(`все страницы на ${width} px`, async ({ page, request }) => {
      test.setTimeout(180_000)
      const xml = await (await request.get('/sitemap.xml')).text()
      const paths = [...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname), '/spasibo', '/net-takoy']
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.setViewportSize({ width, height: 900 })
      const report: string[] = []
      for (const path of paths) {
        await page.goto(path, { waitUntil: 'load' })
        await page.evaluate(() => document.fonts.ready)
        for (const i of await findIssues(page)) report.push(`${path}: ${i.kind} — «${i.a}»${i.b ? ` × «${i.b}»` : ''}`)
      }
      expect(report, report.join('\n')).toEqual([])
    })
  }

  test('открытое мобильное меню и форма с ошибками на 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.locator('.header__menu-btn').click()
    const inMenu = await findIssues(page, '#site-menu', true)
    expect(inMenu.map((i) => `${i.kind}: ${i.a}`)).toEqual([])
    await page.keyboard.press('Escape')

    await page.goto('/kontakty')
    const form = page.locator('form.form').first()
    await form.getByRole('button', { name: /заявк|отправ/i }).click()
    await expect(form.locator('.field__error').first()).toBeVisible()
    const withErrors = await findIssues(page)
    expect(withErrors.map((i) => `${i.kind}: ${i.a}${i.b ? ' × ' + i.b : ''}`)).toEqual([])
  })
})
