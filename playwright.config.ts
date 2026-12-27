import { defineConfig, devices } from '@playwright/test';

const externalBaseURL = process.env.PLAYWRIGHT_BASE_URL;
const localBaseURL = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  use: {
    baseURL: externalBaseURL ?? localBaseURL,
    trace: 'retain-on-failure',
    ...devices['Desktop Chrome'],
  },
  webServer: externalBaseURL === undefined ? {
    command: 'pnpm dev --host 127.0.0.1 --port 4173 --strictPort',
    url: localBaseURL,
    reuseExistingServer: false,
  } : undefined,
});
