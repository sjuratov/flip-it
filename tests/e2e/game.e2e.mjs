import { expect, test } from '@playwright/test'

const button = (page, name) => page.getByRole('button', { name, exact: true })
const correct = (page) => page.getByRole('button', { name: /Correct$/ })
const pass = (page) => page.getByRole('button', { name: /Pass$/ })
const clue = (page) => page.locator('.gameplay-phrase')
const timer = (page) => page.getByRole('timer', { name: 'Time left' })

async function openReady(page) {
  const start = Date.UTC(2026, 0, 1)
  await page.clock.install({ time: start })
  await page.clock.pauseAt(start + 1000)
  await page.goto('./')
  await button(page, 'Play').click()
  await button(page, '1').click()
  await button(page, '30s').click()
  await button(page, 'Continue').click()
  await button(page, 'Animals').click()
  await button(page, 'Start Round').click()
  await expect(button(page, 'Play with buttons')).toBeVisible()
}

async function finishCountdown(page) {
  await expect(page.locator('.ready-countdown')).toHaveText('3')
  await page.clock.runFor(3000)
  await expect(correct(page)).toBeEnabled()
  await expect(timer(page)).toHaveText('0:30')
}

async function chooseButtons(page) {
  await button(page, 'Play with buttons').click()
  await finishCountdown(page)
}

async function backgroundAndResume(page, elapsedMs) {
  const now = await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true })
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' })
    document.dispatchEvent(new Event('visibilitychange'))
    return Date.now()
  })
  // Move the wall clock without firing any of the page's scheduled ticks.
  await page.clock.setSystemTime(now + elapsedMs)
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: false })
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' })
    document.dispatchEvent(new Event('visibilitychange'))
  })
}

async function mockTiltPermission(page, decision) {
  await page.addInitScript((result) => {
    window.tiltPermissionCalls = []
    if (!window.DeviceOrientationEvent) {
      window.DeviceOrientationEvent = class extends Event {}
    }
    Object.defineProperty(window.DeviceOrientationEvent, 'requestPermission', {
      configurable: true,
      value: async () => {
        window.tiltPermissionCalls.push(navigator.userActivation.isActive)
        return result
      },
    })
  }, decision)
}

function dispatchTilt(page, beta) {
  return page.evaluate((angle) => {
    const event = new Event('deviceorientation')
    Object.defineProperty(event, 'beta', { value: angle })
    window.dispatchEvent(event)
  }, beta)
}

test('button answers are scored and the round expires after time in the background', async ({ page }) => {
  await mockTiltPermission(page, 'granted')
  await openReady(page)
  await chooseButtons(page)
  expect(await page.evaluate(() => window.tiltPermissionCalls)).toEqual([])

  const first = await clue(page).innerText()
  await correct(page).click()
  await expect(correct(page)).toBeDisabled()
  await page.clock.runFor(1000)
  await expect(correct(page)).toBeEnabled()
  await expect(clue(page)).not.toHaveText(first)
  await expect(timer(page)).toHaveText('0:29')

  const second = await clue(page).innerText()
  await pass(page).click()
  await backgroundAndResume(page, 31_000)

  await expect(page.getByRole('heading', { name: 'Round Over!' })).toBeVisible()
  await expect(page.getByText('Round 1 of 2: Team 1 scored 1 point')).toBeVisible()
  await expect(page.locator('.results-list')).toContainText(`Correct: ${first}`)
  await expect(page.locator('.results-list')).toContainText(`Passed: ${second}`)
  await button(page, 'Configure Next Round: Team 2').click()
  await expect(page.getByRole('heading', { name: 'Round Setup' })).toBeVisible()
  await expect(button(page, 'Animals')).toHaveAttribute('aria-pressed', 'true')
})

test('denied tilt permission falls back to playable buttons', async ({ page }) => {
  await mockTiltPermission(page, 'denied')
  await openReady(page)
  expect(await page.evaluate(() => window.tiltPermissionCalls)).toEqual([])

  await button(page, 'Play with tilt').click()
  await expect(page.getByText('Tilt permission was not granted. Using buttons for this round.')).toBeVisible()
  expect(await page.evaluate(() => window.tiltPermissionCalls)).toEqual([true])

  await finishCountdown(page)
  await correct(page).click()
  await expect(page.locator('.score-correct')).toHaveText('✓ 1')
})

test('a rejected permission request leaves the round playable', async ({ page }) => {
  await page.addInitScript(() => {
    if (!window.DeviceOrientationEvent) window.DeviceOrientationEvent = class extends Event {}
    Object.defineProperty(window.DeviceOrientationEvent, 'requestPermission', {
      configurable: true,
      value: () => Promise.reject(new DOMException('Permission unavailable', 'NotAllowedError')),
    })
  })
  await openReady(page)
  await button(page, 'Play with tilt').click()
  await expect(page.getByText('Tilt permission was not granted. Using buttons for this round.')).toBeVisible()
  await finishCountdown(page)
  await expect(pass(page)).toBeEnabled()
})

test('granted tilt falls back if the browser supplies no usable samples', async ({ page }) => {
  await mockTiltPermission(page, 'granted')
  await openReady(page)
  await button(page, 'Play with tilt').click()
  await finishCountdown(page)
  await dispatchTilt(page, null)
  await page.clock.runFor(1500)
  await expect(page.getByText('No tilt data received. Using buttons for this round.')).toBeVisible()
  await correct(page).click()
  await expect(page.locator('.score-correct')).toHaveText('✓ 1')
})

test('granted tilt calibrates and scores one gesture without counting a held tilt again', async ({ page }) => {
  await mockTiltPermission(page, 'granted')
  await openReady(page)
  await button(page, 'Play with tilt').click()
  await finishCountdown(page)
  expect(await page.evaluate(() => window.tiltPermissionCalls)).toEqual([true])

  const first = await clue(page).innerText()
  await dispatchTilt(page, 0)
  await page.clock.runFor(220)
  await dispatchTilt(page, 0)
  await dispatchTilt(page, 45)
  await expect(page.locator('.score-correct')).toHaveText('✓ 1')

  await page.clock.runFor(800)
  await expect(correct(page)).toBeEnabled()
  await expect(clue(page)).not.toHaveText(first)
  await dispatchTilt(page, 45)
  await dispatchTilt(page, 0)
  await expect(correct(page)).toBeEnabled()
  await expect(page.locator('.score-correct')).toHaveText('✓ 1')
  await expect(page.locator('.score-wrong')).toHaveText('✗ 0')
  await page.clock.runFor(220)
  await dispatchTilt(page, 0)
  await dispatchTilt(page, -45)
  await expect(page.locator('.score-wrong')).toHaveText('✗ 1')
})

test('keyboard answers keep focus through feedback and hand off to the results heading', async ({ page, browserName }) => {
  await openReady(page)
  await chooseButtons(page)
  if (browserName === 'chromium') {
    await page.keyboard.press('Tab')
    await expect(button(page, 'Reset Match')).toBeFocused()
    await page.keyboard.press('Tab')
  } else {
    await correct(page).focus()
  }
  await expect(correct(page)).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(correct(page)).toBeDisabled()
  await expect(correct(page)).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('.score-correct')).toHaveText('✓ 1')

  await page.clock.runFor(800)
  if (browserName === 'chromium') await page.keyboard.press('Tab')
  else await pass(page).focus()
  await expect(pass(page)).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('.score-wrong')).toHaveText('✗ 1')
  await backgroundAndResume(page, 30_000)
  await expect(page.getByRole('heading', { name: 'Round Over!' })).toBeFocused()
})

test.describe('narrow touch screen', () => {
  test.use({ viewport: { width: 320, height: 640 }, hasTouch: true })

  test('rapid taps toggle only the touched category and the start action stays visible', async ({ page }) => {
    await page.goto('./')
    await button(page, 'Play').tap()
    await page.getByRole('textbox', { name: 'Team 1 name' }).fill('LongTeamName'.repeat(8))
    await button(page, 'Continue').tap()
    const start = button(page, 'Start Round')
    await expect(start).toBeInViewport({ ratio: 1 })
    await expect(start).toBeDisabled()

    const search = page.getByRole('searchbox', { name: 'Find a category' })
    await search.fill('animals')
    const animals = button(page, 'Animals')
    await animals.tap()
    await expect(animals).toHaveAttribute('aria-pressed', 'true')
    await animals.tap()
    await expect(animals).toHaveAttribute('aria-pressed', 'false')
    await expect(start).toBeDisabled()
    await animals.tap()
    await search.fill('sport')
    await button(page, 'Sport').tap()
    await search.clear()
    await expect(animals).toHaveAttribute('aria-pressed', 'true')
    await expect(button(page, 'Sport')).toHaveAttribute('aria-pressed', 'true')
    await expect(button(page, 'Music')).toHaveAttribute('aria-pressed', 'false')
    await expect(page.getByText('2 selected · 600 new phrases')).toBeVisible()
    await expect(start).toBeInViewport({ ratio: 1 })
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  })
})

test('a production service worker restores the active round on an offline reload', async ({ page, context }) => {
  await openReady(page)
  await expect.poll(
    () => page.evaluate(() => Boolean(navigator.serviceWorker.controller)),
    { timeout: 15_000 },
  ).toBe(true)
  await chooseButtons(page)
  const first = await clue(page).innerText()
  await correct(page).click()
  await page.clock.runFor(5000)
  await expect(correct(page)).toBeEnabled()
  const current = await clue(page).innerText()
  expect(current).not.toBe(first)
  await expect(timer(page)).toHaveText('0:25')

  await context.setOffline(true)
  await expect.poll(() => page.evaluate(() => navigator.onLine)).toBe(false)
  await page.reload()
  await expect(clue(page)).toHaveText(current)
  await expect(timer(page)).toHaveText('0:25')
  await expect(page.locator('.score-correct')).toHaveText('✓ 1')
  await pass(page).click()
  await expect(page.locator('.score-wrong')).toHaveText('✗ 1')
})
