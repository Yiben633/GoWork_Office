import { mkdir } from 'node:fs/promises'
import { fileURLToPath, URL } from 'node:url'
import process from 'node:process'
import console from 'node:console'
import { chromium } from '@playwright/test'

const destination = new URL('../docs/qa/evidence/P01/', import.meta.url)
const baseURL = process.env.P01_BASE_URL ?? 'http://127.0.0.1:4175/'
await mkdir(destination, { recursive: true })

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('requestfailed', request => errors.push(request.url()))
  await page.goto(baseURL)
  await page.locator('[data-scene-status="ready"]').waitFor()
  for (const view of ['overview', 'director', 'employee-01', 'meeting', 'lounge', 'restroom', 'outdoor']) {
    await page.getByLabel('Góc quan sát').selectOption(view)
    await page.waitForTimeout(150)
    await page.screenshot({ path: fileURLToPath(new URL(`${view}.png`, destination)) })
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByLabel('Góc quan sát').selectOption('overview')
  await page.waitForTimeout(150)
  await page.screenshot({ path: fileURLToPath(new URL('mobile.png', destination)) })
  if (errors.length) throw new Error(`Browser errors: ${errors.join('; ')}`)
  console.log('Saved 8 P01 screenshots; browser errors: 0')
} finally {
  await browser.close()
}
