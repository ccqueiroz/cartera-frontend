import { defineConfig } from 'playwright/test';

const baseURL = 'http://localhost:3108';

export default defineConfig({
  testDir: 'e2e',
  // Not *.spec.ts: Jest, which the CI runs, would pick the file up.
  testMatch: '*.e2e.ts',
  outputDir: 'node_modules/.cache/playwright',
  reporter: 'list',
  workers: 1,
  use: {
    baseURL,
    channel: 'chrome',
    viewport: { width: 1287, height: 728 },
    contextOptions: { reducedMotion: 'reduce' },
  },
  webServer: {
    command: 'npm run build && npm run start -- -p 3108',
    url: `${baseURL}/login`,
    timeout: 180_000,
  },
});
