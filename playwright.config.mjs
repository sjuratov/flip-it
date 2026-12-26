import { defineConfig } from '@playwright/test'

const origin = 'http://127.0.0.1:4173'
const baseURL = `${origin}/flip-it/`

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.e2e.mjs',
  outputDir: './node_modules/.cache/playwright-results',
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
    reuseExistingServer: false,
  },
})
