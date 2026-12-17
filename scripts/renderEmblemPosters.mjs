// Renders the home page's emblem posters: the intro's first frame for
// every season, which the page paints while its scene loads. Run with
// the dev server up, `bun run posters`, pointing BASE_URL at it if it
// isn't on port 3000. It drives the Chrome installed here, so nothing
// is downloaded, and writes each poster under a hash of its bytes, then
// the manifest the page reads them from.
import { createHash } from 'node:crypto'
import { readdir, rm, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const CAPTURE_PATH = '/dev/emblem-posters'
const POSTERS = 'public/images/emblem'
const MANIFEST = 'src/home/Hero/HeroTitle/HeroEmblem/emblemPosters.ts'
// A window the whole poster fits in, rendered at twice its CSS pixels so
// it's sharp once scaled to them.
const WINDOW = { width: 1600, height: 1600, deviceScaleFactor: 2 }
// Lossy, keeping alpha a touch finer: about 110KB a poster.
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

// Crops the frame to the poster, scales it to its size, encodes it and
// saves it under its hash, in place of the season's last.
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
	const lines = posters.map(([season, path]) => `\t${season}: '${path}',`)
	return `// Written by scripts/renderEmblemPosters.mjs: to render them
// again, run \`bun run posters\` with the dev server up, rather than
// editing this.
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

/**
 * The intro's opening frame, prerendered for every season the avatar
 * dresses for, and for every day between. Content-hashed: a new render
 * gets a new name, so no cache serves the old.
 */
export const EMBLEM_POSTERS: Record<Season | 'everyday', string> = {
${lines.join('\n')}
}
`
}
