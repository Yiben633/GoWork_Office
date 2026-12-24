import { expect, test } from '@playwright/test'

test('scene render và các góc camera có hình ảnh khác nhau', async ({ page }) => {
  test.setTimeout(90_000)
  await page.setViewportSize({ width: 900, height: 600 })
  const issues: string[] = []
  page.on('pageerror', error => issues.push(error.message))
  page.on('console', message => { if (message.type() === 'error') issues.push(message.text()) })
  page.on('requestfailed', request => issues.push(request.url()))
  await page.goto('/')
  await expect(page.locator('[data-scene-status="ready"]')).toBeVisible()
  const canvas = page.locator('canvas')
  await expect(canvas).toBeVisible()
  const overview = await canvas.screenshot()
  await page.getByLabel('Góc quan sát').selectOption('director')
  await expect(page.getByText('Vị trí: Phòng giám đốc')).toBeVisible()
  const director = await canvas.screenshot()
  expect(director.equals(overview)).toBe(false)
  await page.getByLabel('Góc quan sát').selectOption('employee-08')
  await expect(page.getByText('Vị trí: Bàn nhân viên 08')).toBeVisible()
  const employee = await canvas.screenshot()
  expect(employee.equals(director)).toBe(false)
  const box = await canvas.boundingBox()
  expect(box).not.toBeNull()
  const centerX = box!.x + box!.width / 2
  const centerY = box!.y + box!.height / 2
  await page.mouse.move(centerX, centerY)
  await page.mouse.down()
  await page.mouse.move(centerX + 110, centerY - 30, { steps: 8 })
  await page.mouse.up()
  await page.waitForTimeout(400)
  const rotated = await canvas.screenshot()
  expect(rotated.equals(employee)).toBe(false)
  await page.mouse.wheel(0, -500)
  await page.waitForTimeout(400)
  const zoomed = await canvas.screenshot()
  expect(zoomed.equals(rotated)).toBe(false)
  for (const room of ['meeting', 'lounge', 'restroom', 'outdoor']) {
    await page.getByLabel('Góc quan sát').selectOption(room)
    await expect(page.getByLabel('Góc quan sát')).toHaveValue(room)
  }
  expect(issues).toEqual([])
  await page.goto('/gioi-thieu')
  await expect(page.getByRole('heading', { name: 'Giới thiệu' })).toBeVisible()
})

test('mất WebGL context hiển thị thông báo và thử lại được', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('[data-scene-status="ready"]')).toBeVisible()
  await page.locator('canvas').evaluate(canvas => canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true })))
  await expect(page.getByRole('alert')).toContainText('Kết nối đồ họa bị gián đoạn')
  await page.getByRole('button', { name: 'Thử lại scene' }).click()
  await expect(page.locator('[data-scene-status="ready"]')).toBeVisible()
  await page.reload()
  await expect(page.locator('[data-scene-status="ready"]')).toBeVisible()
})

test('không có WebGL hiển thị fallback', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'WebGLRenderingContext', { value: undefined }))
  await page.goto('/')
  await expect(page.getByRole('alert')).toContainText('Thiết bị chưa hỗ trợ WebGL')
  await expect(page.getByRole('button', { name: 'Thử lại scene' })).toBeVisible()
})

test('tải module scene chậm vẫn mở được sau khi chờ', async ({ page }) => {
  await page.route('**/src/game/scene/OfficeScene.tsx*', async route => {
    await new Promise(resolve => setTimeout(resolve, 700))
    await route.continue()
  })
  await page.goto('/')
  await expect(page.locator('[data-scene-status="ready"]')).toBeVisible()
  await expect(page.getByLabel('Góc quan sát')).toHaveValue('overview')
})
