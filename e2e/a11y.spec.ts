import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = ['/', '/svadba', '/korporativ', '/kontakty', '/afisha', '/afisha/feykovaya-svadba-2-0', '/blog/10-nominatsiy-dlya-korporativa']

test.describe('Доступность', () => {
  for (const path of pages) {
    test(`axe: WCAG 2.1 AA без нарушений — ${path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
      const report = violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} — ${v.nodes[0]?.target.join(' ')}`)
      expect(report, report.join('\n')).toEqual([])
    })
  }

  test('клавиатура: ссылка «к содержимому» и видимый фокус', async ({ page, isMobile }) => {
    test.skip(isMobile, 'на телефоне нет клавиатуры')
    await page.goto('/kontakty')
    await page.keyboard.press('Tab')
    const skip = page.locator('a.skip-link')
    await expect(skip).toBeFocused()
    await expect(skip).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#main$/)

    // Каждый элемент в фокусе заметен: есть рамка или тень
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab')
      const visible = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null
        if (!el || el === document.body) return true
        const s = getComputedStyle(el)
        return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 || s.boxShadow !== 'none'
      })
      expect(visible, `фокус виден на элементе №${i + 1}`).toBeTruthy()
    }
  })

  test('мобильное меню открывается и закрывается с клавиатуры (Esc)', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'меню-кнопка есть только на телефоне')
    await page.goto('/')
    // Меню на нативном popover: состояние «открыто» браузер сам сообщает экранному диктору
    const toggle = page.locator('.header__menu-btn')
    const menu = page.locator('#site-menu')
    await toggle.focus()
    await page.keyboard.press('Enter')
    await expect.poll(() => menu.evaluate((el) => el.matches(':popover-open'))).toBe(true)
    await page.keyboard.press('Escape')
    await expect.poll(() => menu.evaluate((el) => el.matches(':popover-open'))).toBe(false)
    await expect(toggle).toBeFocused()
  })
})
