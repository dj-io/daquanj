import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'
import type {
	Medallion,
	Placement,
	Scatter,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { EYE_DISTANCE_PX } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/eyeDistance'
import { dampedSpring } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/dampedSpring'
import { EASE } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/ease'
import {
	seededRandom,
	type SeededRandom,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/seededRandom'
import { progressThrough } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/progressThrough'

const SEED = 1884

const DISC_GROWTH_SECONDS = 0.5
const HOMECOMING_SECONDS = { first: 0, last: 0.6, duration: 0.9 }
const SWIRL_RADIANS = { atStart: 0.4, perSecond: 0.6 }
const SPIN = { start: 1.1, angularFrequency: 9, dampingRatio: 0.5 }
const SECONDS = 2.6
const SPREAD = {
	outInCoins: { least: 2.2, most: 3.2 },
	strayRadians: 0.45,
	depthInEyes: { least: -0.3, most: 0.3 },
}

export function entranceMotion(
	medallion: Medallion,
	slot: () => Placement,
): Motion {
	const randoms = Array.from(medallion.seeds, (seed) =>
		seededRandom(SEED ^ seed),
	)
	const scatter = scatterAboveAndBeside(medallion, slot().diameter, randoms)
	const { first, last, duration } = HOMECOMING_SECONDS
	const homeStarts = Float32Array.from(randoms, (random) =>
		random(first, last),
	)

	return (elapsed) => {
		medallion.place(slot())
		const homeProgress = (voxel: number) =>
			EASE.outCubic(progressThrough(elapsed, homeStarts[voxel], duration))
		medallion.scatterPixels(
			scatter,
			(voxel) => 1 - homeProgress(voxel),
			SWIRL_RADIANS.atStart + SWIRL_RADIANS.perSecond * elapsed,
		)
		medallion.disc.scale.setScalar(
			EASE.outCubic(progressThrough(elapsed, 0, DISC_GROWTH_SECONDS)),
		)
		const running = elapsed < SECONDS
		const spun = running
			? dampedSpring(Math.max(0, elapsed - SPIN.start), SPIN)
			: 1
		medallion.spin.rotation.set(0, 2 * Math.PI * spun, 0)
		return running
	}
}

function scatterAboveAndBeside(
	{ rests, count, radius }: Medallion,
	diameter: number,
	randoms: SeededRandom[],
): Scatter {
	const pageToArt = (2 * radius) / diameter
	const offsets = new Float32Array(count * 3)
	const tumbles = new Float32Array(count * 3)
	const { outInCoins, strayRadians, depthInEyes } = SPREAD
	for (let voxel = 0; voxel < count; voxel++) {
		const at = voxel * 3
		const random = randoms[voxel]
		const angle =
			Math.atan2(rests[at + 1], rests[at]) +
			random(-strayRadians, strayRadians)
		const nearness = random(depthInEyes.least, depthInEyes.most)
		const out =
			random(outInCoins.least, outInCoins.most) * diameter * (1 - nearness)
		offsets.set(
			[
				Math.cos(angle) * out * pageToArt - rests[at],
				Math.abs(Math.sin(angle)) * out * pageToArt - rests[at + 1],
				nearness * EYE_DISTANCE_PX * pageToArt - rests[at + 2],
			],
			at,
		)
		tumbles.set([0, 0, 0].map(() => random(-1, 1) * Math.PI), at)
	}
	return { offsets, tumbles }
}
