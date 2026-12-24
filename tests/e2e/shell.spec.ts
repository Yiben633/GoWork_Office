import { expect, test } from '@playwright/test'

test('trang chủ, giới thiệu và 404 hoạt động', async ({ page }) => {
  const errors: string[] = []
  const failedRequests: string[] = []
  const badResponses: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('requestfailed', request => failedRequests.push(request.url()))
  page.on('response', response => { if (response.status() >= 400) badResponses.push(response.url()) })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'GoWork Office – Làm việc đi!' })).toBeVisible()
  await page.getByRole('link', { name: 'Xem giới thiệu' }).click()
  await expect(page.getByRole('heading', { name: 'Giới thiệu' })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('heading', { name: 'GoWork Office – Làm việc đi!' })).toBeVisible()
  await page.goto('/khong-ton-tai')
  await expect(page.getByRole('heading', { name: 'Không tìm thấy trang' })).toBeVisible()
  expect(errors).toEqual([])
  expect(failedRequests).toEqual([])
  expect(badResponses).toEqual([])
})

for (const [width, height] of [[1920, 1080], [1366, 768], [1024, 768], [390, 844]]) {
  test(`bố cục ${width}x${height} không tràn ngang`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'GoWork Office – Làm việc đi!' })).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    expect(overflow).toBe(false)
  })
}
