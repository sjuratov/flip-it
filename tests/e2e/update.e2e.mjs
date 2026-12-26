import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

const basePath = '/flip-it/'
const legacyShell = '<!doctype html><h1>Previous release</h1>'
const legacyWorker = `
  self.addEventListener('install', () => self.skipWaiting())
  self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))
`
const contentTypes = {
  html: 'text/html', js: 'text/javascript', css: 'text/css',
  svg: 'image/svg+xml', webmanifest: 'application/manifest+json',
}

test('a service worker update keeps a legacy match and excludes seen clues offline', async ({ page, context }) => {
  let previous = true
  const server = createServer(async (req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname
    if (!pathname.startsWith(basePath)) return res.writeHead(404).end()
    const file = pathname.slice(basePath.length) || 'index.html'
    if (!/^(?:assets\/)?[\w.-]+$/.test(file)) return res.writeHead(404).end()
    const type = contentTypes[file.split('.').at(-1)]
    if (!type) return res.writeHead(404).end()
    try {
      const body = !previous
        ? await readFile(new URL(`../../dist/${file}`, import.meta.url))
        : file === 'sw.js' ? legacyWorker : legacyShell
      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' }).end(body)
    } catch (error) {
      if (error.code !== 'ENOENT') console.error(error)
      res.writeHead(error.code === 'ENOENT' ? 404 : 500).end()
    }
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}${basePath}`)
    await expect(page.getByRole('heading', { name: 'Previous release' })).toBeVisible()
    await page.evaluate(async () => {
      localStorage.setItem('flip-it-match-state', JSON.stringify({
        config: {
          teams: [{ id: 'one', name: 'Team 1' }, { id: 'two', name: 'Team 2' }],
          timerDuration: 30,
          roundsPerTeam: 1,
        },
        activeTeamIndex: 1,
        roundConfig: { categories: [{ id: 'animals' }], difficulty: 'family' },
        rounds: [{
          teamId: 'one',
          teamName: 'Team 1',
          score: 1,
          answers: [{ phrase: 'Lion', category: 'Animals', difficulty: 'family', correct: true }],
        }],
        seenPhraseKeys: ['lion', 'elephant'],
      }))
      await navigator.serviceWorker.register('./sw.js')
    })
    await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)

    previous = false
    await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.ready
      const changed = new Promise(resolve =>
        navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }),
      )
      await registration.update()
      await changed
    })
    await context.setOffline(true)
    await expect.poll(() => page.evaluate(() => navigator.onLine)).toBe(false)
    await page.reload()
    await expect(page.getByText('Round 1 of 2: Team 1 scored 1 point')).toBeVisible()
    await page.getByRole('button', { name: 'Configure Next Round: Team 2' }).click()
    await expect(page.getByText('1 selected · 98 new phrases')).toBeVisible()
    await page.getByRole('button', { name: 'Start Round' }).click()
    await expect(page.getByRole('button', { name: 'Play with buttons' })).toBeVisible()
  } finally {
    server.closeAllConnections()
    await new Promise(resolve => server.close(resolve))
  }
})
