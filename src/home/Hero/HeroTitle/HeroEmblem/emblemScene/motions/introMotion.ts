import type {
	EmblemLayout,
	ViewSize,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/buildMedallion'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/placeMedallion'
import type { Scatter } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/poseVoxels'
import { eyeDistance } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/eyeDistance'
import { placeMedallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/placeMedallion'
import { poseVoxels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/poseVoxels'
import { dampedSpring } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/dampedSpring'
import { EASE } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/ease'
import { seededRandom } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/seededRandom'
import { progressThrough } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/progressThrough'
import { PUNK_PIXELS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/punkPixels'

type Random = ReturnType<typeof seededRandom>

// Seeded so every visit scatters the same way: the first frame is
// prerendered as the page's poster (`public/images/emblem/`). Change the
// seed, the spread or the look, and render the poster again under its
// new content hash.
const SEED = 1884

const HOMECOMING_SECONDS = { first: 0.35, last: 0.8, duration: 0.85 }
const SWIRL_RADIANS = { atStart: 0.4, perSecond: 0.6 }
const SPIN = { start: 1.4, frequency: 9, damping: 0.5 }
const SHRINK_SECONDS = { start: 2.4, duration: 1 }
// On screen, in coin diameters out from the centre, inside the poster's
// bleed; depth in eye distances, behind the page (-) to toward the eye.
const SPREAD = {
	outInCoins: { least: 0.7, most: 1.5 },
	strayRadians: 0.45,
	depthInEyes: { least: -0.5, most: 0.35 },
}

/**
 * The intro: the pixels hang scattered round the empty coin from the
 * first paint, swirl home to form the avatar, which spins to rest and
 * then shrinks into its slot. `onShrinking` fires as the shrink begins.
 */
export function introMotion(
	medallion: Medallion,
	layout: EmblemLayout,
	onShrinking: () => void,
): Motion {
	const start = layout.introStart()
	const random = seededRandom(SEED)
	const scatter = spreadScatter(medallion, layout.viewport(), start, random)
	const { first, last, duration } = HOMECOMING_SECONDS
	const homeStarts = Float32Array.from({ length: medallion.count }, () =>
		random(first, last),
	)
	let shrinking = false

	return (elapsed) => {
		const home = (voxel: number) =>
			EASE.outCubic(progressThrough(elapsed, homeStarts[voxel], duration))
		poseVoxels(
			medallion,
			scatter,
			(voxel) => 1 - home(voxel),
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
		placeMedallion(
			medallion,
			blend(start, layout.slot(), EASE.outQuint(shrunk)),
		)
		const spun = dampedSpring(Math.max(0, elapsed - SPIN.start), SPIN)
		medallion.spin.rotation.set(0, 2 * Math.PI * spun, 0)
		return shrunk < 1
	}
}

// Each pixel placed on screen out round the coin. One nearer the eye is
// drawn bigger, so it sits nearer the middle by the same ratio to land
// on the same spot on screen.
function spreadScatter(
	{ rests, count }: Medallion,
	viewport: ViewSize,
	start: Placement,
	random: Random,
): Scatter {
	const eye = eyeDistance(viewport)
	const screenToArt = (2 * PUNK_PIXELS.radius) / start.diameter
	const offsets = new Float32Array(count * 3)
	const tumbles = new Float32Array(count * 3)
	const { outInCoins, strayRadians, depthInEyes } = SPREAD
	for (let voxel = 0; voxel < count; voxel++) {
		const at = voxel * 3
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

function blend(from: Placement, to: Placement, amount: number): Placement {
	const mix = (a: number, b: number) => a + (b - a) * amount
	return {
		x: mix(from.x, to.x),
		y: mix(from.y, to.y),
		diameter: mix(from.diameter, to.diameter),
	}
}
