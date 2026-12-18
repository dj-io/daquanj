// Renders the emblem posters (the intro's first frame for each season) and
// writes their manifest. Run `bun run posters` with the dev server up, setting
// BASE_URL if it isn't on port 3000. Uses the installed Chrome, so nothing is
// downloaded, and names each poster by a hash of its bytes.
import { createHash } from 'node:crypto'
import { readdir, rm, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const CAPTURE_PATH = '/dev/emblem-posters'
const POSTERS = 'public/images/emblem'
const MANIFEST = 'src/home/Hero/HeroTitle/HeroEmblem/emblemPosters.ts'
// Rendered at twice its CSS pixels so it's sharp once scaled down.
const WINDOW = { width: 1600, height: 1600, deviceScaleFactor: 2 }
// Lossy, with slightly finer alpha: about 110KB a poster.
const WEBP = { quality: 50, alphaQuality: 70, effort: 6 }
// Draw WebGL on the GPU, as a visitor's browser would, not in software.
const GPU = ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=metal']

const browser = await chromium.launch({ channel: 'chrome', args: GPU })
try {
	const page = await browser.newPage({
		viewport: { width: WINDOW.width, height: WINDOW.height },
		deviceScaleFactor: WINDOW.deviceScaleFactor,
	})
	await page.goto(`${BASE_URL}${CAPTURE_PATH}`)
	const rendered = await page.waitForFunction(
		() => window.emblemPosters,
		null,
		{ timeout: 60_000 },
	)
	const frames = await rendered.jsonValue()
	const posters = []
	for (const [season, frame] of Object.entries(frames)) {
		posters.push([season, await savePoster(season, frame)])
	}
	await writeFile(MANIFEST, manifest(posters))
	for (const [season, path] of posters) console.log(`${season}: ${path}`)
} finally {
	await browser.close()
}

async function savePoster(season, { png, crop, size }) {
	const pixels = Buffer.from(png.slice(png.indexOf(',') + 1), 'base64')
	const webp = await sharp(pixels)
		.extract(crop)
		.resize(size, size)
		.webp(WEBP)
		.toBuffer()
	const hash = createHash('md5').update(webp).digest('hex').slice(0, 8)
	const name = `medallion-poster-${season}.${hash}.webp`
	const stale = (await readdir(POSTERS)).filter((file) =>
		file.startsWith(`medallion-poster-${season}.`),
	)
	await Promise.all(stale.map((file) => rm(`${POSTERS}/${file}`)))
	await writeFile(`${POSTERS}/${name}`, webp)
	return `/images/emblem/${name}`
}

function manifest(posters) {
	return [
		'// Written by scripts/renderEmblemPosters.mjs: run `bun run posters`',
		'// with the dev server up instead of editing this.',
		"import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'",
		'',
		'// Content-hashed: a new render gets a new name, so no cache serves the',
		'// old one.',
		"export const EMBLEM_POSTERS: Record<Season | 'everyday', string> = {",
		...posters.map(([season, path]) => `\t${season}: '${path}',`),
		'}',
		'',
	].join('\n')
}
