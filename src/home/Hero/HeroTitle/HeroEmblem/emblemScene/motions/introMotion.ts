import type {
	EmblemLayout,
	ViewSize,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'
import type {
	Medallion,
	Placement,
	Scatter,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { eyeDistance } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/eyeDistance'
import { dampedSpring } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/dampedSpring'
import { EASE } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/ease'
import {
	seededRandom,
	type SeededRandom,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/seededRandom'
import { progressThrough } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/progressThrough'

// Seeded so every visit scatters the same way: the first frame is prerendered
// as the page's poster (`bun run posters`). Each pixel has its own random
// stream, so headwear never changes how the avatar scatters. Changing the seed,
// spread or look means re-rendering the posters.
const SEED = 1884

const HOMECOMING_SECONDS = { first: 0.35, last: 0.8, duration: 0.85 }
const SWIRL_RADIANS = { atStart: 0.4, perSecond: 0.6 }
const SPIN = { start: 1.4, frequency: 9, damping: 0.5 }
const SHRINK_SECONDS = { start: 2.4, duration: 1 }
// Screen spread in coin diameters from the centre, inside the poster's bleed;
// depth in eye distances, negative behind the page.
const SPREAD = {
	outInCoins: { least: 0.7, most: 1.5 },
	strayRadians: 0.45,
	depthInEyes: { least: -0.5, most: 0.35 },
}

// `onShrinking` fires as the shrink into the slot begins.
export function introMotion(
	medallion: Medallion,
	layout: EmblemLayout,
	onShrinking: () => void,
): Motion {
	const start = layout.introStart()
	const randoms = Array.from(medallion.seeds, (seed) =>
		seededRandom(SEED ^ seed),
	)
	const scatter = introScatter(medallion, layout.viewport(), start, randoms)
	const { first, last, duration } = HOMECOMING_SECONDS
	const homeStarts = Float32Array.from(randoms, (random) =>
		random(first, last),
	)
	let shrinking = false

	return (elapsed) => {
		const homeProgress = (voxel: number) =>
			EASE.outCubic(progressThrough(elapsed, homeStarts[voxel], duration))
		medallion.scatterPixels(
			scatter,
			(voxel) => 1 - homeProgress(voxel),
			SWIRL_RADIANS.atStart + SWIRL_RADIANS.perSecond * elapsed,
		)

		const shrunk = progressThrough(
			elapsed,
			SHRINK_SECONDS.start,
			SHRINK_SECONDS.duration,
		)
		if (shrunk > 0 && !shrinking) {
			shrinking = true
			onShrinking()
		}
		medallion.place(blendPlacement(start, layout.slot(), EASE.outQuint(shrunk)))
		const spun = dampedSpring(Math.max(0, elapsed - SPIN.start), SPIN)
		medallion.spin.rotation.set(0, 2 * Math.PI * spun, 0)
		return shrunk < 1
	}
}

// Pixels nearer the eye render bigger, so they're placed proportionally nearer
// the middle to land on the same spot on screen.
function introScatter(
	{ rests, count, radius }: Medallion,
	viewport: ViewSize,
	start: Placement,
	randoms: SeededRandom[],
): Scatter {
	const eye = eyeDistance(viewport)
	const screenToArt = (2 * radius) / start.diameter
	const offsets = new Float32Array(count * 3)
	const tumbles = new Float32Array(count * 3)
	const { outInCoins, strayRadians, depthInEyes } = SPREAD
	for (let voxel = 0; voxel < count; voxel++) {
		const at = voxel * 3
		const random = randoms[voxel]
		const angle =
			Math.atan2(rests[at + 1], rests[at]) +
			random(-strayRadians, strayRadians)
		const out = random(outInCoins.least, outInCoins.most) * start.diameter
		const depth = random(depthInEyes.least, depthInEyes.most) * eye
		const outOnPage = (out * (eye - depth)) / eye
		offsets.set(
			[
				Math.cos(angle) * outOnPage * screenToArt - rests[at],
				Math.sin(angle) * outOnPage * screenToArt - rests[at + 1],
				depth * screenToArt - rests[at + 2],
			],
			at,
		)
		tumbles.set([0, 0, 0].map(() => random(-1, 1) * Math.PI), at)
	}
	return { offsets, tumbles }
}

function blendPlacement(
	from: Placement,
	to: Placement,
	amount: number,
): Placement {
	const lerp = (a: number, b: number) => a + (b - a) * amount
	return {
		x: lerp(from.x, to.x),
		y: lerp(from.y, to.y),
		diameter: lerp(from.diameter, to.diameter),
	}
}
