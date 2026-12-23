import { defineConfig } from '@playwright/test'

const PORT = 3100
// Headless Chrome draws WebGL in software unless these flags give it the GPU.
const GPU = ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=metal']

export default defineConfig({
	testDir: 'tests/e2e',
	fullyParallel: false,
	workers: 1,
	timeout: 60_000,
	reporter: 'list',
	use: {
		baseURL: `http://localhost:${PORT}`,
		channel: 'chrome',
		viewport: { width: 1440, height: 900 },
		launchOptions: { args: GPU },
	},
	webServer: {
		command: `bunx next start --port ${PORT}`,
		url: `http://localhost:${PORT}`,
		reuseExistingServer: !process.env.CI,
	},
})
